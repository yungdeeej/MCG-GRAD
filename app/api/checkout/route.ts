import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { registrationRepository } from '@/lib/db';
import { registrationSchema, TICKET_PRICE } from '@/lib/validations';
import { v4 as uuidv4 } from 'uuid';

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('session_id');
  if (!sessionId) {
    return NextResponse.json({ error: 'Missing session_id' }, { status: 400 });
  }

  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    return NextResponse.json({
      customerEmail: session.customer_email,
      studentName: session.metadata?.student_name || '',
      program: session.metadata?.program || '',
      guestCount: Number(session.metadata?.guest_count || 0),
      totalPaid: (session.amount_total || 0) / 100,
    });
  } catch {
    return NextResponse.json({ error: 'Session not found' }, { status: 404 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod
    const parsed = registrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const graduateTickets = 1;
    const totalAmount = (graduateTickets + data.guestTickets) * TICKET_PRICE;

    // Save registration to DB
    const registrationId = uuidv4();

    const lineItems: Array<{
      price_data: {
        currency: string;
        product_data: { name: string };
        unit_amount: number;
      };
      quantity: number;
    }> = [
      {
        price_data: {
          currency: 'cad',
          product_data: { name: 'Graduate Ticket (includes gown)' },
          unit_amount: TICKET_PRICE * 100,
        },
        quantity: 1,
      },
    ];

    if (data.guestTickets > 0) {
      lineItems.push({
        price_data: {
          currency: 'cad',
          product_data: { name: 'Guest Ticket' },
          unit_amount: TICKET_PRICE * 100,
        },
        quantity: data.guestTickets,
      });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    // Create Stripe Checkout Session
    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      customer_email: data.email,
      metadata: {
        registration_id: registrationId,
        student_id: data.studentId,
        student_name: `${data.firstName} ${data.lastName}`,
        program: data.programName,
        guest_count: String(data.guestTickets),
      },
      success_url: `${baseUrl}/graduation/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/graduation?cancelled=true`,
    });

    // Save to DB with stripe session ID
    registrationRepository.create({
      id: registrationId,
      first_name: data.firstName,
      last_name: data.lastName,
      student_id: data.studentId,
      email: data.email,
      phone: data.phone,
      program_name: data.programName,
      completion_date: data.completionDate,
      graduate_tickets: graduateTickets,
      guest_tickets: data.guestTickets,
      total_amount: totalAmount,
      payment_status: 'pending',
      stripe_session_id: session.id,
      acknowledgment_eligibility: Boolean(data.acknowledgmentEligibility),
      acknowledgment_refund: Boolean(data.acknowledgmentRefund),
      acknowledgment_policy: Boolean(data.acknowledgmentPolicy),
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { registrationRepository } from '@/lib/db';

function checkAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  if (!authHeader) return false;
  const password = authHeader.replace('Bearer ', '');
  return password === process.env.ADMIN_PASSWORD;
}

export async function GET(request: NextRequest) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const status = request.nextUrl.searchParams.get('status') || 'all';
  const format = request.nextUrl.searchParams.get('format');

  const registrations = registrationRepository.findAll(status);
  const stats = registrationRepository.getStats();

  if (format === 'csv') {
    const headers = [
      'Name',
      'Student ID',
      'Email',
      'Phone',
      'Program',
      'Completion Date',
      'Guest Tickets',
      'Total Amount',
      'Payment Status',
      'Registered At',
    ];
    const rows = registrations.map((r) =>
      [
        `${r.first_name} ${r.last_name}`,
        r.student_id,
        r.email,
        r.phone,
        r.program_name,
        r.completion_date,
        r.guest_tickets,
        r.total_amount.toFixed(2),
        r.payment_status,
        r.created_at || '',
      ].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename=registrations.csv',
      },
    });
  }

  return NextResponse.json({ registrations, stats });
}

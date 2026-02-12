import Database from 'better-sqlite3';
import path from 'path';

const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'registrations.db');

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    initializeDb(db);
  }
  return db;
}

function initializeDb(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS graduation_registrations (
      id TEXT PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      student_id TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      program_name TEXT NOT NULL,
      completion_date TEXT NOT NULL,
      graduate_tickets INTEGER DEFAULT 1,
      guest_tickets INTEGER DEFAULT 0,
      total_amount REAL NOT NULL,
      payment_status TEXT DEFAULT 'pending',
      stripe_session_id TEXT,
      stripe_payment_id TEXT,
      acknowledgment_eligibility INTEGER DEFAULT 0,
      acknowledgment_refund INTEGER DEFAULT 0,
      acknowledgment_policy INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_registrations_payment_status ON graduation_registrations(payment_status);
    CREATE INDEX IF NOT EXISTS idx_registrations_email ON graduation_registrations(email);
    CREATE INDEX IF NOT EXISTS idx_registrations_student_id ON graduation_registrations(student_id);
  `);
}

export interface RegistrationData {
  id: string;
  first_name: string;
  last_name: string;
  student_id: string;
  email: string;
  phone: string;
  program_name: string;
  completion_date: string;
  graduate_tickets: number;
  guest_tickets: number;
  total_amount: number;
  payment_status: string;
  stripe_session_id?: string;
  stripe_payment_id?: string;
  acknowledgment_eligibility: boolean;
  acknowledgment_refund: boolean;
  acknowledgment_policy: boolean;
  created_at?: string;
  updated_at?: string;
}

export const registrationRepository = {
  create(data: Omit<RegistrationData, 'created_at' | 'updated_at'>): RegistrationData {
    const db = getDb();
    const stmt = db.prepare(`
      INSERT INTO graduation_registrations (
        id, first_name, last_name, student_id, email, phone,
        program_name, completion_date, graduate_tickets, guest_tickets,
        total_amount, payment_status, stripe_session_id,
        acknowledgment_eligibility, acknowledgment_refund, acknowledgment_policy
      ) VALUES (
        @id, @first_name, @last_name, @student_id, @email, @phone,
        @program_name, @completion_date, @graduate_tickets, @guest_tickets,
        @total_amount, @payment_status, @stripe_session_id,
        @acknowledgment_eligibility, @acknowledgment_refund, @acknowledgment_policy
      )
    `);
    stmt.run({
      ...data,
      acknowledgment_eligibility: data.acknowledgment_eligibility ? 1 : 0,
      acknowledgment_refund: data.acknowledgment_refund ? 1 : 0,
      acknowledgment_policy: data.acknowledgment_policy ? 1 : 0,
    });
    return this.findById(data.id)!;
  },

  findById(id: string): RegistrationData | null {
    const db = getDb();
    const row = db.prepare('SELECT * FROM graduation_registrations WHERE id = ?').get(id) as Record<string, unknown> | undefined;
    return row ? mapRow(row) : null;
  },

  findByStripeSessionId(sessionId: string): RegistrationData | null {
    const db = getDb();
    const row = db.prepare('SELECT * FROM graduation_registrations WHERE stripe_session_id = ?').get(sessionId) as Record<string, unknown> | undefined;
    return row ? mapRow(row) : null;
  },

  updatePaymentStatus(id: string, status: string, stripePaymentId?: string): void {
    const db = getDb();
    const stmt = db.prepare(`
      UPDATE graduation_registrations
      SET payment_status = ?, stripe_payment_id = ?, updated_at = datetime('now')
      WHERE id = ?
    `);
    stmt.run(status, stripePaymentId || null, id);
  },

  findAll(status?: string): RegistrationData[] {
    const db = getDb();
    let query = 'SELECT * FROM graduation_registrations';
    const params: string[] = [];
    if (status && status !== 'all') {
      query += ' WHERE payment_status = ?';
      params.push(status);
    }
    query += ' ORDER BY created_at DESC';
    const rows = db.prepare(query).all(...params) as Record<string, unknown>[];
    return rows.map(mapRow);
  },

  getStats() {
    const db = getDb();
    const total = (db.prepare('SELECT COUNT(*) as count FROM graduation_registrations').get() as { count: number }).count;
    const paid = (db.prepare("SELECT COUNT(*) as count FROM graduation_registrations WHERE payment_status = 'paid'").get() as { count: number }).count;
    const revenue = (db.prepare("SELECT COALESCE(SUM(total_amount), 0) as total FROM graduation_registrations WHERE payment_status = 'paid'").get() as { total: number }).total;
    const graduates = paid;
    const guests = (db.prepare("SELECT COALESCE(SUM(guest_tickets), 0) as total FROM graduation_registrations WHERE payment_status = 'paid'").get() as { total: number }).total;
    return { total, paid, revenue, graduates, guests };
  },
};

function mapRow(row: Record<string, unknown>): RegistrationData {
  return {
    id: row.id as string,
    first_name: row.first_name as string,
    last_name: row.last_name as string,
    student_id: row.student_id as string,
    email: row.email as string,
    phone: row.phone as string,
    program_name: row.program_name as string,
    completion_date: row.completion_date as string,
    graduate_tickets: row.graduate_tickets as number,
    guest_tickets: row.guest_tickets as number,
    total_amount: row.total_amount as number,
    payment_status: row.payment_status as string,
    stripe_session_id: row.stripe_session_id as string | undefined,
    stripe_payment_id: row.stripe_payment_id as string | undefined,
    acknowledgment_eligibility: Boolean(row.acknowledgment_eligibility),
    acknowledgment_refund: Boolean(row.acknowledgment_refund),
    acknowledgment_policy: Boolean(row.acknowledgment_policy),
    created_at: row.created_at as string,
    updated_at: row.updated_at as string,
  };
}

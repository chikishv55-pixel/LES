import { pgTable, serial, text, timestamp, date } from 'drizzle-orm/pg-core';

export const bookings = pgTable('bookings', {
  id: serial('id').primaryKey(),
  startDate: date('start_date').notNull(),
  endDate: date('end_date').notNull(),
  guestName: text('guest_name').notNull(),
  guestPhone: text('guest_phone').notNull(),
  status: text('status').default('pending').notNull(), // pending, confirmed, cancelled
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const blockedDates = pgTable('blocked_dates', {
  id: serial('id').primaryKey(),
  date: date('date').notNull().unique(),
  note: text('note'),
});

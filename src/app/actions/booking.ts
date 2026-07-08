"use server";

import { db } from "@/db";
import { bookings } from "@/db/schema";
import { and, or, lte, gte, eq, not } from "drizzle-orm";

export async function getBookedDates() {
  const allBookings = await db.select().from(bookings).where(
    not(eq(bookings.status, 'cancelled'))
  );

  const blocked = [];
  for (const b of allBookings) {
    let current = new Date(b.startDate);
    const end = new Date(b.endDate);
    
    while (current < end) {
      blocked.push(new Date(current).toISOString().split('T')[0]);
      current.setDate(current.getDate() + 1);
    }
  }

  return Array.from(new Set(blocked));
}

export async function createBooking(data: {
  startDate: string;
  endDate: string;
  guestName: string;
  guestPhone: string;
}) {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);

  // Validate dates
  if (start >= end) {
    return { error: "Дата выезда должна быть позже даты заезда" };
  }

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 2) {
    return { error: "Минимальный срок бронирования - 2 ночи" };
  }

  // Check overlap
  const overlap = await db.select().from(bookings).where(
    and(
      not(eq(bookings.status, 'cancelled')),
      or(
        and(
          lte(bookings.startDate, data.startDate),
          gte(bookings.endDate, data.startDate)
        ),
        and(
          lte(bookings.startDate, data.endDate),
          gte(bookings.endDate, data.endDate)
        ),
        and(
          gte(bookings.startDate, data.startDate),
          lte(bookings.endDate, data.endDate)
        )
      )
    )
  );

  if (overlap.length > 0) {
    return { error: "Выбранные даты уже заняты" };
  }

  await db.insert(bookings).values({
    startDate: data.startDate,
    endDate: data.endDate,
    guestName: data.guestName,
    guestPhone: data.guestPhone,
    status: 'pending'
  });

  // Here you could trigger an SMS/Email to the owner
  console.log(`New booking from ${data.guestName}, phone: ${data.guestPhone}, dates: ${data.startDate} to ${data.endDate}`);

  return { success: true };
}

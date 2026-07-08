import { db } from "@/db";
import { bookings } from "@/db/schema";
import { desc } from "drizzle-orm";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const revalidate = 0; // Disable caching

export default async function AdminPage() {
  const allBookings = await db.select().from(bookings).orderBy(desc(bookings.createdAt));

  return (
    <div className="min-h-screen bg-stone-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-emerald-600 mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              На сайт
            </Link>
            <h1 className="text-3xl font-bold text-stone-900">Управление бронированиями</h1>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200">
                  <th className="p-4 font-medium text-stone-600">ID</th>
                  <th className="p-4 font-medium text-stone-600">Создано</th>
                  <th className="p-4 font-medium text-stone-600">Гость</th>
                  <th className="p-4 font-medium text-stone-600">Телефон</th>
                  <th className="p-4 font-medium text-stone-600">Даты</th>
                  <th className="p-4 font-medium text-stone-600">Статус</th>
                </tr>
              </thead>
              <tbody>
                {allBookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-stone-500">
                      Нет бронирований
                    </td>
                  </tr>
                ) : (
                  allBookings.map((b) => (
                    <tr key={b.id} className="border-b border-stone-100 last:border-0 hover:bg-stone-50/50">
                      <td className="p-4 text-sm text-stone-500">#{b.id}</td>
                      <td className="p-4 text-sm">
                        {format(new Date(b.createdAt), 'dd.MM.yyyy HH:mm')}
                      </td>
                      <td className="p-4 font-medium">{b.guestName}</td>
                      <td className="p-4 font-mono text-sm">{b.guestPhone}</td>
                      <td className="p-4">
                        <div className="text-sm">
                          {format(new Date(b.startDate), 'dd MMM yyyy', { locale: ru })} 
                          <span className="text-stone-400 mx-2">—</span> 
                          {format(new Date(b.endDate), 'dd MMM yyyy', { locale: ru })}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                          b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' :
                          b.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {b.status === 'pending' ? 'Ожидает' : 
                           b.status === 'confirmed' ? 'Подтверждено' : 'Отменено'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { format, addDays, isBefore, startOfToday, differenceInDays } from "date-fns";
import { ru } from "date-fns/locale";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { createBooking, getBookedDates } from "../actions/booking";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BookingForm() {
  const router = useRouter();
  const [range, setRange] = useState<DateRange | undefined>();
  const [bookedDates, setBookedDates] = useState<Date[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  useEffect(() => {
    getBookedDates().then((dates) => {
      setBookedDates(dates.map((d) => new Date(d)));
      setFetching(false);
    });
  }, []);

  // Disable dates in the past or already booked
  const disabledDays = [
    { before: startOfToday() },
    ...bookedDates,
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!range?.from || !range?.to) {
      toast.error("Пожалуйста, выберите даты заезда и выезда");
      return;
    }
    
    if (differenceInDays(range.to, range.from) < 2) {
      toast.error("Минимальный срок бронирования - 2 ночи");
      return;
    }

    setLoading(true);
    try {
      const res = await createBooking({
        startDate: format(range.from, 'yyyy-MM-dd'),
        endDate: format(range.to, 'yyyy-MM-dd'),
        guestName: formData.name,
        guestPhone: formData.phone,
      });

      if (res.error) {
        toast.error(res.error);
      } else {
        toast.success("Бронирование успешно создано! Владелец свяжется с вами.");
        router.push("/success");
      }
    } catch (err) {
      toast.error("Произошла ошибка. Попробуйте еще раз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-emerald-600 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Вернуться на главную
        </Link>
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          {/* Calendar Section */}
          <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-stone-100 flex-1 flex flex-col items-center bg-stone-50/50">
            <h2 className="text-2xl font-bold mb-2 text-stone-800">Выберите даты</h2>
            <p className="text-stone-500 text-sm mb-8 text-center">Бронирование от 2-х ночей</p>
            
            {fetching ? (
              <div className="h-[350px] flex items-center justify-center text-stone-400">
                Загрузка календаря...
              </div>
            ) : (
              <DayPicker
                mode="range"
                selected={range}
                onSelect={setRange}
                disabled={disabledDays}
                locale={ru}
                weekStartsOn={1}
                className="bg-white p-4 rounded-2xl shadow-sm border border-stone-200/60"
                modifiers={{
                  booked: bookedDates,
                }}
                modifiersStyles={{
                  booked: { textDecoration: 'line-through', color: '#9ca3af' }
                }}
              />
            )}
          </div>

          {/* Form Section */}
          <div className="p-8 md:p-12 flex-1">
            <h2 className="text-2xl font-bold mb-8 text-stone-800">Ваши данные</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Имя
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  placeholder="Иван Иванов"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Телефон
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  placeholder="+7 (999) 000-00-00"
                />
              </div>

              <div className="bg-stone-50 p-4 rounded-xl space-y-2 text-sm text-stone-600">
                <div className="flex justify-between">
                  <span>Заезд:</span>
                  <span className="font-medium text-stone-900">
                    {range?.from ? format(range.from, 'dd.MM.yyyy') : 'Выберите дату'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Выезд:</span>
                  <span className="font-medium text-stone-900">
                    {range?.to ? format(range.to, 'dd.MM.yyyy') : 'Выберите дату'}
                  </span>
                </div>
                {range?.from && range?.to && (
                  <div className="flex justify-between pt-2 border-t border-stone-200 mt-2 text-emerald-700 font-medium">
                    <span>Итого ночей:</span>
                    <span>{differenceInDays(range.to, range.from)}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading || !range?.from || !range?.to || differenceInDays(range.to, range.from) < 2}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Отправка...' : 'Забронировать'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

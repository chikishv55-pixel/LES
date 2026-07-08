import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-lg w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="bg-emerald-100 p-4 rounded-full">
            <CheckCircle className="w-12 h-12 text-emerald-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-stone-800">Заявка отправлена!</h1>
        <p className="text-stone-600">
          Мы получили вашу заявку на бронирование. Владелец дома свяжется с вами в ближайшее время для подтверждения и уточнения деталей.
        </p>
        <div className="pt-6">
          <Link 
            href="/"
            className="inline-block bg-stone-900 hover:bg-stone-800 text-white font-medium px-8 py-3 rounded-full transition-colors"
          >
            Вернуться на главную
          </Link>
        </div>
      </div>
    </div>
  );
}

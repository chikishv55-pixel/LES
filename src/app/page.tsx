import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin, Phone, Calendar as CalendarIcon, Info, Star, Car, Wifi, Flame, Bath } from "lucide-react";

export default function Home() {
  const images = [
    "https://images.pexels.com/photos/11616132/pexels-photo-11616132.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7163654/pexels-photo-7163654.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/6980671/pexels-photo-6980671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7061421/pexels-photo-7061421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/8112712/pexels-photo-8112712.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    "https://images.pexels.com/photos/7746463/pexels-photo-7746463.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <MapPin className="text-emerald-600" />
            Уютный Дом
          </div>
          <div className="flex items-center gap-4">
            <a href="#contacts" className="text-sm font-medium hover:text-emerald-600 hidden sm:block transition-colors">Контакты</a>
            <Link 
              href="/book" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
            >
              Забронировать
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative">
        <div className="h-[60vh] md:h-[70vh] w-full relative">
          <Image
            src={images[0]}
            alt="Главное фото дома"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Идеальный отдых на природе</h1>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-stone-200">
                Стильный современный дом со всеми удобствами. Отличное место для перезагрузки и спокойного отдыха.
              </p>
              <Link 
                href="/book" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-semibold inline-flex items-center gap-2 transition-transform hover:scale-105"
              >
                <CalendarIcon className="w-5 h-5" />
                Выбрать даты (от 2 ночей)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-12 md:py-20 space-y-20">
        
        {/* Features / Advantages */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Что есть в доме</h2>
            <p className="text-stone-500">Всё необходимое для вашего комфортного проживания</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Wifi className="w-6 h-6"/>, title: "Быстрый Wi-Fi" },
              { icon: <Car className="w-6 h-6"/>, title: "Парковка" },
              { icon: <Flame className="w-6 h-6"/>, title: "Мангальная зона" },
              { icon: <Bath className="w-6 h-6"/>, title: "Баня / Сауна" },
              { icon: <Star className="w-6 h-6"/>, title: "Чистота и уют" },
              { icon: <CheckCircle2 className="w-6 h-6"/>, title: "Постельное белье" },
              { icon: <Info className="w-6 h-6"/>, title: "Посуда" },
              { icon: <MapPin className="w-6 h-6"/>, title: "Рядом с лесом" },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                  {feature.icon}
                </div>
                <h3 className="font-medium text-stone-800">{feature.title}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Фотографии</h2>
            <p className="text-stone-500">Ознакомьтесь с интерьером и экстерьером нашего дома</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.slice(1).map((src, i) => (
              <div key={i} className="relative h-64 md:h-72 rounded-2xl overflow-hidden group">
                <Image
                  src={src}
                  alt={`Фото дома ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-emerald-900 text-white rounded-3xl p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Готовы приехать?</h2>
          <p className="text-emerald-100 mb-8 max-w-xl mx-auto">
            Проверьте свободные даты в нашем календаре. Бронирование доступно от 2-х ночей.
          </p>
          <Link 
            href="/book" 
            className="bg-white text-emerald-900 hover:bg-stone-100 px-8 py-4 rounded-full text-lg font-bold inline-flex items-center gap-2 transition-transform hover:scale-105"
          >
            Перейти к бронированию
          </Link>
        </section>

      </main>

      {/* Footer / Contacts */}
      <footer id="contacts" className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="text-emerald-500" />
              Уютный Дом
            </h3>
            <p className="mb-4 max-w-sm">
              Идеальное место для отдыха недалеко от города. Ждем вас в гости!
            </p>
          </div>
          <div className="md:text-right">
            <h4 className="text-white font-semibold mb-4">Свяжитесь с нами</h4>
            <div className="space-y-2 flex flex-col md:items-end">
              <a href="tel:+79990000000" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                +7 (999) 000-00-00
              </a>
              <p>Telegram: @house_owner</p>
              <p>WhatsApp: +7 (999) 000-00-00</p>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-8 pt-8 border-t border-stone-800 text-sm text-center md:text-left">
          © {new Date().getFullYear()} Уютный Дом. Все права защищены.
        </div>
      </footer>
    </div>
  );
}

"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 animate-gradient-x"></div>

      <div className="relative container mx-auto py-28 text-center text-white px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-xl animate-fade-in">
          {/* French / Latin letters */}
          <span className="text-white">El</span> <span className="text-yellow-300">Masdar</span> / {/* Arabic letters */}
          <span className="text-white">ال</span>
          <span className="text-yellow-300">مصدر</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 animate-fade-in delay-200">Guide des services en Algérie / دليل الخدمات في الجزائر</p>

        <Link
          href="#categories"
          className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105">
          Explorer les services / تصفح الخدمات
        </Link>
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 15s ease infinite;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </header>
  );
}

"use client";

import Link from "next/link";
import Hero from "../components/Hero";
import { FaUniversity, FaFileAlt } from "react-icons/fa";

export default function PageAR() {
  const categories = [
    {
      nameAr: "البنوك",
      icon: <FaUniversity className="text-4xl" />,
      link: "/banques",
      color: "from-blue-400 to-blue-600",
    },
    {
      nameAr: "الحالة المدنية",
      icon: <FaFileAlt className="text-4xl" />,
      link: "/etat-civil",
      color: "from-yellow-400 to-yellow-500",
    },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-gray-50 font-sans">
      <Hero />

      <div className="container mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">اختر فئة</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.link}
              href={cat.link}
              className="group block rounded-2xl p-6 bg-white shadow-md hover:shadow-xl transition border border-gray-200 hover:-translate-y-1">
              <div className={`w-full h-28 rounded-xl mb-4 bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
                {cat.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 text-right">{cat.nameAr}</h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

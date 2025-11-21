"use client";

import Link from "next/link";
import { FaUniversity, FaFileAlt } from "react-icons/fa";
import { useState } from "react";
import Hero from "./components/Hero"; // Keep your current Hero

export default function Home() {
  const [lang, setLang] = useState<"fr" | "ar">("fr");

  const categories = [
    {
      nameFr: "Banques",
      nameAr: "البنوك",
      icon: FaUniversity,
      href: "/banques",
      color: "text-blue-600",
    },
    {
      nameFr: "État civil",
      nameAr: "الحالة المدنية",
      icon: FaFileAlt,
      href: "/etat-civil",
      color: "text-yellow-500",
    },
  ];

  return (
    <div className="min-h-screen font-sans bg-gray-50">
      {/* Hero Section */}
      <Hero />

      {/* Language Toggle */}
      <div className="flex justify-center mt-8 space-x-4">
        <button
          onClick={() => setLang("fr")}
          className={`px-5 py-2 rounded-full font-semibold ${lang === "fr" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}>
          FR
        </button>
        <button
          onClick={() => setLang("ar")}
          className={`px-5 py-2 rounded-full font-semibold ${lang === "ar" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"}`}>
          AR
        </button>
      </div>

      {/* Categories Section */}
      <main className="container mx-auto p-6" id="categories">
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">{lang === "fr" ? "Choisissez une catégorie" : "اختر فئة"}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.href}
                href={cat.href}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all flex flex-col items-center text-center">
                <Icon className={`${cat.color} text-5xl mb-4`} />
                <span className="text-xl font-semibold text-gray-800">{lang === "fr" ? cat.nameFr : cat.nameAr}</span>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}

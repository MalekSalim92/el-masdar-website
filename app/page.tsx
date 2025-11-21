"use client";

import { useState } from "react";
import Link from "next/link";
import { FaUniversity, FaFileAlt } from "react-icons/fa";
import Hero from "./components/Hero";

export default function Home() {
  const [lang, setLang] = useState<"fr" | "ar">("fr");

  const categories = [
    {
      nameFr: "Banques",
      nameAr: "البنوك",
      icon: <FaUniversity className="text-5xl" />,
      link: "/banques",
      color: "from-blue-500 to-blue-700",
    },
    {
      nameFr: "État civil",
      nameAr: "الحالة المدنية",
      icon: <FaFileAlt className="text-5xl" />,
      link: "/etat-civil",
      color: "from-yellow-400 to-yellow-600",
    },
  ];

  return (
    <div className="min-h-screen font-sans bg-gray-50">
      {/* HERO SECTION */}
      <Hero />

      {/* LANGUAGE TOGGLE */}
      <div className="flex justify-center my-8">
        <button
          className={`px-6 py-2 rounded-l-xl border border-gray-300 font-semibold transition ${
            lang === "fr" ? "bg-blue-600 text-white shadow-md" : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
          onClick={() => setLang("fr")}>
          Français
        </button>
        <button
          className={`px-6 py-2 rounded-r-xl border border-gray-300 font-semibold transition ${
            lang === "ar" ? "bg-green-500 text-white shadow-md" : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
          onClick={() => setLang("ar")}>
          العربية
        </button>
      </div>

      {/* CATEGORY SECTION */}
      <main className="container mx-auto px-6 py-10">
        <h2 className="text-4xl font-bold mb-10 text-gray-900 text-center">{lang === "fr" ? "Choisissez une catégorie" : "اختر فئة"}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.link}
              href={cat.link}
              className="group block rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all border border-gray-200 bg-white">
              {/* Fingernail style colored card top */}
              <div className={`w-full h-32 rounded-xl mb-4 bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
                {cat.icon}
              </div>

              {/* Category text */}
              <h3 className="text-2xl font-extrabold text-gray-900 group-hover:text-blue-600 transition text-center">
                {lang === "fr" ? cat.nameFr : cat.nameAr}
              </h3>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

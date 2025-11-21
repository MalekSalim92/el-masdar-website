"use client";

import Link from "next/link";
import { FaUniversity, FaFileAlt } from "react-icons/fa";
import { useState } from "react";
import Hero from "../components/Hero";

export default function Home() {
  const [lang, setLang] = useState<"fr" | "ar">("fr");

  const categories = [
    {
      nameFr: "Banques",
      nameAr: "البنوك",
      icon: <FaUniversity className="text-4xl" />,
      link: "/banques",
      color: "from-blue-500 to-blue-700",
    },
    {
      nameFr: "État civil",
      nameAr: "الحالة المدنية",
      icon: <FaFileAlt className="text-4xl" />,
      link: "/etat-civil",
      color: "from-yellow-500 to-yellow-600",
    },
  ];

  return (
    <div className="min-h-screen font-sans bg-gray-50">
      {/* HERO SECTION */}
      <Hero />

      {/* LANGUAGE TOGGLE */}
      <div className="flex justify-center mt-8 space-x-4">
        <button
          onClick={() => setLang("fr")}
          className={`px-4 py-2 rounded-full font-semibold ${lang === "fr" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}>
          FR
        </button>
        <button
          onClick={() => setLang("ar")}
          className={`px-4 py-2 rounded-full font-semibold ${lang === "ar" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"}`}>
          AR
        </button>
      </div>

      {/* CATEGORY SECTION */}
      <div className="container mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">{lang === "fr" ? "Choisissez une catégorie" : "اختر فئة"}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.link}
              href={cat.link}
              className="group block rounded-2xl p-6 shadow-lg bg-white transition transform hover:scale-105 hover:shadow-2xl border border-gray-200">
              <div className={`w-full h-32 rounded-xl mb-4 bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition text-center">
                {lang === "fr" ? cat.nameFr : cat.nameAr}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

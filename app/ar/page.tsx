"use client";

import Link from "next/link";
import { useState } from "react";
import Hero from "../components/Hero";
import { categories } from "../data/categories";

export default function HomeAR() {
  const [lang, setLang] = useState<"fr" | "ar">("ar");

  return (
    <div className="min-h-screen font-sans bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50">
      {/* Hero */}
      <Hero />

      {/* Language Toggle */}
      <div className="flex justify-center mt-6 space-x-4">
        <button onClick={() => (window.location.href = "/fr")} className="px-4 py-2 rounded-full font-semibold bg-gray-200 text-gray-700">
          🇫🇷 FR
        </button>
        <button onClick={() => (window.location.href = "/ar")} className="px-4 py-2 rounded-full font-semibold bg-green-600 text-white">
          🇩🇿 AR
        </button>
      </div>

      {/* Categories */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">{lang === "ar" ? "اختر فئة" : "Choisissez une catégorie"}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.linkAr}
                href={cat.linkAr}
                className="group block rounded-2xl p-5 shadow-lg bg-white transition transform hover:scale-105 hover:shadow-2xl border border-gray-200 w-60 text-center">
                <div className={`w-full h-28 rounded-xl mb-4 bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
                  <Icon className="text-4xl" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition">{cat.nameAr}</h3>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

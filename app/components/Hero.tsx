"use client";

export default function Hero() {
  return (
    <header className="bg-gray-50 shadow-md">
      <div className="container mx-auto px-4 py-12 flex flex-col items-center">
        {/* LOGO */}
        <h1 className="text-6xl font-extrabold tracking-tight flex flex-wrap justify-center items-center">
          <span className="text-white bg-blue-600 px-4 py-1 rounded-lg mr-2">El</span>
          <span className="text-yellow-400">Masdar</span>
        </h1>
        <h2 className="text-4xl mt-3 flex flex-wrap justify-center items-center">
          <span className="text-white bg-blue-600 px-4 py-1 rounded-lg mr-2">الـ</span>
          <span className="text-yellow-400">مصدر</span>
        </h2>

        {/* Subtitle */}
        <p className="text-gray-700 mt-6 text-center text-xl max-w-2xl">كل المعلومات الإدارية الجزائرية في مكان واحد</p>
      </div>
    </header>
  );
}

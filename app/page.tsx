import Link from "next/link";
import { FaUniversity, FaFileAlt } from "react-icons/fa";
import Hero from "./components/Hero"; // import the Hero Client Component

export default function Home() {
  const categories = [
    { title: "Banques / البنوك", href: "/banques", icon: FaUniversity },
    { title: "État civil / الحالة المدنية", href: "/etat-civil", icon: FaFileAlt },
  ];

  return (
    <div className="min-h-screen font-sans bg-gray-50">
      {/* Hero Section */}
      <Hero />

      {/* Categories Section */}
      <main className="container mx-auto p-6" id="categories">
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Choisissez une catégorie</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.href}
                href={cat.href}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all flex flex-col items-center text-center">
                <Icon className="text-blue-600 text-5xl mb-4" />
                <span className="text-xl font-semibold text-gray-800">{cat.title}</span>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}

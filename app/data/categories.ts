// app/data/categories.ts
import { IconType } from "react-icons";
import { FaUniversity, FaFileAlt } from "react-icons/fa";

export interface Category {
  nameFr: string;
  nameAr: string;
  icon: IconType; // <- this is the type for react-icons component
  linkFr: string;
  linkAr: string;
  color: string;
}

export const categories: Category[] = [
  {
    nameFr: "Banques",
    nameAr: "البنوك",
    icon: FaUniversity, // <- just the component, no JSX
    linkFr: "/fr/banques",
    linkAr: "/ar/banques",
    color: "from-blue-400 to-blue-600",
  },
  {
    nameFr: "État civil",
    nameAr: "الحالة المدنية",
    icon: FaFileAlt, // <- just the component
    linkFr: "/fr/etat-civil",
    linkAr: "/ar/etat-civil",
    color: "from-yellow-400 to-yellow-500",
  },
];

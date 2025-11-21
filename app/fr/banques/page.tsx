import { sanityClient } from "../../../lib/sanity";
import Link from "next/link";

type BankSummary = {
  title: { fr: string; ar: string };
  slug: string;
};

export default async function Banques() {
  const banks: BankSummary[] = await sanityClient.fetch(`
    *[_type=="article" && category->title.fr=="Banques"]{
      title,
      "slug": slug.current
    }
  `);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Banques / البنوك</h1>
      <ul className="space-y-2">
        {banks.map((bank) => (
          <li key={bank.slug}>
            <Link href={`/banques/${bank.slug}`} className="text-blue-600 hover:underline">
              {bank.title.fr} / {bank.title.ar}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

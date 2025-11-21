import { sanityClient } from "../../../../lib/sanity";
import { PortableText } from "@portabletext/react";

type Props = { params: { slug: string } };

export default async function BankPage({ params }: Props) {
  // Fetch article from Sanity by slug
  const bank = await sanityClient.fetch(`*[_type=="article" && slug.current == $slug][0]{title, body}`, { slug: params.slug });

  if (!bank) return <p>Article not found</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">
        {bank.title.fr} / {bank.title.ar}
      </h1>
      <div className="prose">
        <PortableText value={bank.body} />
      </div>
    </div>
  );
}

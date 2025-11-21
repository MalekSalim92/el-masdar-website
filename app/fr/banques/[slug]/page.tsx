import { sanityClient } from "../../../../lib/sanity";
import { PortableText } from "@portabletext/react";

type Props = { params: { slug: string } };

export default async function BankPage({ params }: Props) {
  const bank = await sanityClient.fetch(`*[_type=="article" && slug.current == $slug][0]{title, body}`, { slug: params.slug });

  if (!bank) return <p>Article not found</p>;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">
        {bank.title.fr} / {bank.title.ar}
      </h1>
      <div className="prose">
        <PortableText value={bank.body} />
      </div>
    </div>
  );
}

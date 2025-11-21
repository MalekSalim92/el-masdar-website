import { sanityClient } from "../../lib/sanity";
import { PortableTextBlock } from "@portabletext/types";
import { PortableText } from "@portabletext/react";

type BankProps = {
  bank: {
    title: {
      fr: string;
      ar: string;
    };
    body: PortableTextBlock[];
  };
};

export default function Bank({ bank }: BankProps) {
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

export async function getStaticPaths() {
  // fetch slugs from Sanity
  const banks: { slug: string }[] = await sanityClient.fetch(`
      *[_type=="article" && category->title.fr=="Banques"]{ "slug": slug.current }
    `);

  const paths = banks.map((bank) => ({
    params: { slug: bank.slug },
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const bank = await sanityClient.fetch(
    `
    *[_type=="article" && slug.current == $slug][0]{
      title,
      body
    }
  `,
    { slug: params.slug }
  );

  return { props: { bank } };
}

import { Suspense } from "react";
import { notFound } from "next/navigation";
import JournalArticle from "@/components/JournalArticle";
import { journalEntries } from "@/data/journal";

export function generateStaticParams() {
  return journalEntries.map(({ slug }) => ({ slug }));
}

export default function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<main className="simple-page" aria-busy="true" />}>
      <JournalRoute params={params} />
    </Suspense>
  );
}

async function JournalRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = journalEntries.find((item) => item.slug === slug);
  if (!entry) notFound();
  return <JournalArticle entry={entry} />;
}

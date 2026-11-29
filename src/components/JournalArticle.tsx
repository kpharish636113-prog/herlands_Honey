"use client";

import Image from "next/image";
import Link from "next/link";
import type { JournalEntry } from "@/data/journal";
import { useLanguage } from "@/components/LanguageProvider";

export default function JournalArticle({ entry }: { entry: JournalEntry }) {
  const { language, t } = useLanguage();
  const title = language === "ta" ? entry.titleTa : entry.title;

  return (
    <main className="bee-article">
      <Link href="/journal" className="bee-text-link">← {t("Back to journal")}</Link>
      <span className="reference-kicker">{language === "ta" ? entry.labelTa : entry.label}</span>
      <h1>{title}</h1>
      <div className="bee-article-image">
        <Image src={entry.image} alt={title} fill priority sizes="(max-width: 900px) calc(100vw - 48px), 900px" quality={90} />
      </div>
      <div className="bee-article-copy">
        {entry.paragraphs.map(({ en, ta }) => <p key={en}>{language === "ta" ? ta : en}</p>)}
      </div>
      <Link href="/shop" className="reference-button reference-button-gold">{t("Browse the catalogue")}</Link>
    </main>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { journalEntries } from "@/data/journal";

export default function JournalPage() {
  const { language, t } = useLanguage();

  return (
    <main>
      <section className="shop-hero">
        <div className="container">
          <span className="eyebrow">{t("The journal")}</span>
          <h1>{language === "ta" ? "தேன்கூட்டிலிருந்து: Herland's Honey கதைகள்" : "From the hive: stories from Herland's Honey"}</h1>
          <p>{language === "ta" ? "தேன், தேனீ வளர்ப்பு, மகரந்தச் சேர்க்கை மற்றும் பண்ணை ஆராய்ச்சி பற்றிய குறிப்புகள்." : "Notes on honey, beekeeping, pollination and farm research."}</p>
        </div>
      </section>
      <section className="bee-journal-grid" aria-label={t("Journal articles")}>
        {journalEntries.map((entry, index) => (
          <article className="bee-journal-card" key={entry.slug}>
            <Link href={`/journal/${entry.slug}`} className="bee-journal-image">
              <Image src={entry.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" quality={90} />
              <span>0{index + 1}</span>
            </Link>
            <div>
              <div className="bee-journal-meta-row">
                <span className="reference-kicker">{language === "ta" ? entry.labelTa : entry.label}</span>
                <time className="bee-journal-meta">{entry.publishedAt}</time>
              </div>
              <h2><Link href={`/journal/${entry.slug}`}>{language === "ta" ? entry.titleTa : entry.title}</Link></h2>
              <p className="bee-journal-excerpt">{language === "ta" ? entry.paragraphs[0].ta : entry.paragraphs[0].en}</p>
              <Link className="bee-text-link" href={`/journal/${entry.slug}`}>{t("Read more")} <ArrowUpRight size={16} /></Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

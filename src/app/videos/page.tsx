"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle, Video } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import YouTubeIcon from "@/components/YouTubeIcon";

export default function CustomerVideosPage() {
  const { t } = useLanguage();

  return (
    <main className="bee-videos-page">
      <section className="shop-hero">
        <div className="container">
          <span className="eyebrow">{t("Bee Sweety community")}</span>
          <h1>{t("Customer stories")}</h1>
          <p>{t("A place for genuine customer videos, shared with permission.")}</p>
        </div>
      </section>
      <section className="bee-videos-empty">
        <Video size={36} strokeWidth={1.4} />
        <h2>{t("Customer videos are not available yet.")}</h2>
        <p>{t("We have not received customer video clips approved for publication. No unrelated or reference-site footage is used here.")}</p>
        <a href={contactDetails.youtubeUrl} target="_blank" rel="noreferrer" className="reference-button reference-button-gold"><YouTubeIcon size={17} /> Visit Herland&apos;s YouTube channel <ArrowUpRight size={17} /></a>
        <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer" className="reference-button reference-button-gold"><MessageCircle size={17} /> {t("Share a story with permission")}</a>
        <Link className="bee-text-link" href="/shop">{t("Explore the shop")} <ArrowUpRight size={16} /></Link>
      </section>
    </main>
  );
}

"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import InstagramIcon from "@/components/InstagramIcon";
import YouTubeIcon from "@/components/YouTubeIcon";

export default function FloatingSocialLinks() {
  const { t } = useLanguage();
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector(".footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
    });
    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`floating-social-links${footerVisible ? " is-footer-visible" : ""}`} aria-label={t("Social links")}>
      <a
        className="floating-social-link floating-whatsapp-link"
        href={contactDetails.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={t("Chat on WhatsApp")}
        title={t("Chat on WhatsApp")}
      >
        <MessageCircle size={25} aria-hidden="true" />
      </a>
      <a
        className="floating-social-link floating-instagram-link"
        href={contactDetails.instagramUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Visit Herland's Honey on Instagram"
        title="Visit Herland's Honey on Instagram"
      >
        <InstagramIcon size={24} />
      </a>
      <a
        className="floating-social-link floating-youtube-link"
        href={contactDetails.youtubeUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Visit Herland's Honey on YouTube"
        title="Visit Herland's Honey on YouTube"
      >
        <YouTubeIcon size={28} />
      </a>
    </nav>
  );
}

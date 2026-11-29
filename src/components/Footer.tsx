"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Camera, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import InstagramIcon from "@/components/InstagramIcon";
import YouTubeIcon from "@/components/YouTubeIcon";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="footer-grid container">
        <div>
          <Link href="/" className="brand footer-brand bee-brand logo-brand"><span className="logo-brand-mark"><Image src="/media/herland-origin/official-logo.png" alt="Herland's bee farm" fill sizes="96px" quality={90} /></span><span className="logo-brand-copy"><strong>Herland&apos;s Honey</strong><small>Bee Farm</small></span></Link>
          <p>Pure and raw honey, with care for bees and pollinator-friendly farming.</p>
        </div>
        <div><h3>{t("Explore")}</h3><Link href="/shop">{t("Shop all")}</Link><Link href="/about">{t("Our story")}</Link><Link href="/pollination">Pollination</Link><Link href="/faq">FAQ</Link><Link href="/journal">{t("Journal")}</Link></div>
        <div><h3>{t("Customer care")}</h3><Link href="/contact">{t("Contact")}</Link><Link href="/help">{t("Help Center")}</Link><Link href="/faq">{t("Frequently Asked Questions")}</Link><a href={contactDetails.locationHref} target="_blank" rel="noreferrer">{t("Location")}: {t(contactDetails.location)}</a><a href={contactDetails.phoneHref}>{t("Phone number")}: {contactDetails.phoneDisplay}</a><Link href="/shipping">{t("Shipping Policy")}</Link><Link href="/returns">{t("Returns & Refund Policy")}</Link><Link href="/track">{t("Track order")}</Link></div>
        <div>
          <h3>Talk with Herland&apos;s Honey</h3>
          <p>{t("Call or WhatsApp us for product and order questions.")}</p>
          <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={16} /> {t("Chat on WhatsApp")} <ArrowUpRight size={14} /></a>
          <a href={contactDetails.catalogHref} target="_blank" rel="noreferrer"><Camera size={16} /> View WhatsApp Catalogue <ArrowUpRight size={14} /></a>
          <a href={contactDetails.instagramUrl} target="_blank" rel="noreferrer"><InstagramIcon size={16} /> Instagram <ArrowUpRight size={14} /></a>
          <a href={contactDetails.youtubeUrl} target="_blank" rel="noreferrer"><YouTubeIcon size={18} /> YouTube channel <ArrowUpRight size={14} /></a>
          <a href={contactDetails.phoneHref}><Phone size={16} /> {t("Call the farm")}</a>
        </div>
      </div>
      <div className="footer-bottom container"><span>© Herland&apos;s Honey Bee Farm</span><div><Link href="/privacy">{t("Privacy")}</Link><Link href="/terms">{t("Terms")}</Link></div></div>
    </footer>
  );
}

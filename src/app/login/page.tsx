"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function LoginPage() {
  const { t } = useLanguage();
  return (
    <main className="simple-page bee-auth-page">
      <span className="eyebrow">{t("My account")}</span>
      <h1>{t("Welcome back")}</h1>
      <div className="bee-auth-notice">
        <p>{t("Secure customer sign-in is not enabled yet because the store database and authentication service are not configured.")}</p>
        <p>Your basket and wishlist remain available on this device. Contact Herland's Honey for order help.</p>
        <Link href="/contact" className="reference-button reference-button-gold">Contact Herland's Honey</Link>
      </div>
      <p className="bee-auth-link">New to Herland's Honey? <Link href="/register">{t("Create account")}</Link></p>
    </main>
  );
}

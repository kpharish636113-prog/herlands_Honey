"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function RegisterPage() {
  const { t } = useLanguage();
  return (
    <main className="simple-page bee-auth-page">
      <span className="eyebrow">{t("My account")}</span>
      <h1>{t("Create an account")}</h1>
      <div className="bee-auth-notice">
        <p>{t("Customer account creation is not enabled yet because the store database and authentication service are not configured.")}</p>
        <p>{t("You can browse products, save a wishlist and send an order request through WhatsApp without an account.")}</p>
        <Link href="/shop" className="reference-button reference-button-gold">{t("Explore the shop")}</Link>
      </div>
      <p className="bee-auth-link">{t("Already have an account?")} <Link href="/login">{t("Sign in")}</Link></p>
    </main>
  );
}

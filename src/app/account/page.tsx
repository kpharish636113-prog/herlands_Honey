"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, MessageCircle, ShoppingBag, UserRound } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import { useShop } from "@/store/shop";

export default function AccountPage() {
  const { t } = useLanguage();
  const cartCount = useShop((state) => state.cart.reduce((sum, item) => sum + item.quantity, 0));
  const wishlistCount = useShop((state) => state.wishlist.length);

  return (
    <main className="simple-page bee-account-page">
      <span className="eyebrow">Herland's Honey Bee Farm</span>
      <h1>{t("My account")}</h1>
      <p>{t("Customer accounts and saved order history need secure server setup. You can still use your basket and wishlist on this device.")}</p>
      <div className="bee-account-grid">
        <Link href="/cart" className="bee-account-card"><ShoppingBag /><span><strong>{t("Your basket")}</strong><small>{cartCount} {t("items")}</small></span><ArrowUpRight /></Link>
        <Link href="/wishlist" className="bee-account-card"><Heart /><span><strong>{t("Your wishlist")}</strong><small>{wishlistCount} {t("saved products")}</small></span><ArrowUpRight /></Link>
        <Link href="/track" className="bee-account-card"><UserRound /><span><strong>{t("Track order")}</strong><small>{t("Ask the farm for an order update.")}</small></span><ArrowUpRight /></Link>
      </div>
      <div className="bee-account-support">
        <div><h2>{t("Need help with an order?")}</h2><p>Contact Herland's Honey directly for order questions.</p></div>
        <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer" className="reference-button reference-button-gold"><MessageCircle size={17} /> {t("Chat on WhatsApp")}</a>
      </div>
      <p className="bee-account-setup">{t("Account registration and sign-in will be enabled after database and authentication configuration.")}</p>
    </main>
  );
}

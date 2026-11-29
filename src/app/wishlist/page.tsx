"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { useShop } from "@/store/shop";
import { useLanguage } from "@/components/LanguageProvider";

export default function WishlistPage() {
  const ids = useShop((state) => state.wishlist);
  const { t } = useLanguage();
  const wished = products.filter((product) => ids.includes(product.id));

  return (
    <main className="simple-page bee-wishlist-page">
      <span className="eyebrow">{t("Saved for later")}</span>
      <h1>{t("Your wishlist")}</h1>
      {wished.length ? (
        <div className="product-grid">{wished.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      ) : (
        <div className="empty-state bee-wishlist-empty">
          <p>{t("Your wishlist is waiting for a favourite.")}</p>
          <Link className="reference-button reference-button-gold" href="/shop">{t("Explore honey")} <ArrowUpRight size={16} /></Link>
        </div>
      )}
    </main>
  );
}

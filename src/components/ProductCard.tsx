"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Eye, Heart, ShoppingBag, X } from "lucide-react";
import { getProductDisplayName, type Product } from "@/data/products";
import { useShop } from "@/store/shop";
import { useLanguage } from "@/components/LanguageProvider";

export default function ProductCard({ product }: { product: Product }) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const { language, t } = useLanguage();
  const addToCart = useShop((state) => state.addToCart);
  const toggleWishlist = useShop((state) => state.toggleWishlist);
  const wished = useShop((state) => state.wishlist.includes(product.id));
  const name = getProductDisplayName(product, language);
  const type = language === "ta" ? product.typeTa : product.type;
  const weight = language === "ta" ? product.weightTa : product.weight;
  const description = language === "ta" ? product.descriptionTa : product.description;

  useEffect(() => {
    if (!added) return;
    const timeout = window.setTimeout(() => setAdded(false), 1500);
    return () => window.clearTimeout(timeout);
  }, [added]);

  useEffect(() => {
    if (!quickViewOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setQuickViewOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [quickViewOpen]);

  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
  }

  return (
    <>
      <article className="product-card">
        <div className="product-image">
          <Link href={`/product/${product.slug}`} aria-label={`${t("View product")}: ${name}`}>
            <Image src={product.image} alt={name} fill sizes="(max-width: 900px) calc(50vw - 16px), 320px" quality={90} />
          </Link>
        <button
          className={`wish-button ${wished ? "active" : ""}`}
          aria-label={t(wished ? "Remove from wishlist" : "Add to wishlist")}
          onClick={() => toggleWishlist(product.id)}
        ><Heart size={18} fill={wished ? "currentColor" : "none"} /></button>
          <div className="product-card-actions">
            <button className="product-quick-view" onClick={() => setQuickViewOpen(true)} aria-label={`${t("Quick view")}: ${name}`}><Eye size={17} /><span>{t("Quick view")}</span></button>
            <button className="add-button" onClick={handleAddToCart} aria-label={`${t(added ? "Added to basket" : "Add to cart")}: ${name}`}><ShoppingBag size={17} /></button>
          </div>
        </div>
        <div className="product-info">
          <p className="product-type">{type}</p>
          <Link href={`/product/${product.slug}`}><h3>{name}</h3></Link>
          <div className="product-bottom">
            <div>
              <strong>₹{product.price}</strong>
              {product.originalPrice && <del style={{ marginLeft: 7, color: "#9b8e80" }}>₹{product.originalPrice}</del>}
              <span className="product-weight"> / {weight}</span>
            </div>
          </div>
          <span className="product-card-status" role="status" aria-live="polite">
            {added && <>{t("Added to basket")} · <Link href="/cart">{t("View basket")}</Link></>}
          </span>
        </div>
      </article>
      {quickViewOpen && (
        <div className="quick-view-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setQuickViewOpen(false);
        }}>
          <section className="quick-view-dialog" role="dialog" aria-modal="true" aria-labelledby={`quick-view-${product.id}`}>
            <button className="quick-view-close" onClick={() => setQuickViewOpen(false)} aria-label={t("Close quick view")}><X size={20} /></button>
            <div className="quick-view-image">
              <Image src={product.image} alt={name} fill sizes="(max-width: 700px) 90vw, 42vw" quality={90} />
            </div>
            <div className="quick-view-copy">
              <span className="reference-kicker">{type}</span>
              <h2 id={`quick-view-${product.id}`}>{name}</h2>
              <p className="quick-view-price">
                <strong>₹{product.price}</strong>
                {product.originalPrice && <del style={{ marginLeft: 7, color: "#9b8e80" }}>₹{product.originalPrice}</del>}
                {" / "}{weight}
              </p>
              <p>{description}</p>
              <div className="quick-view-actions">
                <button className="button dark" onClick={handleAddToCart}><ShoppingBag size={17} /> {t(added ? "Added to basket" : "Add to cart")}</button>
                <button className="button secondary" onClick={() => toggleWishlist(product.id)} aria-label={t(wished ? "Remove from wishlist" : "Add to wishlist")}><Heart size={18} fill={wished ? "currentColor" : "none"} /></button>
                {added && <Link className="bee-text-link" href="/cart" onClick={() => setQuickViewOpen(false)}>{t("View basket")} <ArrowUpRight size={16} /></Link>}
                <Link className="bee-text-link" href={`/product/${product.slug}`} onClick={() => setQuickViewOpen(false)}>{t("Full details")} <ArrowUpRight size={16} /></Link>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

"use client";

import { useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from "lucide-react";
import { getProductDisplayName, products, type Product } from "@/data/products";
import { useShop } from "@/store/shop";
import { useLanguage } from "@/components/LanguageProvider";
import ProductCard from "@/components/ProductCard";

export default function ProductDetails({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [addedForProductId, setAddedForProductId] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const { language, t } = useLanguage();
  const addToCart = useShop((state) => state.addToCart);
  const toggleWishlist = useShop((state) => state.toggleWishlist);
  const wished = useShop((state) => state.wishlist.includes(product.id));
  const name = getProductDisplayName(product, language);
  const description = language === "ta" ? product.descriptionTa : product.description;
  const weight = language === "ta" ? product.weightTa : product.weight;
  const added = addedForProductId === product.id;
  const galleryImages = product.galleryImages;
  const relatedProducts = products
    .filter((item) => item.id !== product.id && item.type === product.type)
    .concat(products.filter((item) => item.id !== product.id && item.type !== product.type))
    .slice(0, 4);

  const showImage = (index: number) => {
    setActiveImageIndex((index + galleryImages.length) % galleryImages.length);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (startX === null || endX === undefined || Math.abs(endX - startX) < 48) return;
    setActiveImageIndex((current) => (current + (endX < startX ? 1 : -1) + galleryImages.length) % galleryImages.length);
  };

  return (
    <main>
      <section className="container detail-grid">
        <div className="detail-gallery" style={{ minWidth: 0 }}>
          <div
            className="detail-image"
            style={{ overflow: "hidden", borderRadius: 12, background: "#fff", touchAction: "pan-y" }}
            role="group"
            aria-roledescription={t("Image carousel")}
            aria-label={`${name} ${t("Product images")}`}
            onTouchStart={(event) => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }}
            onTouchEnd={handleTouchEnd}
          >
            <Image
              key={galleryImages[activeImageIndex]}
              src={galleryImages[activeImageIndex]}
              alt={`${name}, ${t("Image")} ${activeImageIndex + 1}`}
              fill
              priority={activeImageIndex === 0}
              sizes="(max-width: 900px) calc(100vw - 96px), 650px"
              quality={90}
            />
            {galleryImages.length > 1 && (
              <>
                <button type="button" className="detail-image-arrow detail-image-previous" style={{ position: "absolute", zIndex: 1, top: "50%", left: 14, display: "grid", width: 44, height: 44, placeItems: "center", transform: "translateY(-50%)", border: "1px solid rgba(56,38,25,.16)", borderRadius: "50%", background: "rgba(255,249,237,.94)", color: "var(--brown)", boxShadow: "0 2px 8px rgba(56,38,25,.14)" }} aria-label={t("Previous image")} onClick={() => showImage(activeImageIndex - 1)}>
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button type="button" className="detail-image-arrow detail-image-next" style={{ position: "absolute", zIndex: 1, top: "50%", right: 14, display: "grid", width: 44, height: 44, placeItems: "center", transform: "translateY(-50%)", border: "1px solid rgba(56,38,25,.16)", borderRadius: "50%", background: "rgba(255,249,237,.94)", color: "var(--brown)", boxShadow: "0 2px 8px rgba(56,38,25,.14)" }} aria-label={t("Next image")} onClick={() => showImage(activeImageIndex + 1)}>
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
                <span className="detail-image-count" style={{ position: "absolute", zIndex: 1, right: 14, bottom: 14, padding: "5px 10px", borderRadius: 20, background: "rgba(56,38,25,.78)", color: "#fff", fontSize: 13, fontWeight: 600 }} aria-live="polite">{activeImageIndex + 1} / {galleryImages.length}</span>
              </>
            )}
          </div>
          {galleryImages.length > 1 && (
            <div className="detail-thumbnails" style={{ display: "flex", gap: 10, overflowX: "auto", padding: "12px 2px 4px" }} role="group" aria-label={t("Choose product image")}>
              {galleryImages.map((image, index) => (
                <button
                  type="button"
                  key={image}
                  className="detail-thumbnail"
                  style={{ position: "relative", flex: "0 0 72px", width: 72, height: 72, overflow: "hidden", padding: 0, border: `2px solid ${activeImageIndex === index ? "var(--gold)" : "rgba(56,38,25,.14)"}`, borderRadius: 8, background: "#fff", boxShadow: activeImageIndex === index ? "0 0 0 1px var(--gold)" : "none" }}
                  aria-label={`${t("View image")} ${index + 1}`}
                  aria-pressed={activeImageIndex === index}
                  onClick={() => showImage(index)}
                >
                  <Image src={image} alt="" fill sizes="72px" quality={75} style={{ objectFit: "contain" }} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{language === "ta" ? product.typeTa : product.type}</span>
          <h1>{name}</h1>
          <p className="detail-price">
            <strong>₹{product.price}</strong>
            {product.originalPrice && <del style={{ marginLeft: 9, color: "#9b8e80", fontSize: "0.75em" }}>₹{product.originalPrice}</del>}
            <span> / {weight}</span>
          </p>
          <div className="detail-pack-size"><span>{t("Pack size")}</span><strong>{weight}</strong></div>
          <div className="detail-actions">
            <div className="qty" role="group" aria-label={t("Quantity")}>
              <button type="button" aria-label={t("Decrease quantity")} onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
              <span>{quantity}</span>
              <button type="button" aria-label={t("Increase quantity")} onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button type="button" className="button dark" onClick={() => { for (let i = 0; i < quantity; i++) addToCart(product); setAddedForProductId(product.id); }}>
              <ShoppingCart size={20} aria-hidden="true" />
              {t("Add to cart")}
            </button>
            <button type="button" className="button secondary detail-wishlist-button" style={{ color: wished ? "#9e3428" : "var(--brown)", borderColor: "rgba(56,38,25,.2)" }} aria-label={t(wished ? "Remove from wishlist" : "Add to wishlist")} onClick={() => toggleWishlist(product.id)}><Heart size={18} fill={wished ? "currentColor" : "none"} /></button>
          </div>
          <p className="detail-cart-status" role="status" aria-live="polite">{added && t("Added to basket")}</p>
          {added && (
            <Link
              href="/cart"
              className="detail-view-cart-link"
              style={{ display: "inline-flex", width: "100%", minHeight: 48, alignItems: "center", justifyContent: "center", gap: 8, marginTop: 8, padding: "0 16px", border: "1px solid #c18a19", borderRadius: 8, background: "#dda326", color: "#382619", fontSize: 16, fontWeight: 700, textAlign: "center" }}
            >
              <ShoppingCart size={18} aria-hidden="true" />
              {t("View cart")}
            </Link>
          )}
          <p className="detail-description">{description}</p>
          <p className="illustrative-note">{t("Illustrative photo; actual product and packaging may vary.")}</p>
          <div className="facts">
            <div><small>{t("Product")}</small><strong>{name}</strong></div>
            <div><small>{t("Pack size")}</small><strong>{weight}</strong></div>
            <div><small>{t("Farm")}</small><strong>Herland's Honey Bee Farm</strong></div>
          </div>
        </div>
      </section>
      <section className="bee-related-section">
        <div className="bee-section-heading">
          <div><span className="reference-kicker">{t("Keep exploring")}</span><h2>{t("More from the catalogue")}</h2></div>
        </div>
        <div className="bee-featured-grid">
          {relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </main>
  );
}

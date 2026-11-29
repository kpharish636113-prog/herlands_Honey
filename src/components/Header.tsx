"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Search, ShoppingBag, Heart, X, Grid3X3, Home, UserRound, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useShop } from "@/store/shop";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const count = useShop((state) => state.cart.reduce((sum, item) => sum + item.quantity, 0));
  const wishlist = useShop((state) => state.wishlist);

  useEffect(() => {
    if (!open && !search) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setSearch(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open, search]);

  const links = [
    [t("Shop"), "/shop"],
    [t("Our Story"), "/about"],
    ["Research", "/research"],
    ["Pollination", "/pollination"],
    [t("Journal"), "/journal"],
    [t("FAQ"), "/faq"],
    [t("Contact"), "/contact"],
  ];

  return (
    <>
      <div className="announcement"><span>☎</span> {t("Call or WhatsApp to order")}</div>
      <header className="site-header">
        <div className="header-inner">
          <div className="header-left">
            <button className="icon-button reference-menu" aria-label={t("Open menu")} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Menu size={22} /></button>
            <button className="icon-button reference-search" aria-label={t("Search")} aria-expanded={search} aria-controls="site-search" onClick={() => setSearch(true)}><Search size={22} /></button>
            <nav className="desktop-nav" aria-label={t("Main navigation")}>
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          </div>
          <Link href="/" className="brand bee-brand logo-brand" aria-label="Herland's Honey Bee Farm home">
            <span className="logo-brand-mark"><Image src="/media/herland-origin/official-logo.png" alt="Herland's bee farm" fill sizes="96px" priority quality={90} /></span>
            <span className="logo-brand-copy"><strong>Herland's Honey</strong><small>Bee Farm</small></span>
          </Link>
          <div className="header-actions">
            <button className="language-toggle" onClick={() => setLanguage(language === "en" ? "ta" : "en")} aria-label={language === "en" ? "தமிழில் பார்க்க" : "View in English"}>{language === "en" ? "தமிழ்" : "EN"}</button>
            <Link href="/wishlist" className="icon-button wishlist-button" aria-label={`${t("Wishlist")} ${wishlist.length}`}><Heart size={21} /><span>{wishlist.length}</span></Link>
            <Link href="/account" className="icon-button account-button" aria-label={t("Account")}><UserRound size={22} /></Link>
            <Link href="/cart" className="icon-button cart-button" aria-label={`${t("Cart")} ${count}`} aria-live="polite" aria-atomic="true"><ShoppingBag size={22} /><span>{count}</span></Link>
          </div>
        </div>
      </header>

      <div className="site-pollination-scene" aria-hidden="true">
        <span className="site-sunflower">🌻</span>
        <div className="site-hive">
          <svg viewBox="0 0 100 86" focusable="false">
            <defs>
              <linearGradient id="site-hive-wax" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#ffe99a" />
                <stop offset=".52" stopColor="#efb43e" />
                <stop offset="1" stopColor="#c97b18" />
              </linearGradient>
              <linearGradient id="site-honey" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#ffe987" />
                <stop offset="1" stopColor="#d8810e" />
              </linearGradient>
            </defs>
            <path d="M50 2v10" stroke="#67411a" strokeWidth="2" strokeLinecap="round" />
            <path d="M50 10c-20 0-35 13-38 32-3 19 9 35 25 39h26c17-5 28-20 25-39-3-19-18-32-38-32Z" fill="url(#site-hive-wax)" stroke="#805015" strokeWidth="2" />
            <g fill="rgba(255,244,197,.26)" stroke="#a86416" strokeWidth="1.5" strokeLinejoin="round">
              <polygon points="28,23 36,18 44,23 44,32 36,37 28,32" />
              <polygon points="44,23 52,18 60,23 60,32 52,37 44,32" />
              <polygon points="60,23 68,18 76,23 76,32 68,37 60,32" />
              <polygon points="20,38 28,33 36,38 36,47 28,52 20,47" />
              <polygon points="36,38 44,33 52,38 52,47 44,52 36,47" />
              <polygon points="52,38 60,33 68,38 68,47 60,52 52,47" />
              <polygon points="68,38 76,33 84,38 84,47 76,52 68,47" />
              <polygon points="28,53 36,48 44,53 44,62 36,67 28,62" />
              <polygon points="44,53 52,48 60,53 60,62 52,67 44,62" />
              <polygon points="60,53 68,48 76,53 76,62 68,67 60,62" />
            </g>
            <path className="site-hive-glow" d="M29 62c14 5 28 5 42 0v7c-13 7-29 7-42 0Z" fill="url(#site-honey)" />
            <path d="M44 76c4-5 8-5 12 0-1 5-11 5-12 0Z" fill="#593514" />
          </svg>
          <span className="site-hive-drop" />
          <span className="site-hive-drop" />
          <span className="site-hive-drop" />
        </div>
        <span className="site-bee">
          <svg viewBox="0 0 64 48" focusable="false">
            <ellipse className="site-bee-wing site-bee-wing-back" cx="39" cy="17" rx="6" ry="10" transform="rotate(32 39 17)" />
            <ellipse className="site-bee-wing" cx="27" cy="16" rx="6" ry="10" transform="rotate(-32 27 16)" />
            <ellipse cx="37" cy="29" rx="17" ry="10" fill="#f4bd38" stroke="#382619" strokeWidth="2.5" />
            <path d="M30 20c-3 5-3 13 0 18m11-18c-3 5-3 13 0 18" fill="none" stroke="#382619" strokeWidth="5" />
            <circle cx="19" cy="29" r="7" fill="#f4bd38" stroke="#382619" strokeWidth="2.5" />
            <circle cx="17" cy="27" r="1.2" fill="#382619" />
            <path d="m15 22-4-5m9 5 1-5m-4 20-4 5m10-4-1 5m36-15-6 2 6 2" fill="none" stroke="#382619" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {open && (
        <div className="drawer-backdrop" onClick={() => setOpen(false)}>
          <aside id="mobile-menu" className="mobile-drawer" role="dialog" aria-modal="true" aria-label={t("Main navigation")} onClick={(event) => event.stopPropagation()}>
            <button className="icon-button drawer-close" aria-label={t("Close menu")} onClick={() => setOpen(false)}><X /></button>
            <Link href="/" className="brand drawer-brand bee-brand logo-brand"><span className="logo-brand-mark"><Image src="/media/herland-origin/official-logo.png" alt="" fill sizes="96px" quality={90} /></span><span className="logo-brand-copy"><strong>Herland's Honey</strong><small>Bee Farm</small></span></Link>
            {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
            <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}><MessageCircle size={18} /> {t("Chat on WhatsApp")}</a>
          </aside>
        </div>
      )}

      {search && (
        <div id="site-search" className="search-overlay" role="dialog" aria-modal="true" aria-label={t("Search")}>
          <div className="search-panel">
            <button className="icon-button search-close" aria-label={t("Close search")} onClick={() => setSearch(false)}><X /></button>
            <form action="/shop" className="search-form">
              <Search size={28} />
              <input name="q" autoFocus placeholder={t("Search products")} aria-label={t("Search products")} />
            </form>
            <div className="search-content">
              <div><b>{t("Trending searches")}</b><Link href="/shop?q=honeycomb" onClick={() => setSearch(false)}>{t("Honeycomb")}</Link><Link href="/shop?q=honey" onClick={() => setSearch(false)}>{t("Honey")}</Link></div>
              <div><b>{t("Select categories")}</b><Link href="/shop?type=Honey" onClick={() => setSearch(false)}>{t("Honey")}</Link><Link href="/shop?type=Honey%20blend" onClick={() => setSearch(false)}>{t("Honey blend")}</Link></div>
            </div>
          </div>
        </div>
      )}

      <nav className="mobile-commerce-nav" aria-label="Mobile quick navigation">
        <Link href="/"><Home /><span>{t("Home")}</span></Link>
        <Link href="/shop"><Grid3X3 /><span>{t("Shop")}</span></Link>
        <Link href="/cart" className="mobile-cart"><ShoppingBag /><span>{t("Cart")}</span>{count > 0 && <b>{count}</b>}</Link>
        <Link href="/wishlist"><Heart /><span>{t("Wishlist")}</span></Link>
        <Link href="/account"><UserRound /><span>{t("Account")}</span></Link>
      </nav>
    </>
  );
}

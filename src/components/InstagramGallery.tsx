"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, Play } from "lucide-react";
import { contactDetails } from "@/data/contact";
import { instagramGalleryProducts, instagramReelsPoster } from "@/data/instagram-gallery";
import { getProductDisplayName } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";

export default function InstagramGallery() {
  const { language, t } = useLanguage();

  return (
    <section className="bee-instagram-section" aria-labelledby="bee-instagram-title">
      <div className="bee-section-heading">
        <div>
          <span className="reference-kicker">{t("From Bee Sweety")}</span>
          <h2 id="bee-instagram-title">{t("A little more from the farm")}</h2>
          <p>{t("Explore product photos and follow along for farm stories and Reels.")}</p>
        </div>
        <a
          className="bee-instagram-follow"
          href={contactDetails.instagramUrl}
          target="_blank"
          rel="noreferrer"
        >
          <Camera size={18} aria-hidden="true" />
          <span>{t("Follow @bee_sweety_honey")}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="bee-instagram-grid">
        {instagramGalleryProducts.map((product) => {
          const name = getProductDisplayName(product, language);
          return (
            <Link
              className="bee-instagram-tile"
              href={`/product/${product.slug}`}
              key={product.id}
              aria-label={`${t("View product")}: ${name}`}
            >
              <Image
                src={product.image}
                alt={`${name} ${t("Product photo")}`}
                fill
                sizes="(max-width: 520px) calc((100vw - 56px) / 2), (max-width: 900px) calc((100vw - 72px) / 3), 280px"
                quality={75}
              />
              <span className="bee-instagram-tile-caption">
                <span>{name}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </Link>
          );
        })}

        <a
          className="bee-instagram-tile bee-instagram-reels-tile"
          href={`${contactDetails.instagramUrl}reels/`}
          target="_blank"
          rel="noreferrer"
          aria-label={t("Watch our Reels on Instagram")}
        >
          <Image
            src={instagramReelsPoster}
            alt=""
            fill
            sizes="(max-width: 520px) calc((100vw - 56px) / 2), (max-width: 900px) calc((100vw - 72px) / 3), 280px"
            quality={75}
          />
          <span className="bee-instagram-reels-overlay">
            <span className="bee-instagram-play"><Play size={18} fill="currentColor" aria-hidden="true" /></span>
            <span>{t("Watch our Reels on Instagram")}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}

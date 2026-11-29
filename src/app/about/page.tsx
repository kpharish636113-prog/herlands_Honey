"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import { products } from "@/data/products";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <main>
      <section className="shop-hero bee-about-hero">
        <div className="container">
          <span className="eyebrow">{t("Our story")}</span>
          <h1>Herland's Honey Bee Farm &amp; Research Centre</h1>
          <p>Pure honey, bee research and conservation, pollinator-friendly farming.</p>
        </div>
      </section>
      <section className="story-band">
        <div className="story-grid bee-about-story">
          <div className="story-image"><Image src="/media/herland-origin/western-ghats.jpg" alt="Western Ghats, Amaravathi Dam, Tamil Nadu" fill sizes="(max-width: 900px) calc(100vw - 48px), 640px" quality={90} /></div>
          <div className="story-copy">
            <span className="eyebrow">About Herland's Honey</span>
            <h2>One stop for pure honey and pollinator care.</h2>
            <p>Born from a deep passion for honeybees and backed by over five years of dedicated beekeeping experience and academic research, we provide pure raw and unprocessed honey, beehives, honey bee colonies and beekeeping equipment, pollination services, and consultation for pollinator-friendly farming.</p>
            <Link href="/shop" className="bee-text-link">{t("Explore the shop")} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
      <section className="bee-about-overview" aria-labelledby="about-overview-title">
        <div className="bee-about-overview-copy">
          <span className="reference-kicker">Herland&apos;s Honey Bee Farm</span>
          <h2 id="about-overview-title">Overview</h2>
          <p>At Herland&apos;s Honey Bee Farm, we&apos;re not just selling honey—we&apos;re on a mission. A mission to reconnect people with nature, one golden drop at a time.</p>
          <p>Bees and other pollinators help sustain the crops we rely on, yet their survival is at risk. That&apos;s why we practice scientific, sustainable beekeeping, helping our buzzing friends thrive while producing pure honey straight from the hive.</p>
          <p>We don&apos;t do mass production or shortcuts. We offer real, raw, responsibly harvested honey from locally nurtured bee colonies. Each jar reflects our commitment to nature, authenticity, and your wellbeing.</p>
          <p>Our work goes beyond honey. We educate people about the magic of bees, the science of beekeeping, and how ethically sourced honey can make a difference for people and the planet.</p>
          <p>Join us in making the world sweeter, one ethically harvested jar at a time. Let&apos;s create a buzz for sustainability together!</p>
        </div>
        <div className="bee-about-profile">
          <h3>Company information</h3>
          <dl className="bee-about-profile-grid">
            <div><dt>Phone</dt><dd><a href={contactDetails.phoneHref}>{contactDetails.phoneDisplay}</a></dd></div>
            <div><dt>Industry</dt><dd>Farming</dd></div>
            <div><dt>Company size</dt><dd>2–10 employees</dd></div>
            <div><dt>Headquarters</dt><dd>Udumalpet, Tamil Nadu</dd></div>
            <div><dt>Founded</dt><dd>2024</dd></div>
            <div><dt>Specialties</dt><dd>Beekeeping, pollination, and sustainability</dd></div>
            <div className="bee-about-profile-location">
              <dt>Location</dt>
              <dd>Udumalpet, Tamil Nadu 642126, India</dd>
              <a href="https://www.bing.com/maps?where=Udumalpet%2C%20Tamil%20Nadu%20642126%2C%20IN" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a>
            </div>
          </dl>
        </div>
      </section>
      <section className="farm-photo-gallery" aria-labelledby="farm-photo-title">
        <div className="bee-section-heading">
          <div>
            <span className="reference-kicker">Herland's farm</span>
            <h2 id="farm-photo-title">A look at the farm</h2>
          </div>
          <a className="bee-text-link" href={contactDetails.googlePhotosUrl} target="_blank" rel="noreferrer">See all Google photos <ArrowUpRight size={16} /></a>
        </div>
        <div className="farm-photo-grid">
          {[1, 2, 3, 4].map((number) => (
            <div className="farm-photo" key={number}>
              <Image src={`/media/herland-farm/farm-photo-${number}.jpg`} alt={`Herland's Honey Bee Farm photo ${number}`} fill sizes="(max-width: 900px) 50vw, 25vw" quality={90} />
            </div>
          ))}
        </div>
      </section>
      <section className="bee-about-contact">
        <div>
          <span className="reference-kicker">Udumalaipettai, Tamil Nadu</span>
          <h2>{t("Visit or contact us")}</h2>
          <p>{t(contactDetails.location)}</p>
          <div className="bee-contact-actions">
            <a className="reference-button reference-button-gold" href={contactDetails.locationHref} target="_blank" rel="noreferrer"><MapPin size={17} /> {t("Get directions")}</a>
            <a className="reference-button bee-outline-button" href={contactDetails.phoneHref}><Phone size={17} /> {contactDetails.phoneDisplay}</a>
          </div>
        </div>
        <div className="bee-about-language-card">
          <span className="reference-kicker">{t("Shop in two languages")}</span>
          <p>{t("Use the language switch in the header to browse the store in English or Tamil.")}</p>
        </div>
      </section>
      <section className="bee-related-section">
        <div className="bee-section-heading">
          <div><span className="reference-kicker">{t("From the catalogue")}</span><h2>{t("Explore the products")}</h2></div>
          <Link className="bee-text-link" href="/shop">{t("See all products")} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="bee-featured-grid">
          {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </main>
  );
}

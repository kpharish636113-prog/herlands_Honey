"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import { frequentlyAskedQuestions } from "@/data/faq";
import { products } from "@/data/products";

const categories = Array.from(
  new Map(products.map((product) => [product.type, product])).entries(),
);

export default function Home() {
  const { t } = useLanguage();

  return (
    <main>
      <section className="bee-hero">
        <div className="bee-hero-copy">
          <span className="reference-label">Herland's Honey Bee Farm · Udumalaipettai, Tamil Nadu</span>
          <h1>Much more than just honey.</h1>
          <p>Nestled in the foothills of the Western Ghats of Tamil Nadu, Herland's Honey Bee Farm blends beekeeping tradition with academic research to offer pure, unadulterated honey while protecting pollinators and supporting sustainable farming.</p>
          <div className="bee-hero-actions">
            <Link href="/shop" className="reference-button reference-button-gold">{t("Explore the shop")} <ArrowUpRight size={17} /></Link>
            <Link href="/about" className="bee-text-link">Meet Herland's Honey <ArrowDownRight size={16} /></Link>
          </div>
        </div>
        <div className="bee-hero-art">
          <Image
            src="/media/herland-origin/hero-bees.jpg"
            alt="Herland's Indian bee forest honey"
            fill
            priority
            sizes="(max-width: 900px) calc(100vw - 40px), 640px"
            quality={90}
          />
          <span className="bee-image-caption">From the WhatsApp catalogue</span>
        </div>
      </section>

      <section className="bee-category-section" aria-labelledby="bee-categories-title">
        <div className="bee-section-heading">
          <div>
            <span className="reference-kicker">{t("Browse the catalogue")}</span>
            <h2 id="bee-categories-title">{t("Find your favourite")}</h2>
          </div>
          <Link href="/shop" className="bee-text-link">{t("See all products")} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="bee-category-grid">
          {categories.map(([type, product], index) => (
            <Link
              className="bee-category-card"
              href={`/shop?type=${encodeURIComponent(type)}`}
              key={type}
            >
              <span className="bee-category-number">0{index + 1}</span>
              <div className="bee-category-image">
                <Image src={product.image} alt="" fill sizes="(max-width: 700px) 42vw, 220px" quality={90} />
              </div>
              <span className="bee-category-name">{t(type)}</span>
              <ArrowUpRight className="bee-category-arrow" size={17} />
            </Link>
          ))}
        </div>
      </section>

      <section className="bee-featured-section" aria-labelledby="bee-featured-title">
        <div className="bee-section-heading">
          <div>
            <span className="reference-kicker">{t("The full catalogue")}</span>
            <h2 id="bee-featured-title">{t("All products in the catalogue")}</h2>
            <p>Product details follow the supplied Herland's WhatsApp catalogue.</p>
          </div>
          <Link href="/shop" className="bee-text-link">Browse all 4 products <ArrowUpRight size={16} /></Link>
        </div>
        <div className="bee-featured-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="herland-origin-section" aria-labelledby="why-herland-title">
        <div className="bee-section-heading">
          <div>
            <span className="reference-kicker">The Herland's standard</span>
            <h2 id="why-herland-title">Why choose us?</h2>
          </div>
          <Link href="/about" className="bee-text-link">Discover our story <ArrowUpRight size={16} /></Link>
        </div>
        <div className="herland-origin-grid">
          <article className="herland-origin-card">
            <div className="herland-origin-card-image">
              <Image src="/media/herland-origin/research.png" alt="Herland's honey quality testing" fill sizes="(max-width: 900px) calc(100vw - 32px), 33vw" quality={90} />
            </div>
            <div className="herland-origin-card-copy">
              <span className="reference-kicker">Purity tested</span>
              <h3>Batch reports on every bottle</h3>
              <p>Each honey batch is tested and the adulteration report is available by scanning the QR code on the bottle lid. Fieh&apos;s test is used as a common honey-adulteration screening method.</p>
            </div>
          </article>
          <article className="herland-origin-card">
            <div className="herland-origin-card-image">
              <Image src="/media/herland-origin/western-ghats.jpg" alt="Western Ghats environment" fill sizes="(max-width: 900px) calc(100vw - 32px), 33vw" quality={90} />
            </div>
            <div className="herland-origin-card-copy">
              <span className="reference-kicker">Bee research</span>
              <h3>Understand and conserve bees</h3>
              <p>Our work includes bee biodiversity surveys, rock-bee colony dynamics, solitary-bee lifecycle studies, and pollination biology of crops such as nutmeg.</p>
              <Link href="/pollination" className="bee-text-link">Explore pollination <ArrowUpRight size={16} /></Link>
            </div>
          </article>
          <article className="herland-origin-card">
            <div className="herland-origin-card-image">
              <Image src="/media/herland-origin/hero-bees.jpg" alt="Honey bee workers feeding on honey" fill sizes="(max-width: 900px) calc(100vw - 32px), 33vw" quality={90} />
            </div>
            <div className="herland-origin-card-copy">
              <span className="reference-kicker">Pollen analysis</span>
              <h3>Know the floral source</h3>
              <p>Pollen grains in honey reveal each plant source. We analyse pollen with light microscopy, and honey with more than 45% pollen from one plant source is considered unifloral.</p>
              <Link href="/faq" className="bee-text-link">Read honey FAQs <ArrowUpRight size={16} /></Link>
            </div>
          </article>
        </div>
      </section>

      <section className="herland-services-section" aria-labelledby="services-title">
        <div className="bee-section-heading">
          <div>
            <span className="reference-kicker">More than honey</span>
            <h2 id="services-title">Herland's complete farm services</h2>
          </div>
          <Link href="/research" className="bee-text-link">Explore research <ArrowUpRight size={16} /></Link>
        </div>
        <div className="herland-services-grid">
          <article><span>01</span><h3>Pure honey</h3><p>Raw and unprocessed honey sourced from rock bees, little bees and Indian hive bees.</p></article>
          <article><span>02</span><h3>Bee colonies & equipment</h3><p>Beehives, honeybee colonies and beekeeping equipment for hobby and commercial beekeeping.</p></article>
          <article><span>03</span><h3>Pollination services</h3><p>Managed honeybee colonies and pollinator support for crops and farms in the region.</p></article>
          <article><span>04</span><h3>Farming consultation</h3><p>Scientific consultation for pollinator-friendly farming, bee conservation and sustainable practices.</p></article>
        </div>
      </section>

      <section className="bee-species-section" aria-labelledby="species-title">
        <div className="bee-section-heading">
          <div>
            <span className="reference-kicker">Our honey sources</span>
            <h2 id="species-title">Three bee species, three unique profiles</h2>
          </div>
        </div>
        <div className="bee-species-grid">
          <article><span>Apis dorsata</span><h3>Rock bees</h3><p>Wild honey collected from rock-bee colonies. Rich, seasonal and shaped by available floral sources.</p></article>
          <article><span>Apis florea</span><h3>Little bees</h3><p>Wild little-bee honey with a distinctive flavour that changes with location and flowering season.</p></article>
          <article><span>Apis indica</span><h3>Indian bees</h3><p>Available as wild forest honey or extracted hive honey from Indian bees housed in wooden hives.</p></article>
        </div>
      </section>

      <section className="bee-order-section">
        <div className="bee-order-image">
          <Image
            src="/media/herland-origin/western-ghats.jpg"
            alt="Western Ghats environment at Amaravathi Dam"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            quality={90}
          />
        </div>
        <div className="bee-order-copy">
          <span className="reference-kicker">{t("A simple way to order")}</span>
          <h2>{t("Choose what you love. We’ll help with the rest.")}</h2>
          <ol>
            <li><span>01</span>{t("Browse the product catalogue.")}</li>
            <li><span>02</span>{t("Add your choices to the basket.")}</li>
            <li><span>03</span>{t("Send your order request to the farm on WhatsApp.")}</li>
          </ol>
          <Link href="/shop" className="reference-button reference-button-gold">{t("Start browsing")} <ArrowUpRight size={17} /></Link>
          <p className="bee-order-note">{t("Delivery and payment details are confirmed directly with the farm.")}</p>
        </div>
      </section>

      <section className="bee-farm-note">
        <div>
          <span className="reference-kicker">{t("Visit or contact us")}</span>
          <h2>Herland's Honey Bee Farm</h2>
          <p>Udumalaipettai, Tamil Nadu 642102.</p>
          <div className="bee-contact-actions">
            <a className="reference-button reference-button-gold" href={contactDetails.locationHref} target="_blank" rel="noreferrer">
              <MapPin size={17} /> {t("Get directions")}
            </a>
            <a className="reference-button bee-outline-button" href={contactDetails.phoneHref}>
              <Phone size={17} /> {t("Call the farm")}
            </a>
          </div>
          <p className="bee-location-line">{t(contactDetails.location)}</p>
        </div>
        <div className="bee-contact-card">
          <span>{t("Questions about an order?")}</span>
          <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle size={23} />
            <span><strong>{t("Chat on WhatsApp")}</strong><small>{contactDetails.phoneDisplay}</small></span>
            <ArrowUpRight size={19} />
          </a>
        </div>
      </section>

      <section className="bee-faq-section" aria-labelledby="bee-faq-title">
        <div className="bee-faq-intro">
          <span className="reference-kicker">{t("A few helpful details")}</span>
          <h2 id="bee-faq-title">{t("Frequently asked questions")}</h2>
          <p>{t("Need something else? Contact the farm and we’ll help you directly.")}</p>
          <Link href="/contact" className="bee-text-link">Contact Herland's Honey <ArrowUpRight size={16} /></Link>
        </div>
        <div className="bee-faq-list">
          {frequentlyAskedQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{t(question)}<span aria-hidden="true">+</span></summary>
              <p>{t(answer)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bee-whatsapp-band">
        <div>
          <span>{t("Here to help")}</span>
          <h2>Talk to Herland's Honey Bee Farm.</h2>
        </div>
        <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer" className="reference-button reference-button-gold">
          <MessageCircle size={18} /> {t("Message us on WhatsApp")}
        </a>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ResearchPage() {
  return (
    <main>
      <section className="shop-hero bee-about-hero">
        <div className="container">
          <span className="eyebrow">Bee research and conservation</span>
          <h1>We study bees beyond the honey jar.</h1>
          <p>Herland&apos;s combines field research, ecological knowledge and practical beekeeping to protect pollinators.</p>
        </div>
      </section>

      <section className="simple-page">
        <article>
          <h2>Our research</h2>
          <p>There are more than 20,000 known bee species worldwide, but only eleven are honey bees. Many solitary bees are overlooked even though they provide indispensable pollination services. Our research aims to understand bee ecology, behaviour and conservation needs.</p>

          <div className="research-project-grid">
            <article><span>01</span><h3>Bee biodiversity</h3><p>Inventorying and documenting bee species found in the local landscape.</p></article>
            <article><span>02</span><h3>Rock-bee colonies</h3><p>Studying colony dynamics at aggregation nesting sites.</p></article>
            <article><span>03</span><h3>Solitary-bee life cycles</h3><p>Providing suitable nesting sites and observing the full lifecycle of solitary bees.</p></article>
            <article><span>04</span><h3>Nutmeg pollination</h3><p>Understanding pollination biology and identifying effective pollinators for nutmeg.</p></article>
          </div>

          <h2>Pollen analysis for unifloral honey</h2>
          <div className="research-feature">
            <div className="research-feature-image"><Image src="/media/herland-origin/research.png" alt="Pollen analysis and honey research" fill sizes="(max-width: 900px) calc(100vw - 32px), 50vw" quality={90} /></div>
            <div>
              <p>Pollen grains are present in honey and each plant has a distinctive pollen shape. Using light microscopy, Herland&apos;s identifies the plant source.</p>
              <p>Seasonal floral availability is considered during analysis. Honey containing more than 45% pollen from a single plant source is classified as unifloral honey.</p>
            </div>
          </div>

          <h2>Quality testing</h2>
          <p>Every honey batch is tested and the report is provided on the bottle lid. Customers can scan the QR code to view adulteration test reports. Fieh&apos;s test is used as a common method for honey adulteration screening.</p>

          <h2>Pollinator-friendly farming consultation</h2>
          <p>We support farmers with bee deployment, crop-specific pollination planning, bee-hotel support, managed hive selection and pollinator-safe field practices.</p>
          <Link href="/contact" className="reference-button reference-button-gold">Request consultation <ArrowUpRight size={17} /></Link>
        </article>
      </section>
    </main>
  );
}

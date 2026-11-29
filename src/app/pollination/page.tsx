import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function PollinationPage() {
  const crops = [
    "Apples", "Almonds", "Mangoes", "Guavas", "Lychees", "Cucumbers",
    "Melons", "Brinjal", "Tomatoes", "Mustard", "Sunflowers", "Sesame",
    "Coriander", "Cardamom", "Coffee", "Pulses",
  ];

  return (
    <main>
      <section className="shop-hero bee-about-hero">
        <div className="container">
          <span className="eyebrow">Pollination</span>
          <h1>Why bees are important for pollination?</h1>
          <p>Pollinators protect biodiversity, support ecosystems and help farms produce stronger crops.</p>
        </div>
      </section>

      <section className="simple-page">
        <article>
          <h2>What is pollination?</h2>
          <p>Pollination transfers pollen from a flower&apos;s male part, the anther, to its female part, the stigma. It allows plants to produce fruits and seeds and is carried out by bees, butterflies, birds, wind or water.</p>

          <h2>Are bees the only pollinators?</h2>
          <p>No. Butterflies, moths, birds, bats and small mammals also transfer pollen. These creatures are essential for ecosystems and agriculture.</p>

          <h2>Why do honeybees matter?</h2>
          <p>Honeybee colonies contain thousands of individuals, creating a large pollination workforce. Honeybees also show floral fidelity: they often visit flowers of the same species during a foraging trip, making pollen transfer efficient and improving crop yield.</p>

          <h2>Are we conserving the right species?</h2>
          <p>Conserving honeybees alone is not enough. There are more than 715 species of solitary bees, and many are overlooked despite their important role. Crops with poricidal anthers, including brinjal, tomato and chilli, can benefit from buzz pollination by bees such as Amegilla species. Smaller and stingless bees are especially effective for small flowers and polyhouses.</p>

          <h2>Crops that depend on bee pollination</h2>
          <div className="pollination-crops">
            {crops.map((crop) => <span key={crop}>{crop}</span>)}
          </div>

          <h2>How farmers can deploy bees</h2>
          <ul className="pollination-list">
            <li>Place managed honeybee colonies in wooden hives close to flowering fields.</li>
            <li>Support solitary bees with bee hotels.</li>
            <li>Introduce bees during the crop&apos;s flowering period.</li>
            <li>Select bee species adapted to the local environment and crop.</li>
            <li>Avoid harmful pesticides or apply them outside foraging hours.</li>
            <li>Maintain natural flowering plants around farms.</li>
            <li>Inspect colonies regularly and collaborate with local beekeepers.</li>
          </ul>

          <h2>Pumpkin pollination biology</h2>
          <p>Pumpkin is monoecious: male and female flowers grow on the same plant. Each female flower may be supported by 20 to 30 male flowers. Pollen from male flowers sticks to bees, and when bees move to female flowers for nectar, it reaches the stigma and enables fertilisation. Honeybees, solitary bees and stingless bees all contribute.</p>

          <Link href="/contact" className="reference-button reference-button-gold">Ask about pollination services <ArrowUpRight size={17} /></Link>
        </article>
      </section>
    </main>
  );
}

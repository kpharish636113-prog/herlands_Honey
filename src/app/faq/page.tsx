import { frequentlyAskedQuestions } from "@/data/faq";

export default function FAQPage() {
  return (
    <main>
      <section className="shop-hero bee-about-hero">
        <div className="container">
          <span className="eyebrow">Frequently asked questions</span>
          <h1>Everything you should know about honey.</h1>
        </div>
      </section>
      <section className="simple-page">
        <div className="bee-faq-list">
          {frequentlyAskedQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

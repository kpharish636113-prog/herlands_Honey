"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import { frequentlyAskedQuestions } from "@/data/faq";

const policyTitles: Record<string, string> = {
  privacy: "Privacy Policy",
  terms: "Terms and Conditions",
  shipping: "Shipping Policy",
  returns: "Returns & Refund Policy",
  track: "Track Your Order",
  faq: "Frequently Asked Questions",
  help: "Help Center",
};

export default function PolicyContent({ policy }: { policy: string }) {
  const { t } = useLanguage();
  const title = policyTitles[policy] ?? "Information";

  function requestTrackingUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const message = [
      "Hello Herland's Honey Bee Farm, please help me check this order.",
      `Order number: ${formData.get("orderNumber")}`,
      `Contact phone: ${formData.get("phone")}`,
    ].join("\n");
    window.location.assign(`https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(message)}`);
  }

  return (
    <main className="simple-page bee-policy-page">
      <span className="eyebrow">Herland's Honey Bee Farm</span>
      <h1>{t(title)}</h1>
      {policy === "track" ? (
        <>
          <p>{t("Order tracking is handled directly by the farm. Send your order number and phone number on WhatsApp to request an update.")}</p>
          <form className="bee-track-form" onSubmit={requestTrackingUpdate}>
            <input name="orderNumber" placeholder={t("Order number")} aria-label={t("Order number")} required />
            <input name="phone" type="tel" placeholder={t("Phone number")} aria-label={t("Phone number")} required />
            <button className="button dark" type="submit">{t("Request an update on WhatsApp")}</button>
          </form>
        </>
      ) : policy === "faq" || policy === "help" ? (
        <div className="bee-policy-faq">
          <p>For details not covered here, contact Herland's Honey directly.</p>
          {frequentlyAskedQuestions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{t(question)}<span aria-hidden="true">+</span></summary>
              <p>{t(answer)}</p>
            </details>
          ))}
          <Link href="/contact" className="reference-button reference-button-gold">Contact Herland's Honey</Link>
        </div>
      ) : (
        <div className="bee-policy-notice">
          <p>Contact Herland's Honey for the current policy before placing an order.</p>
          <p>{t("The store owner must provide and approve the final policy details before these terms can be published.")}</p>
          <Link href="/contact" className="bee-text-link">Contact Herland's Honey</Link>
        </div>
      )}
    </main>
  );
}

"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useShop } from "@/store/shop";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import { getProductDisplayName } from "@/data/products";

export default function CheckoutPage() {
  const cart = useShop((state) => state.cart);
  const { language, t } = useLanguage();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function sendOrderRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const customer = `${formData.get("firstName")} ${formData.get("lastName")}`.trim();
    const address = [
      formData.get("address"),
      formData.get("city"),
      formData.get("state"),
      formData.get("postalCode"),
    ].filter(Boolean).join(", ");
    const items = cart.map((item, index) => {
      const name = language === "ta" ? item.nameTa : item.name;
      const weight = language === "ta" ? item.weightTa : item.weight;
      const englishDisplayName = getProductDisplayName(item, "en");
      const tanglishName = englishDisplayName.slice(item.name.length).trim();
      const tanglish = language === "en" && tanglishName ? `\n${tanglishName}` : "";
      return [
        `*${index + 1}. ${name}*${tanglish}`,
        `Size       : ${weight}`,
        `Quantity   : ${item.quantity}`,
        `Amount     : ₹${(item.price * item.quantity).toLocaleString("en-IN")}`,
      ].join("\n");
    });
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const separator = "━━━━━━━━━━━━━━━━━━━━";
    const customerName = customer || "Customer";
    const message = [
      "🍯 *ORDER REQUEST – HERLAND'S HONEY BEE FARM*",
      "",
      "Hello Herland's Honey Bee Farm,",
      "",
      "I would like to request the following order:",
      "",
      separator,
      "🛒 *ORDER DETAILS*",
      separator,
      "",
      ...items.flatMap((item) => [item, ""]),
      separator,
      "💰 *ORDER SUMMARY*",
      separator,
      "",
      `Total Items     : ${totalItems}`,
      `*Subtotal       : ₹${subtotal.toLocaleString("en-IN")}*`,
      "",
      separator,
      "👤 *CUSTOMER DETAILS*",
      separator,
      "",
      `Name            : ${customerName}`,
      `Phone           : ${formData.get("phone")}`,
      `Email           : ${formData.get("email")}`,
      "",
      "📍 *DELIVERY ADDRESS*",
      "",
      address,
      "",
      separator,
      "📦 *DELIVERY & PAYMENT CONFIRMATION*",
      separator,
      "",
      "Kindly confirm the following:",
      "",
      "1. Product availability",
      "2. Delivery availability to my location",
      "3. Applicable shipping charges",
      "4. Final payable amount",
      "5. Available payment methods and payment details",
      "",
      "Please confirm my order and share the payment instructions so I can proceed.",
      "",
      "Thank you! 😊",
      "",
      "*Regards,*",
      `*${customerName}*`,
    ].join("\n");
    window.location.assign(`https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(message)}`);
  }

  if (!cart.length) {
    return <main className="empty-state"><h1>{t("Your basket is empty")}</h1><Link className="button dark" href="/shop">{t("Explore honey")}</Link></main>;
  }

  return (
    <main className="container checkout-layout">
      <form className="checkout-form" onSubmit={sendOrderRequest}>
        <h1>{t("Checkout")}</h1>
        <p>Enter your details to prepare an order request for Herland's Honey on WhatsApp.</p>
        <div className="form-grid">
          <input name="firstName" placeholder={t("First name")} aria-label={t("First name")} autoComplete="given-name" required />
          <input name="lastName" placeholder={t("Last name")} aria-label={t("Last name")} autoComplete="family-name" required />
          <input name="email" placeholder={t("Email address")} aria-label={t("Email address")} type="email" autoComplete="email" required />
          <input name="phone" placeholder={t("Phone number")} aria-label={t("Phone number")} type="tel" autoComplete="tel" required />
          <input name="address" placeholder={t("Address")} aria-label={t("Address")} autoComplete="street-address" required />
          <input name="city" placeholder={t("City")} aria-label={t("City")} autoComplete="address-level2" required />
          <input name="state" placeholder={t("State")} aria-label={t("State")} autoComplete="address-level1" required />
          <input name="postalCode" placeholder={t("Postal code")} aria-label={t("Postal code")} autoComplete="postal-code" required />
        </div>
        <p className="checkout-disclaimer">{t("This opens WhatsApp with a prefilled request. Review and send it there. The farm must confirm your order, delivery charges, and payment method; no payment is taken on this page.")}</p>
        <button
          className="button dark checkout-whatsapp-button"
          type="submit"
          style={{
            width: "100%",
            minHeight: 48,
            marginTop: 12,
            border: "1px solid #c18a19",
            borderRadius: 8,
            background: "#dda326",
            color: "#382619",
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {t("Send order request on WhatsApp")}
        </button>
      </form>
      <aside className="summary">
        <h2>{t("Order summary")}</h2>
        {cart.map((item) => (
          <div className="summary-row" key={item.id}>
            <span>{getProductDisplayName(item, language)} × {item.quantity}</span>
            <strong>₹{item.price * item.quantity}</strong>
          </div>
        ))}
        <div className="summary-row"><strong>{t("Subtotal")}</strong><strong>₹{subtotal}</strong></div>
        <p className="checkout-summary-note">{t("Delivery and payment details are confirmed directly with the farm.")}</p>
      </aside>
    </main>
  );
}

"use client";

import type { FormEvent } from "react";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/contact";
import InstagramIcon from "@/components/InstagramIcon";
import YouTubeIcon from "@/components/YouTubeIcon";

export default function ContactPage() {
  const { t } = useLanguage();

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fullName = `${formData.get("firstName")} ${formData.get("lastName")}`.trim();
    const message = [
      `Hello Herland's Honey Bee Farm, my name is ${fullName}.`,
      `Email: ${formData.get("email")}`,
      `Message: ${formData.get("message")}`,
    ].join("\n");
    window.location.assign(`https://wa.me/${contactDetails.whatsappNumber}?text=${encodeURIComponent(message)}`);
  }

  return (
    <main className="container contact-layout">
      <section className="contact-copy">
        <span className="eyebrow">{t("Contact")}</span>
        <h1>{t("We would love to hear from you")}</h1>
        <p>{t("Get in touch")}</p>
        <div className="contact-details">
          <h2>{t("Contact details")}</h2>
          <div className="contact-detail">
            <MapPin size={20} aria-hidden="true" />
            <div>
              <strong>{t("Location")}</strong>
              <a href={contactDetails.locationHref} target="_blank" rel="noreferrer">
                {t(contactDetails.location)}
              </a>
            </div>
          </div>
          <div className="contact-detail">
            <Phone size={20} aria-hidden="true" />
            <div>
              <strong>{t("Phone number")}</strong>
              <a href={contactDetails.phoneHref}>{contactDetails.phoneDisplay}</a>
            </div>
          </div>
          <div className="contact-detail">
            <Clock3 size={20} aria-hidden="true" />
            <div><strong>Opening hours</strong><span>{contactDetails.openingHours}</span></div>
          </div>
          <div className="contact-detail">
            <InstagramIcon size={20} />
            <div><strong>Instagram</strong><a href={contactDetails.instagramUrl} target="_blank" rel="noreferrer">@herlands_honey</a></div>
          </div>
          <div className="contact-detail">
            <YouTubeIcon size={20} />
            <div><strong>YouTube</strong><a href={contactDetails.youtubeUrl} target="_blank" rel="noreferrer">Herland&apos;s Honey Bee Farm</a></div>
          </div>
        </div>
      </section>
      <form className="contact-form" onSubmit={sendMessage}>
        <div className="form-grid">
          <input name="firstName" placeholder={t("First name")} aria-label={t("First name")} required />
          <input name="lastName" placeholder={t("Last name")} aria-label={t("Last name")} required />
        </div>
        <input name="email" style={{ marginTop: 16 }} type="email" placeholder={t("Email address")} aria-label={t("Email address")} required />
        <textarea name="message" style={{ marginTop: 16 }} placeholder={t("How can we help?")} aria-label={t("Message")} required />
        <p className="contact-form-note">{t("This opens WhatsApp with your message for you to review and send.")}</p>
        <button className="reference-button reference-button-gold contact-whatsapp-button" type="submit"><MessageCircle size={20} aria-hidden="true" />{t("Continue in WhatsApp")}</button>
      </form>
    </main>
  );
}

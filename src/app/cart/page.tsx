"use client";

import Image from "next/image";
import Link from "next/link";
import { useShop } from "@/store/shop";
import { useLanguage } from "@/components/LanguageProvider";
import { getProductDisplayName, products } from "@/data/products";

export default function CartPage() {
  const {cart,updateQuantity,removeFromCart}=useShop();
  const {language,t}=useLanguage();
  const subtotal=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  if(!cart.length)return <main className="empty-state"><h1>{t("Your basket is empty")}</h1><Link className="button dark" href="/shop">{t("Explore honey")}</Link></main>;
  return (
    <main className="container cart-layout">
      <section>
        <h1>{t("Your basket")}</h1>
        {cart.map((item) => (
          <article className="cart-row" key={item.id}>
            <div className="cart-thumb">
              <Image src={products.find((product) => product.id === item.id)?.image ?? item.image} alt={getProductDisplayName(item, language)} fill sizes="90px" quality={90} />
            </div>
            <div>
              <h3>{getProductDisplayName(item, language)}</h3>
              <span>{language === "ta" ? item.weightTa : item.weight}</span>
            </div>
            <div className="qty">
              <button aria-label={t("Decrease quantity")} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={t("Increase quantity")} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <div>
              <strong>₹{item.price * item.quantity}</strong>
              <br />
              <button className="remove-button" onClick={() => removeFromCart(item.id)}>{t("Remove")}</button>
            </div>
          </article>
        ))}
      </section>
      <aside className="summary">
        <h2>{t("Order summary")}</h2>
        <div className="summary-row">
          <span>{t("Subtotal")}</span>
          <strong>₹{subtotal}</strong>
        </div>
        <p className="checkout-summary-note">{t("Delivery and payment details are confirmed directly with the farm.")}</p>
        <Link
          href="/checkout"
          className="cart-checkout-link"
          style={{
            display: "flex",
            width: "100%",
            minHeight: 48,
            marginTop: 12,
            alignItems: "center",
            justifyContent: "center",
            padding: "0 16px",
            border: "1px solid #c18a19",
            borderRadius: 8,
            background: "#dda326",
            color: "#382619",
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.3,
            textAlign: "center",
            cursor: "pointer",
          }}
        >
          {t("Continue to checkout")}
        </Link>
      </aside>
    </main>
  );
}

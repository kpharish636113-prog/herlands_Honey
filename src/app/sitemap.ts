import type { MetadataRoute } from "next";
import { journalEntries } from "@/data/journal";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  const paths = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/videos",
    "/journal",
    "/faq",
    "/help",
    "/privacy",
    "/terms",
    "/shipping",
    "/returns",
    "/track",
    ...products.map((product) => `/product/${product.slug}`),
    ...journalEntries.map((entry) => `/journal/${entry.slug}`),
  ];
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}

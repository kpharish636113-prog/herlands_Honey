import { products } from "@/data/products";

const showcaseProductIds = new Set([1, 10, 2, 6, 9, 11]);

export const instagramGalleryProducts = products.filter((product) =>
  showcaseProductIds.has(product.id),
);

export const instagramReelsPoster = "/media/bee-sweety/4k/brand-banner.webp";

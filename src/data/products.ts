export type Product = {
  id: number;
  slug: string;
  name: string;
  nameTa: string;
  nameTanglish?: string;
  type: string;
  typeTa: string;
  price: number;
  originalPrice?: number;
  weight: string;
  weightTa: string;
  image: string;
  galleryImages: string[];
  description: string;
  descriptionTa: string;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "indian-bee-honey-forest",
    name: "Indian Bee Honey (Forest)",
    nameTa: "இந்திய தேனீ காட்டுத் தேன்",
    nameTanglish: "Indian Thenee Kattu Then",
    type: "Forest honey",
    typeTa: "காட்டுத் தேன்",
    price: 255,
    weight: "Catalogue pack",
    weightTa: "பட்டியல் பொதி",
    image: "/media/herlands-honey/indian-bee-honey-front.png",
    galleryImages: [
      "/media/herlands-honey/indian-bee-honey-front.png",
      "/media/herlands-honey/indian-bee-honey-back.png",
      "/media/herlands-honey/indian-bee-honey-details.png",
      "/media/herlands-honey/indian-bee-honey-range.png",
    ],
    description: "Collected from Indian honey bee (Apis indica F.) nesting in the wild. Squeezed honey; raw and unprocessed. Floral source changes with location and season.",
    descriptionTa: "காட்டில் கூடு கட்டும் இந்திய தேனீ (Apis indica F.)யிடமிருந்து சேகரிக்கப்பட்டது. பிழிந்தெடுக்கப்பட்ட பதப்படுத்தப்படாத கச்சா தேன். இடம் மற்றும் பருவத்துக்கு ஏற்ப மலர் மூலம் மாற்றமடைகிறது.",
  },
  {
    id: 2,
    slug: "rock-bee-honey",
    name: "Rock Bee Honey",
    nameTa: "பாறைத் தேனீ தேன்",
    nameTanglish: "Parai Thenee Then",
    type: "Wild honey",
    typeTa: "காட்டு தேன்",
    price: 255,
    weight: "500 g",
    weightTa: "500 கிராம்",
    image: "/media/herlands-honey/rock-bee-honey-front.png",
    galleryImages: [
      "/media/herlands-honey/rock-bee-honey-front.png",
      "/media/herlands-honey/rock-bee-honey-description.png",
      "/media/herlands-honey/rock-bee-honey-packs.png",
      "/media/herlands-honey/rock-bee-honey-ingredients.png",
      "/media/herlands-honey/rock-bee-honey-pack-label.png",
    ],
    description: "Collected from Rock bee (Apis dorsata F.) nesting in the wild. Squeezed honey; raw and unprocessed. Floral source changes with location and season.",
    descriptionTa: "காட்டில் கூடு கட்டும் பாறைத் தேனீ (Apis dorsata F.)யிடமிருந்து சேகரிக்கப்பட்டது. பிழிந்தெடுக்கப்பட்ட பதப்படுத்தப்படாத கச்சா தேன். இடம் மற்றும் பருவத்துக்கு ஏற்ப மலர் மூலம் மாற்றமடைகிறது.",
  },
  {
    id: 3,
    slug: "little-bee-honey",
    name: "Little Bee Honey",
    nameTa: "சிறிய தேனீ தேன்",
    nameTanglish: "Siriyai Thenee Then",
    type: "Wild honey",
    typeTa: "காட்டு தேன்",
    price: 260,
    weight: "Catalogue pack",
    weightTa: "பட்டியல் பொதி",
    image: "/media/herlands-honey/little-bee-honey-front.png",
    galleryImages: ["/media/herlands-honey/little-bee-honey-front.png"],
    description: "Collected from Little bees (Apis florea F.) nesting in the wild. Squeezed honey; raw and unprocessed. Floral source changes with location and season.",
    descriptionTa: "காட்டில் கூடு கட்டும் சிறிய தேனீ (Apis florea F.)யிடமிருந்து சேகரிக்கப்பட்டது. பிழிந்தெடுக்கப்பட்ட பதப்படுத்தப்படாத கச்சா தேன். இடம் மற்றும் பருவத்துக்கு ஏற்ப மலர் மூலம் மாற்றமடைகிறது.",
  },
  {
    id: 4,
    slug: "indian-hive-bee-honey",
    name: "Indian Hive Bee Honey",
    nameTa: "இந்திய தேன்கூடு தேன்",
    nameTanglish: "Indian Thenkoodu Then",
    type: "Hive honey",
    typeTa: "தேன்கூடு தேன்",
    price: 165,
    originalPrice: 195,
    weight: "Catalogue pack",
    weightTa: "பட்டியல் பொதி",
    image: "/media/herlands-honey/indian-hive-bee-honey-front.png",
    galleryImages: [
      "/media/herlands-honey/indian-hive-bee-honey-packs.png",
      "/media/herlands-honey/indian-hive-bee-honey-front.png",
      "/media/herlands-honey/indian-hive-bee-honey-ingredients.png",
    ],
    description: "Collected from Indian honey bee (Apis indica F.) housed in wooden hives. Extracted honey; raw and unprocessed. Floral source changes with location and season.",
    descriptionTa: "மரத் தேன்கூட்டுகளில் வளர்க்கப்படும் இந்திய தேனீ (Apis indica F.)யிடமிருந்து சேகரிக்கப்பட்டது. சுரண்டப்பட்ட பதப்படுத்தப்படாத கச்சா தேன். இடம் மற்றும் பருவத்துக்கு ஏற்ப மலர் மூலம் மாற்றமடைகிறது.",
  },
];

export function getProductDisplayName(product: Product, language: "en" | "ta"): string {
  if (language === "ta") return product.nameTa;
  const tanglish = product.nameTanglish ?? products.find((item) => item.id === product.id)?.nameTanglish;
  return tanglish ? `${product.name} (${tanglish})` : product.name;
}

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.category.upsert({
    where: { slug: "raw-honey" },
    update: {},
    create: { name: "Raw Honey", slug: "raw-honey" },
  });

  await prisma.product.upsert({
    where: { slug: "wildflower-gold" },
    update: {},
    create: {
      name: "Wildflower Gold",
      slug: "wildflower-gold",
      description: "Demonstration product. Replace with verified supplied product copy.",
      price: 749,
      compareAt: 899,
      categoryId: category.id,
    },
  });
}

main()
  .finally(async () => prisma.$disconnect());

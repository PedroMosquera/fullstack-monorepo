import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  { name: "Blue mug", slug: "blue-mug", priceCents: 1200, stock: 25 },
  { name: "Canvas tote", slug: "canvas-tote", priceCents: 1800, stock: 10 },
  { name: "Sticker pack", slug: "sticker-pack", priceCents: 500, stock: 200 },
  { name: "Desk plant (fake)", slug: "desk-plant", priceCents: 2400, stock: 4 },
];

async function main() {
  for (const p of products) {
    await prisma.product.upsert({ where: { slug: p.slug }, update: p, create: p });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db";
import { validateBody } from "../validate";

export const productsRouter = Router();

const productInput = z.object({
  name: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  priceCents: z.number().int().positive(),
  stock: z.number().int().min(0).default(0),
  imageUrl: z.string().url().optional(),
});

productsRouter.get("/", async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const pageSize = Math.min(100, Number(req.query.pageSize) || 20);
  const [items, total] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.product.count(),
  ]);
  res.json({ items, total, page, pageSize });
});

productsRouter.get("/:id", async (req, res) => {
  const product = await prisma.product.findUnique({ where: { id: Number(req.params.id) } });
  if (!product) {
    return res.status(404).json({ error: "not found" });
  }
  res.json(product);
});

productsRouter.post("/", validateBody(productInput), async (req, res) => {
  const product = await prisma.product.create({ data: req.body });
  res.status(201).json(product);
});

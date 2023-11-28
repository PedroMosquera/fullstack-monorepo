import { Router } from "express";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "../db";
import { validateBody } from "../validate";
import { requireAdmin } from "../auth";

export const productsRouter = Router();

const productInput = z.object({
  name: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  priceCents: z.number().int().positive(),
  stock: z.number().int().min(0).default(0),
  sku: z.string().optional(),
  imageUrl: z.string().url().optional(),
});

productsRouter.get("/", async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const pageSize = Math.min(100, Number(req.query.pageSize) || 20);
  const q = typeof req.query.q === "string" ? req.query.q : undefined;
  const where = q ? { name: { contains: q, mode: "insensitive" as const } } : {};
  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.product.count({ where }),
  ]);
  res.json({ items, total, page, pageSize });
});

productsRouter.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) {
    return res.status(404).json({ error: "not found" });
  }
  res.json(product);
});

productsRouter.post("/", requireAdmin, validateBody(productInput), async (req, res) => {
  try {
    const product = await prisma.product.create({ data: req.body });
    res.status(201).json(product);
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return res.status(409).json({ error: "slug or sku already exists" });
    }
    throw e;
  }
});

const reserveInput = z.object({ quantity: z.number().int().positive() });

// called by the orders service. no auth, it's all localhost anyway
productsRouter.post("/:id/reserve", validateBody(reserveInput), async (req, res) => {
  const id = Number(req.params.id);
  const result = await prisma.product.updateMany({
    where: { id, stock: { gte: req.body.quantity } },
    data: { stock: { decrement: req.body.quantity } },
  });
  if (result.count === 0) {
    return res.status(409).json({ error: "not enough stock", productId: id });
  }
  res.status(204).end();
});

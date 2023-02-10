import request from "supertest";
import { app } from "../src/app";
import { prisma } from "../src/db";

jest.mock("../src/db", () => ({
  prisma: {
    product: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  },
}));

const db = prisma as unknown as { product: Record<string, jest.Mock> };

const mug = {
  id: 1,
  name: "Blue mug",
  slug: "blue-mug",
  priceCents: 1200,
  stock: 25,
  imageUrl: null,
};

describe("GET /products", () => {
  it("returns the product list", async () => {
    db.product.findMany.mockResolvedValue([mug]);
    const res = await request(app).get("/products");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].slug).toBe("blue-mug");
  });
});

describe("GET /products/:id", () => {
  it("returns one product", async () => {
    db.product.findUnique.mockResolvedValue(mug);
    const res = await request(app).get("/products/1");
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Blue mug");
  });

  it("404s when the product does not exist", async () => {
    db.product.findUnique.mockResolvedValue(null);
    const res = await request(app).get("/products/999");
    expect(res.status).toBe(404);
  });
});

describe("POST /products", () => {
  it("creates a product", async () => {
    db.product.create.mockResolvedValue(mug);
    const res = await request(app)
      .post("/products")
      .send({ name: "Blue mug", slug: "blue-mug", priceCents: 1200, stock: 25 });
    expect(res.status).toBe(201);
  });

  it("rejects a bad slug", async () => {
    const res = await request(app)
      .post("/products")
      .send({ name: "Blue mug", slug: "Blue Mug", priceCents: 1200 });
    expect(res.status).toBe(400);
    expect(db.product.create).not.toHaveBeenCalled();
  });

  it("rejects negative price", async () => {
    const res = await request(app).post("/products").send({ name: "x", slug: "x", priceCents: -5 });
    expect(res.status).toBe(400);
  });
});

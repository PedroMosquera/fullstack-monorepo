import request from "supertest";
import { app } from "../src/app";
import { prisma } from "../src/db";

process.env.ADMIN_TOKEN = "test-token";

jest.mock("../src/db", () => ({
  prisma: {
    product: {
      findMany: jest.fn(),
      count: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      updateMany: jest.fn(),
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
    db.product.count.mockResolvedValue(1);
    const res = await request(app).get("/products");
    expect(res.status).toBe(200);
    expect(res.body.items).toHaveLength(1);
    expect(res.body.items[0].slug).toBe("blue-mug");
    expect(res.body.total).toBe(1);
  });

  it("caps pageSize at 100", async () => {
    db.product.findMany.mockResolvedValue([]);
    db.product.count.mockResolvedValue(0);
    const res = await request(app).get("/products?pageSize=500&page=2");
    expect(res.body.pageSize).toBe(100);
    expect(db.product.findMany).toHaveBeenCalledWith(expect.objectContaining({ skip: 100, take: 100 }));
  });

  it("passes the search term through", async () => {
    db.product.findMany.mockResolvedValue([]);
    db.product.count.mockResolvedValue(0);
    await request(app).get("/products?q=mug");
    expect(db.product.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { name: { contains: "mug", mode: "insensitive" } } }),
    );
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
      .set("Authorization", "Bearer test-token")
      .send({ name: "Blue mug", slug: "blue-mug", priceCents: 1200, stock: 25 });
    expect(res.status).toBe(201);
  });

  it("rejects a bad slug", async () => {
    const res = await request(app)
      .post("/products")
      .set("Authorization", "Bearer test-token")
      .send({ name: "Blue mug", slug: "Blue Mug", priceCents: 1200 });
    expect(res.status).toBe(400);
    expect(db.product.create).not.toHaveBeenCalled();
  });

  it("rejects negative price", async () => {
    const res = await request(app)
      .post("/products")
      .set("Authorization", "Bearer test-token")
      .send({ name: "x", slug: "x", priceCents: -5 });
    expect(res.status).toBe(400);
  });

  it("401s without a token", async () => {
    const res = await request(app).post("/products").send({ name: "x", slug: "x", priceCents: 5 });
    expect(res.status).toBe(401);
  });
});

describe("POST /products/:id/reserve", () => {
  it("409s when there is not enough stock", async () => {
    db.product.updateMany.mockResolvedValue({ count: 0 });
    const res = await request(app).post("/products/1/reserve").send({ quantity: 3 });
    expect(res.status).toBe(409);
  });

  it("204s on success", async () => {
    db.product.updateMany.mockResolvedValue({ count: 1 });
    const res = await request(app).post("/products/1/reserve").send({ quantity: 1 });
    expect(res.status).toBe(204);
  });
});

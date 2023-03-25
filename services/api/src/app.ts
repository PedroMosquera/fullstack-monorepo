import express from "express";
import cors from "cors";
import { productsRouter } from "./routes/products";

export const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/products", productsRouter);

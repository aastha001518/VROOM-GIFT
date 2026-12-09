import {
  getAllMerchandise,
  getMerchandiseById,
  createMerchandise,
} from "../model/merchandiseModel.js";
import { AppError } from "../utils/AppError.js";

export async function listMerchandise(req, res) {
  const items = await getAllMerchandise(req.query.category);
  res.json({ count: items.length, items });
}

export async function getMerchandiseItem(req, res) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    throw new AppError("Invalid merchandise id", 400);
  }
  const item = await getMerchandiseById(id);
  if (!item) {
    throw new AppError("Merchandise item not found", 404);
  }
  res.json({ item });
}

export async function addMerchandiseItem(req, res) {
  const { name, price } = req.body ?? {};
  if (!name || typeof name !== "string" || !name.trim()) {
    throw new AppError("name is required", 400);
  }
  if (price === undefined || Number.isNaN(Number(price)) || Number(price) < 0) {
    throw new AppError("Valid price is required", 400);
  }
  const item = await createMerchandise(req.body);
  res.status(201).json({ message: "Merchandise created", item });
}

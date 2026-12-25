import {
  getAllMerchandise,
  getMerchandiseById,
  createMerchandise,
  updateMerchandise,
  deleteMerchandise,
  setMerchImage,
} from "../model/merchandiseModel.js";
import { AppError } from "../utils/AppError.js";
import { validateMerchandise } from "../utils/validator.js";
import { removeUpload } from "../utils/files.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid merchandise id", 400);
  }
  return id;
}

export async function listMerchandise(req, res) {
  const items = await getAllMerchandise(req.query.category);
  res.json({ count: items.length, items });
}

export async function getMerchandiseItem(req, res) {
  const item = await getMerchandiseById(parseId(req.params.id));
  if (!item) {
    throw new AppError("Merchandise item not found", 404);
  }
  res.json({ item });
}

export async function addMerchandiseItem(req, res) {
  const error = validateMerchandise(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const item = await createMerchandise(req.body);
  res.status(201).json({ message: "Merchandise created", item });
}

export async function editMerchandiseItem(req, res) {
  const id = parseId(req.params.id);
  const existing = await getMerchandiseById(id);
  if (!existing) {
    throw new AppError("Merchandise item not found", 404);
  }

  const merged = { ...existing, ...req.body };
  const error = validateMerchandise(merged);
  if (error) {
    throw new AppError(error, 400);
  }

  const item = await updateMerchandise(id, merged);
  res.json({ message: "Merchandise updated", item });
}

export async function removeMerchandiseItem(req, res) {
  const item = await deleteMerchandise(parseId(req.params.id));
  if (!item) {
    throw new AppError("Merchandise item not found", 404);
  }
  await removeUpload(item.image_path);
  res.json({ message: "Merchandise deleted", item });
}

export async function uploadMerchandiseImage(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  const newPath = `merch/${req.file.filename}`;

  try {
    const id = parseId(req.params.id);
    const existing = await getMerchandiseById(id);
    if (!existing) {
      throw new AppError("Merchandise item not found", 404);
    }

    const item = await setMerchImage(id, newPath);
    await removeUpload(existing.image_path);
    res.json({ message: "Product image updated", item });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

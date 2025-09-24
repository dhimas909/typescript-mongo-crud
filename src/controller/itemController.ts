import { Request, Response } from "express"; 
import Item from "../models/Item";

// Ambil semua item
export const getItems = async (req: Request, res: Response) => {
  const items = await Item.find().populate("kategori");
  res.json(items);
};

// Tambah item baru
export const createItem = async (req: Request, res: Response) => {
  try {
    const item = new Item(req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err });
  }
};

// Update item by ID
export const updateItem = async (req: Request, res: Response) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err });
  }
};

// Hapus item by ID
export const deleteItem = async (req: Request, res: Response) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(400).json({ error: err });
  }
};
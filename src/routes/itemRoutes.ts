import { Router } from "express";
import { getItems, createItem, updateItem, deleteItem } from "../controller/itemController";

// Router untuk endpoint CRUD Item
const router = Router();

// GET semua item
router.get("/", getItems);

// POST tambah item
router.post("/", createItem);

// PUT update item by ID
router.put("/:id", updateItem);

// DELETE hapus item by ID
router.delete("/:id", deleteItem);

export default router;
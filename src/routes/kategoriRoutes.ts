import { Router } from "express";
import { getKategori, createKategori, deleteKategori } from "../controller/kategoriController";

// Router untuk endpoint CRUD Kategori
const router = Router();

// GET semua kategori
router.get("/", getKategori);

// POST tambah kategori
router.post("/", createKategori);

// DELETE hapus kategori by ID
router.delete("/:id", deleteKategori);

export default router;
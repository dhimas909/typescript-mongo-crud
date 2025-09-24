import { Request, Response } from "express";
import Kategori from "../models/kategori";

// Ambil semua kategori
export const getKategori = async (req: Request, res: Response) => {
  try {
    const kategori = await Kategori.find();
    res.json(kategori);
  } catch (err) {
    res.status(500).json({ error: "Gagal mengambil kategori" });
  }
};

// Tambah kategori baru
export const createKategori = async (req: Request, res: Response) => {
  try {
    const newKategori = new Kategori({ name: req.body.name });
    await newKategori.save();
    res.status(201).json(newKategori);
  } catch (err) {
    res.status(400).json({ error: "Gagal menambah kategori" });
  }
};

// Hapus kategori
export const deleteKategori = async (req: Request, res: Response) => {
  try {
    await Kategori.findByIdAndDelete(req.params.id);
    res.json({ message: "Kategori berhasil dihapus" });
  } catch (err) {
    res.status(400).json({ error: "Gagal menghapus kategori" });
  }
};
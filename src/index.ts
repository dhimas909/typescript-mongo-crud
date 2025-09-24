import path from "path";            // atur path file/folder
import express from "express";      // framework server
import mongoose from "mongoose";    // koneksi MongoDB
import dotenv from "dotenv";        // load .env
import cors from "cors";            // izinkan akses cross-origin
import itemRoutes from "./routes/itemRoutes";
import kategoriRoutes from "./routes/kategoriRoutes";

dotenv.config();

const app = express();

// middleware
app.use(cors());              // aktifkan CORS
app.use(express.json());      // parsing JSON body

// serve file statis (frontend di folder public)
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 5000;

// routes API
app.use("/items", itemRoutes);
app.use("/kategori", kategoriRoutes);

// koneksi MongoDB + jalankan server
mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/myLocalDB") 
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error(err));
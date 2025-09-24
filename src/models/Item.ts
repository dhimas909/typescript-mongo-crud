import mongoose, { Schema, Document } from "mongoose";

// Interface Item (untuk type checking di TypeScript)
export interface IItem extends Document {
  name: string;
  price: number;
  kategori: mongoose.Types.ObjectId; // relasi ke Kategori
}

// Schema Item (bentuk dokumen di MongoDB)
const ItemSchema: Schema = new Schema({
  name: { type: String, required: true },  
  price: { type: Number, required: true },
  kategori: { type: Schema.Types.ObjectId, ref: "Kategori" }
});

// Model Item (connect interface + schema ke MongoDB)
export default mongoose.model<IItem>("Item", ItemSchema);
import { Schema, model, Document } from "mongoose";

export interface IKategori extends Document {
  name: string;
}

const KategoriSchema = new Schema<IKategori>({
  name: { type: String, required: true }
});

export default model<IKategori>("Kategori", KategoriSchema);
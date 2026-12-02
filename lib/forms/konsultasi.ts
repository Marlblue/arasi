import { normalizeIdPhone, type FieldRules } from "./validate";
import { kebutuhan } from "../site";

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Aturan server form konsultasi (components/KontakSection.tsx). Harus tetap sinkron dengan
// atribut input di sana: aturan yang lebih ketat di sini membuat pengunjung yang lolos di
// browser ditolak tanpa tahu kolom mana.
export const RULES_KONSULTASI: FieldRules = {
  nama: { required: true, minLength: 2, maxLength: 80 },
  perusahaan: { required: true, minLength: 2, maxLength: 120 },
  email: { required: true, maxLength: 120, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  telepon: { required: true, pattern: /^[0-9+()\-\s]{8,20}$/, normalize: normalizeIdPhone },
  kategori: { required: true, pattern: new RegExp(`^(${kebutuhan.map(escape).join("|")})$`) },
  pesan: { required: true, maxLength: 3000 },
};

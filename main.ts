import { mkdirSync, writeFileSync } from "node:fs";

// 3 bahan persis (bawang, spaghetti, kuning telur); trik: karamelisasi 25 menit + yolk off-heat; hindari contoh brief (browned butter/lemon/flaky salt).
// Revisi finalisasi: angka harga $0.60 vs $28 dipertahankan karena
// membuat "tastes expensive" terukur, bukan sekadar klaim.
// Urutan kalimat mengikuti urutan masak yang sebenarnya:
// goreng bawang sampai mahogany, campur spaghetti + air pasta,
// kuning telur terakhir di luar api agar saus mengkilap, tidak pecah.
// Tiga bahan terbaca dalam sekali baca dan triknya satu-satunya
// langkah yang tidak bisa dibalik, jadi baris ini cookable persis
// seperti tertulis tanpa bahan tersembunyi di luar daftar.
// Air pasta disebut sebagai bagian teknik, bukan bahan keempat:
// ia berasal dari spaghetti yang sudah dihitung dalam daftar.
const ENTRY = "Fry 3 sliced onions 25 min to mahogany jam; toss with spaghetti, pasta water, 1 egg yolk off-heat: silky, sweet, carbonara-dark, $0.60 plate eating like $28.";
const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

if (ENTRY.trim().length === 0) throw new Error("entry must not be blank");
if (ENTRY.includes("\n")) throw new Error("entry must be one line");
const chars = [...ENTRY].length;
if (chars > MAX_CHARS) throw new Error(`entry is ${chars} chars, over the ${MAX_CHARS} cap`);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${OUT_PATH}`);

const NBSP = "\u00A0";

/** Tên riêng và từ ghép không được tách sang hai dòng. */
const PHRASES = [
  "Phùng Khắc Khoan",
  "Hai Bà Trưng",
  "Hà Nội",
  "Hàn Quốc",
  "Love is You",
  "mềm mại",
  "hoài niệm",
  "hoài cổ",
  "tư vấn",
  "mái che",
  "thi công",
];

/** Dính 2–3 chữ cuối câu với nhau để không có chữ nào đứng lẻ ở dòng cuối. */
export function vn(text: string): string {
  const joined = PHRASES.reduce((s, p) => s.replaceAll(p, p.replaceAll(" ", NBSP)), text.trim());
  const words = joined.split(" ");
  const keep = words.length >= 7 ? 3 : words.length >= 3 ? 2 : 1;
  const head = words.slice(0, words.length - keep).join(" ");
  const tail = words.slice(words.length - keep).join(NBSP);
  return head ? `${head} ${tail}` : tail;
}

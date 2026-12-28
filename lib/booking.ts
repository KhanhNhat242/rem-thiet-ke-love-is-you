import { site } from "@/data/site";

export type BookingValues = {
  name: string;
  phone: string;
  address: string;
  need?: string;
  types?: string[];
  date?: string;
  session?: string;
  note?: string;
};

export const UNSURE = "Chưa rõ, cần tư vấn";

export function normalizePhone(input: string): string {
  return input.replace(/[\s.\-()]/g, "").replace(/^\+?84/, "0");
}

export function isVietnamMobile(input: string): boolean {
  return /^0[35789]\d{8}$/.test(normalizePhone(input));
}

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD. */
export function todayInVietnam(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
}

export function bookingRows(v: BookingValues): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Họ tên", v.name.trim()],
    ["SĐT / Zalo", normalizePhone(v.phone)],
    ["Địa chỉ cần đo", v.address.trim()],
    ["Nhu cầu", v.need],
    ["Loại rèm quan tâm", v.types?.join(", ")],
    ["Ngày mong muốn", v.date],
    ["Buổi", v.session],
    ["Ghi chú", v.note?.trim()],
  ];
  return rows.filter((r): r is [string, string] => Boolean(r[1]));
}

export function bookingMessage(v: BookingValues): string {
  return [
    `Chào ${site.name}, mình muốn đặt lịch đo tại nhà:`,
    ...bookingRows(v).map(([k, val]) => `- ${k}: ${val}`),
  ].join("\n");
}

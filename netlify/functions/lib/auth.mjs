import { timingSafeEqual } from "node:crypto";

// Mật khẩu quản trị lấy từ biến môi trường ADMIN_PASSWORD trên Netlify.
export function isAdmin(req) {
  const pass = process.env.ADMIN_PASSWORD || "";
  const given = req.headers.get("x-admin-key") || "";
  if (!pass) return false;
  const a = Buffer.from(pass);
  const b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

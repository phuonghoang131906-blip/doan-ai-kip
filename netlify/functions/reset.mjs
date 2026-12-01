import { getStore } from "@netlify/blobs";
import { STORE_NAME } from "./lib/key.mjs";
import { isAdmin } from "./lib/auth.mjs";

export const config = { path: "/api/reset" };

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json; charset=utf-8" } });

// Xóa 1 người (body {id}) hoặc toàn bộ bảng (body {all:true}). Chỉ admin.
export default async (req) => {
  if (!process.env.ADMIN_PASSWORD) return json({ error: "ADMIN_PASSWORD_not_set" }, 500);
  if (!isAdmin(req)) return json({ error: "unauthorized" }, 401);
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const b = await req.json().catch(() => ({}));
  const store = getStore(STORE_NAME);
  if (b.all === true) {
    const { blobs } = await store.list({ prefix: "r-" });
    const chats = (await store.list({ prefix: "c-" })).blobs;
    await Promise.all([...blobs, ...chats].map((x) => store.delete(x.key)));
    return json({ ok: true, deleted: blobs.length });
  }
  if (typeof b.id === "string" && /^[A-Z0-9]{4,8}$/.test(b.id)) {
    await store.delete(`r-${b.id}`);
    await store.delete(`c-${b.id}`);
    return json({ ok: true, deleted: 1 });
  }
  return json({ error: "bad_request" }, 400);
};

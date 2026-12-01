import { getStore } from "@netlify/blobs";
import { STORE_NAME, rankSort, loadAll } from "./lib/key.mjs";
import { isAdmin } from "./lib/auth.mjs";

export const config = { path: "/api/results" };

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export default async (req) => {
  if (!process.env.ADMIN_PASSWORD) return json({ error: "ADMIN_PASSWORD_not_set" }, 500);
  if (!isAdmin(req)) return json({ error: "unauthorized" }, 401);
  const store = getStore(STORE_NAME);
  const records = (await loadAll(store)).sort(rankSort);
  // Gắn số tin nhắn và nội dung chat Kíp Studio (nếu có)
  const chats = {};
  const { blobs } = await store.list({ prefix: "c-" });
  await Promise.all(blobs.map(async (x) => { chats[x.key.slice(2)] = await store.get(x.key, { type: "json" }); }));
  for (const r of records) { const c = chats[r.id]; r.chatN = c ? c.n : 0; r.chatMsgs = c ? c.msgs || [] : []; }
  return json({ records, serverTime: new Date().toISOString() });
};

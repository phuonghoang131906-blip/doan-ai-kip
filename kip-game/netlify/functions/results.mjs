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
  const records = (await loadAll(getStore(STORE_NAME))).sort(rankSort);
  return json({ records, serverTime: new Date().toISOString() });
};

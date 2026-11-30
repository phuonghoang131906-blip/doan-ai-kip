import { getStore } from "@netlify/blobs";
import { STORE_NAME, rankSort, loadAll } from "./lib/key.mjs";

export const config = { path: "/api/leaderboard" };

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

// Công khai, chỉ trả tên + điểm (không trả thông tin nào khác).
export default async (req) => {
  const id = new URL(req.url).searchParams.get("id") || "";
  const all = (await loadAll(getStore(STORE_NAME))).sort(rankSort);
  const pick = (r, i) => ({ rank: i + 1, id: r.id, name: r.name, points: r.points, correct: r.correct, totalTime: r.totalTime });
  const top = all.slice(0, 30).map(pick);
  const mi = id ? all.findIndex((r) => r.id === id) : -1;
  return json({ top, players: all.length, me: mi >= 0 ? pick(all[mi], mi) : null });
};

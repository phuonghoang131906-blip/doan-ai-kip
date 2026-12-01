import { getStore } from "@netlify/blobs";
import { ANSWER_KEY, pointsFor, STORE_NAME, rankSort, loadAll, PROFILE, PROFILE_KEYS } from "./lib/key.mjs";

export const config = { path: "/api/submit" };

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const ID_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const makeId = () =>
  Array.from({ length: 6 }, () => ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)]).join("");

const int = (v, min, max, dflt) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max ? n : dflt;
};

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  let b;
  try {
    b = await req.json();
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  if (!b || b.consent !== true) return json({ error: "consent_required" }, 400);

  const name = String(b.name || "").replace(/[^0-9A-Za-zÀ-ỹ .\-_]/g, "").replace(/\s+/g, " ").trim().slice(0, 16);
  if (name.length < 1) return json({ error: "name_required" }, 400);

  const n = ANSWER_KEY.length;
  const rawA = Array.isArray(b.answers) ? b.answers : [];
  const answers = Array.from({ length: n }, (_, i) => int(rawA[i], -1, 3, -1));
  const rawT = Array.isArray(b.times) ? b.times : [];
  const times = Array.from({ length: n }, (_, i) => {
    const t = Number(rawT[i]);
    return Number.isFinite(t) ? Math.min(Math.max(Math.round(t * 10) / 10, 0), 60) : 0;
  });
  const hits = answers.map((a, i) => a === ANSWER_KEY[i]);
  const correct = hits.filter(Boolean).length;
  const points = hits.reduce((s, h, i) => s + pointsFor(h, times[i]), 0);
  const totalTime = Math.round(times.reduce((s, t) => s + t, 0) * 10) / 10;

  // Hồ sơ: mảng chỉ số phương án, máy chủ đổi sang nhãn; chỉ số lạ thì bỏ qua.
  const rawP = Array.isArray(b.profile) ? b.profile : [];
  const profile = {};
  PROFILE_KEYS.forEach((key, i) => {
    const idx = Number(rawP[i]);
    if (Number.isInteger(idx) && idx >= 0 && idx < PROFILE[key].length) profile[key] = PROFILE[key][idx];
  });

  const store = getStore(STORE_NAME);
  let id = "";
  for (let i = 0; i < 8; i++) {
    const c = makeId();
    if (!(await store.get(`r-${c}`))) {
      id = c;
      break;
    }
  }
  if (!id) return json({ error: "try_again" }, 503);

  const record = {
    id,
    ts: new Date().toISOString(),
    name,
    role: ["hocsinh", "phuhuynh", "khac"].includes(b.role) ? b.role : "khac",
    correct,
    total: n,
    points,
    totalTime,
    answers,
    times,
    profile,
    clientId: String(b.clientId || "").slice(0, 40),
  };
  await store.setJSON(`r-${id}`, record);

  const all = (await loadAll(store)).sort(rankSort);
  const rank = all.findIndex((r) => r.id === id) + 1;
  return json({ ok: true, id, name, correct, total: n, points, totalTime, rank, players: all.length });
};

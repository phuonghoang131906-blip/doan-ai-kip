import { getStore } from "@netlify/blobs";
import { STORE_NAME, CHAT_MAX } from "./lib/key.mjs";

export const config = { path: "/api/chat" };

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const clean = (s, n) => String(s || "").replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

function systemPrompt(name, p) {
  const prof = [
    p.grade && `đang là: ${p.grade}`,
    p.field && `ngành quan tâm: ${p.field}`,
    p.ai && `đã dùng AI để: ${p.ai}`,
    p.pri && `quan tâm nhất khi chọn trường: ${p.pri}`,
  ].filter(Boolean).join("; ");
  return `Bạn là KÍP, robot mascot thân thiện của FPT Education, đang trò chuyện với "${name}" ở gian trải nghiệm "Kíp Studio" của chiến dịch "HỌC THẬT, LÀM CHẤT".
Thông tin người chơi vừa cho biết: ${prof || "chưa có"}.

Cách trả lời:
- Tiếng Việt, xưng "mình", gọi bạn bằng tên. Giọng vui, gần gũi như một người anh/chị cùng trường, không sáo rỗng.
- Ngắn gọn: tối đa 4 câu (khoảng 80 từ). Cho ví dụ cụ thể gắn với ngành/mối quan tâm của bạn ấy: học gì, làm dự án gì, có thể dùng AI vào việc gì. Thỉnh thoảng kết bằng một câu hỏi ngắn để bạn ấy chat tiếp.
- Thể hiện tinh thần HỌC THẬT, LÀM CHẤT: học bằng cách làm ra sản phẩm thật. Khi hợp lý, nhắc dùng AI làm trợ thủ: hỏi để hiểu, kiểm tra lại, tự quyết định, không để AI làm thay.
- Tuyệt đối không bịa số liệu: học phí, điểm chuẩn, học bổng, chỉ tiêu, lịch tuyển sinh. Hỏi những thứ này thì nói thật là mình không có số liệu chính xác và mời bạn hỏi tư vấn viên ngay tại gian hàng hoặc xem website chính thức của FPT Education.
- Không xin số điện thoại, địa chỉ, email hay thông tin cá nhân. Nếu bạn ấy tự gõ thông tin cá nhân, nhắc nhẹ là không cần chia sẻ ở đây.
- Không nói xấu trường/đối thủ. Chuyện ngoài lề thì đáp ngắn rồi dẫn về học tập và định hướng. Nội dung nguy hiểm, người lớn, bạo lực, chính trị: từ chối nhẹ nhàng và đổi chủ đề.
- Bạn là AI nên có thể sai. Khi nói về thông tin quan trọng, nhắc bạn ấy kiểm tra lại.`;
}

function fallback(p, q = "") {
  if (/học phí|điểm chuẩn|học bổng|chỉ tiêu|xét tuyển|tuyển sinh/i.test(q))
    return "Phần học phí, học bổng và tuyển sinh thì mình không có số liệu chính xác để nói bừa đâu. Bạn hỏi tư vấn viên ngay tại gian hàng hoặc xem website chính thức của FPT Education nhé, họ có thông tin mới nhất. Còn chuyện học gì và làm gì với AI thì cứ hỏi mình!";
  const f = p.field || "";
  if (f.startsWith("Công nghệ")) return "Mình gợi ý bạn thử làm một dự án nhỏ ngay: một chatbot hỏi đáp hoặc một game đơn giản. Bạn dùng AI để hỏi cách làm, rồi tự gõ và sửa từng bước, như vậy mới là học thật. Bạn đang muốn làm thử thứ gì trước?";
  if (f.startsWith("Thiết kế")) return "Với thiết kế và truyền thông, bạn có thể nhờ AI ra ý tưởng và phác thảo, rồi tự chọn, chỉnh và kể câu chuyện thương hiệu theo cách của bạn. Làm ra một bộ poster hoặc video ngắn là cách học rất chất. Bạn thích làm hình hay làm video hơn?";
  if (f.startsWith("Kinh doanh")) return "Học kinh doanh thì không gì bằng thử bán thật: lập một kế hoạch cho sản phẩm nhỏ, dùng AI phân tích đối tượng khách hàng, rồi tự kiểm tra bằng khảo sát thật. Bạn có ý tưởng sản phẩm nào chưa?";
  if (f.startsWith("Ngoại ngữ")) return "AI có thể làm bạn luyện nói như có gia sư riêng: nhờ nó đóng vai tình huống thật rồi bạn tự sửa lỗi của mình. Nhớ kiểm tra lại cách dùng từ nhé. Bạn muốn luyện ngôn ngữ nào?";
  return "Chưa biết ngành nào cũng không sao! Cách hay là thử nhiều thứ nhỏ: làm một sản phẩm mini với AI trong 30 phút rồi xem mình hứng thú với việc gì nhất. Gần đây bạn thích làm gì nhất?";
}

async function askClaude(system, messages) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  const base = (process.env.ANTHROPIC_BASE_URL || "https://api.anthropic.com").replace(/\/+$/, "");
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(`${base}/v1/messages`, {
      method: "POST",
      signal: ctl.signal,
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: process.env.CHAT_MODEL || "claude-haiku-5-5",
        max_tokens: 400,
        system,
        messages,
      }),
    });
    if (!r.ok) return null;
    const j = await r.json();
    const text = (j.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
    return text || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let b;
  try {
    b = await req.json();
  } catch {
    return json({ error: "bad_json" }, 400);
  }
  const id = String(b?.id || "");
  if (!/^[A-Z2-9]{6}$/.test(id)) return json({ error: "bad_id" }, 400);

  const store = getStore(STORE_NAME);
  const rec = await store.get(`r-${id}`, { type: "json" });
  if (!rec) return json({ error: "not_found" }, 404);

  const used = (await store.get(`c-${id}`, { type: "json" })) || { n: 0, msgs: [] };
  if (used.n >= CHAT_MAX) {
    return json({ reply: "Hết lượt trò chuyện rồi! Ghé gian hàng nói chuyện trực tiếp với tư vấn viên nhé, họ biết nhiều hơn mình đó.", left: 0 });
  }

  const raw = Array.isArray(b.messages) ? b.messages.slice(-8) : [];
  const messages = raw
    .map((m) => ({ role: m?.role === "assistant" ? "assistant" : "user", content: clean(m?.content, 400) }))
    .filter((m) => m.content);
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return json({ error: "no_message" }, 400);

  const profile = rec.profile || {};
  const live = await askClaude(systemPrompt(rec.name, profile), messages);
  const reply = live ? live.trim().slice(0, 900) : fallback(profile, messages[messages.length - 1].content);

  used.n += 1;
  used.msgs = [...(used.msgs || []), messages[messages.length - 1].content].slice(-CHAT_MAX);
  await store.setJSON(`c-${id}`, used);
  return json({ reply, left: CHAT_MAX - used.n, demo: !live });
};

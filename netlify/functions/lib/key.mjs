// Đáp án đúng (theo THỨ TỰ GỐC của phương án trong public/index.html: luôn là phương án đầu tiên).
// Máy chủ tự chấm điểm từ đây, không tin điểm do điện thoại gửi lên.
export const ANSWER_KEY = [0, 0, 0, 0, 0, 0, 0, 0];

// Thời gian tối đa mỗi câu (giây). PHẢI trùng SECS trong public/index.html.
export const SECS = 15;

// Mỗi câu đúng = 100 điểm + thưởng tốc độ tối đa 100 điểm (trả lời càng nhanh càng cao).
export function pointsFor(correct, seconds) {
  if (!correct) return 0;
  const left = Math.max(0, SECS - Math.min(Math.max(seconds, 0), SECS));
  return 100 + Math.round((100 * left) / SECS);
}

export const STORE_NAME = "kip-results";

export function rankSort(a, b) {
  if (b.points !== a.points) return b.points - a.points;
  if (a.totalTime !== b.totalTime) return a.totalTime - b.totalTime;
  return a.ts < b.ts ? -1 : 1;
}

export async function loadAll(store) {
  const { blobs } = await store.list({ prefix: "r-" });
  const records = [];
  for (let i = 0; i < blobs.length; i += 25) {
    const got = await Promise.all(blobs.slice(i, i + 25).map((x) => store.get(x.key, { type: "json" })));
    for (const r of got) if (r) records.push(r);
  }
  return records;
}

// Câu hỏi hồ sơ (không chấm điểm). Thứ tự phương án PHẢI trùng PROFILE trong public/index.html.
export const PROFILE = {
  grade: ["Lớp 9 trở xuống", "Lớp 10", "Lớp 11", "Lớp 12", "Sinh viên / đã tốt nghiệp", "Phụ huynh"],
  field: ["Công nghệ thông tin / AI", "Thiết kế – Truyền thông", "Kinh doanh – Marketing", "Ngoại ngữ", "Chưa biết"],
  ai: ["Học bài", "Sáng tạo (vẽ, nhạc, video)", "Giải trí, tám chuyện", "Chưa dùng bao giờ"],
  pri: ["Học bổng – học phí", "Cơ hội việc làm", "Môi trường trẻ, năng động", "Ngành học hot"],
};
export const PROFILE_KEYS = ["grade", "field", "ai", "pri"];
export const CHAT_MAX = 8; // số tin nhắn tối đa của mỗi lượt chơi trong Kíp Studio

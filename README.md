# ĐOÁN AI CÙNG KÍP (game tranh tài trên điện thoại)

Người chơi nhập tên, nhìn 5 logo AI để đoán tên, câu cuối điền slogan chiến dịch (6 câu). Mỗi câu đúng được 100 điểm + tối đa 100 điểm thưởng tốc độ (trả lời càng nhanh càng cao). Điểm tối đa 1200. Cuối game hiện **bục vinh danh** (top 3 + bảng xếp hạng), tự cập nhật.

## Cấu trúc
- `public/index.html`: game; `public/admin.html`: bảng giám sát; `public/ai-1..5.png`: logo AI; `public/kip*.png`: mascot (8 biểu cảm cắt từ proposal).
- `netlify/functions/`: `submit` (nhận kết quả, máy chủ tự chấm điểm), `leaderboard` (công khai: chỉ tên + điểm), `results` (admin), `reset` (admin: xóa 1 người / xóa hết).
- Dữ liệu lưu trong Netlify Blobs, không cần cơ sở dữ liệu.

## Triển khai (Git → Netlify)
1. Đẩy thư mục này lên GitHub (repo riêng cũng được).
2. Netlify → Add new site → Import from Git → chọn repo. Không cần đổi cài đặt build.
3. Site settings → Environment variables → thêm `ADMIN_PASSWORD` (mật khẩu bạn tự đặt) rồi Deploy lại.
4. Dùng:
   - Người chơi quét QR tới trang chủ.
   - **Bục vinh danh để chiếu lên điện thoại ở trạm:** `https://<site>.netlify.app/#bang`
   - Giám sát: `https://<site>.netlify.app/admin.html` (có tỉ lệ đúng từng câu, tải CSV, xóa lượt chơi thử, xóa toàn bộ bảng).
5. **Trước ngày chạy thật:** chơi thử vài lượt rồi vào admin bấm "Xóa toàn bộ bảng".

Kéo thả thư mục vào Netlify sẽ không chạy được phần lưu dữ liệu, phải dùng Git.

## Chạy thử trên máy
`ADMIN_PASSWORD=abc123 npx netlify-cli dev`, mở `http://localhost:8888`.

## Chỉnh nội dung
- Câu hỏi: mảng `CH` trong `public/index.html`. Đáp án đúng luôn là phương án ĐẦU TIÊN (máy tự xáo khi hiển thị).
- Thời gian mỗi câu: `SECS` trong `index.html` PHẢI bằng `SECS` trong `netlify/functions/lib/key.mjs`.
- Công thức điểm: `pointsFor` trong `lib/key.mjs`.

## Quyền riêng tư
Chỉ lưu tên/biệt danh (tối đa 16 ký tự), đáp án, thời gian. Có dòng thông báo tên và kết quả sẽ hiện trên bảng xếp hạng (không cần bấm xác nhận). Không có số điện thoại hay thông tin khác. Xóa dữ liệu sau sự kiện bằng "Xóa toàn bộ bảng".


## Kíp Studio (chat với AI)
- Sau 8 câu đố, người chơi trả lời 4 câu hồ sơ (lớp, ngành thích, đã dùng AI để làm gì, quan tâm gì khi chọn trường) rồi mở khóa **Kíp Studio**, một khung chat với AI (KÍP). Mỗi lượt chơi được tối đa 8 tin nhắn (`CHAT_MAX` trong `netlify/functions/lib/key.mjs`).
- Cần biến môi trường **ANTHROPIC_API_KEY** trên Netlify (tùy chọn `CHAT_MODEL`, mặc định `claude-haiku-5-5`; `ANTHROPIC_BASE_URL` nếu dùng cổng trung gian). Không có khóa thì Kíp Studio vẫn chạy ở chế độ demo với câu trả lời soạn sẵn.
- Admin hiện thống kê hồ sơ (lớp, ngành, thói quen dùng AI, mối quan tâm), số người đã chat; CSV có thêm cột hồ sơ và nội dung tin nhắn đã hỏi.

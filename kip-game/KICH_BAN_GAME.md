# ĐOÁN AI CÙNG KÍP – Kịch bản game tranh tài
FPT Education · Big idea "HỌC THẬT, LÀM CHẤT" · Nhân vật chính: Robot KÍP (mascot trong proposal)

## 1. Ý tưởng
Radar của KÍP bắt được **5 tín hiệu AI lạ**. KÍP "bí tên" nên nhờ người chơi nhìn **logo để đoán tên con AI**. Sau khi nhận diện đủ 5 AI, một **cổng mật mã** chặn đường về đích, chỉ mở khi điền đúng **slogan của chiến dịch**. Cả game là một cuộc đua: ai đúng và nhanh nhất lên bục vinh danh.

- **Hình thức:** chơi trên điện thoại của người chơi (quét QR), khoảng 2 phút, không cần màn hình hay máy tính.
- **Thông điệp ẩn trong game:** biết tên AI chưa đủ, quan trọng là **cầm lái cùng AI**. Sau mỗi câu KÍP nhắc lại một thông điệp chiến dịch.
- **Cơ chế:** đua tốc độ, xem mục 3. Trả lời sai/hết giờ chỉ bị 0 điểm, KÍP vẫn động viên.

## 2. Nội dung 6 câu
| Câu | Hình hiện ra | Câu hỏi | Đáp án đúng | Đáp án gây cười | Thông điệp KÍP nhắc |
|---|---|---|---|---|---|
| 1 | Logo Claude (hình tia mặt trời cam) | Logo này là AI nào? | **Claude** | Mặt trời mini, DeepSeek, Copilot | Đừng chỉ học để biết AI, hãy học cách tạo ra giá trị cùng AI |
| 2 | Logo ChatGPT (bông hoa xoắn) | Biểu tượng này là AI nào? | **ChatGPT** | Cuộn dây thừng, Llama, Qwen | AI chỉ là trợ thủ, người cầm lái vẫn là bạn |
| 3 | Logo Gemini (ngôi sao 4 cánh nhiều màu) | Ngôi sao này là AI nào? | **Gemini** | Ngôi sao Giáng sinh, Mistral, Grok | Dùng AI lấy bản nháp, bạn quyết định và chịu trách nhiệm |
| 4 | Logo Perplexity (hình học trắng đen) | Logo này là AI nào? | **Perplexity** | Con bướm hậu hiện đại, Claude, Meta AI | AI giỏi tra cứu, học thật và làm chất là việc của bạn |
| 5 | Logo Grok (vòng tròn bị chém chéo) | Logo này là AI nào? | **Grok** | Hố đen đi du lịch, Gemini, Copilot | Đủ 5 AI rồi, còn cổng mật mã cuối |
| 6 | Bảng "HỌC THẬT, ____" | Điền slogan chiến dịch | **LÀM CHẤT** | NGỦ NHIỀU, COPY NHANH, CHƠI HẾT MÌNH | HỌC THẬT, LÀM CHẤT: học để làm ra sản phẩm ứng dụng thật |

Lưu ý: logo thuộc quyền của các chủ sở hữu, chỉ dùng trong game học phần này; nên ghi nguồn trong báo cáo (APA7).
Nếu nhóm muốn câu cuối là "Dẫn lối tương lai" thay vì "Học thật, làm chất", chỉ cần sửa object cuối của mảng `CH` trong `public/index.html`.

## 3. Thể thức tranh tài (kiểu đua vịt)
- Vào chơi chỉ 1 màn: nhập **tên/biệt danh** + tick đồng ý + bấm "ĐUA THÔI!". Đếm ngược 3-2-1 rồi vào câu hỏi ngay, **không có màn bấm tiếp tục** giữa các chặng. Sau mỗi câu tự chuyển sang chặng kế (chạm màn hình để bỏ qua chờ).
- **Điểm mỗi câu:** sai/hết giờ = 0; đúng = 100 + thưởng tốc độ tối đa 100 (trả lời tức thì được 200, sát giờ được ~100). Mỗi câu tối đa 15 giây. Tổng tối đa 1200.
- **Xếp hạng:** điểm cao hơn thắng; bằng điểm thì tổng thời gian ít hơn thắng.
- Máy bay trên đường đua tiến lên theo từng chặng; câu đúng sáng cam, câu sai xám.
- **Kết thúc:** hiện ngay điểm và hạng của bạn, **bục vinh danh top 3** (vương miện, huy chương) và bảng xếp hạng bên dưới; bảng tự cập nhật 5 giây/lần. Không còn phiếu/thẻ quà.
- **Bục vinh danh chiếu ở trạm:** mở `/#bang` trên một điện thoại đặt ở trạm.

## 4. Quà tặng
Gợi ý (nhóm tự quyết): Top 1 – Túi KÍP; Top 2–3 – Sổ tay KÍP; mọi người chơi – Bút KÍP. Chốt bảng theo từng khung giờ (ví dụ mỗi 30 phút) rồi phát quà cho top, sau đó xóa bảng ở admin để bắt đầu vòng mới.

## 5. Lời thoại bạn đóng vai KÍP ngoài đời
- Mở: "Chào phi công! Mình là KÍP. Quét mã, nhập tên rồi đua với mọi người, 2 phút thôi, top 3 có quà!"
- Khi có người vượt hạng: "Ôi, vừa có phi công vượt qua bạn rồi! Chơi lại ngay đi!"
- Chốt: "Nhớ nha: AI không học thay con. Con học cách cầm lái. #HocThatLamChat"

## 6. Dữ liệu cho Câu 3 (hiểu – cảm nhận – nhớ)
Do đã bỏ phiếu khảo sát để game gọn, dữ liệu thu được là:
| Dữ liệu | Chỉ số gợi ý |
|---|---|
| % đúng từng câu (admin) | **Hiểu** từng thông điệp (câu 1, 2: key message; 3: big idea; 4: vai trò KÍP; 5: tình huống; 6: định vị) |
| % người đạt ≥4/6 | Hiểu thông điệp chung |
| Thời gian trả lời đúng | Mức "nhớ/thuộc" (trả lời nhanh = nhớ rõ) |
| Số lượt chơi, số lần chơi lại | Mức hấp dẫn / cảm nhận (hành vi) |
Phần "cảm nhận" bằng lời có thể thu bằng cách hỏi miệng 2–3 người tại trạm hoặc mã QR Google Form riêng nếu cần, nhưng không bắt buộc trong game.

## 7. Quyền riêng tư (cho Câu 4)
- Chỉ lưu tên/biệt danh, đáp án, thời gian; bảng hạng công khai chỉ hiện tên + điểm.
- Ô đồng ý hiện tên lên bảng ngay màn đầu, nhắc người dưới 18 tuổi cần phụ huynh đồng ý.
- Admin có mật khẩu, xóa dữ liệu khi kết thúc học phần.

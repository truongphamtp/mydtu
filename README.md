# Công cụ giảng viên

Trang giới thiệu và blog hướng dẫn cho **Quản lý lớp học** và **Quản lý đề thi**.

- **Thêm đường tải:** chép bộ cài vào `tai/`, rồi sửa mục `TAI` ở đầu `noi-dung.mjs`.
- **Ra bản mới:** đổi `TAI`, `ban` trong `APP`, thêm mục vào `MOI`.
- **Sửa hoặc thêm bài blog:** mục `BAI` trong `noi-dung.mjs`.
- **Tìm kiếm:** tự lấy từ nội dung. Thêm từ đồng nghĩa ở mục `DONG_NGHIA`.
- **Dựng lại trang:** `node tao-trang.mjs` (không cần cài gì thêm), rồi commit cả các file `.html`.

Không sửa trực tiếp file `.html`, vì lần dựng sau sẽ ghi đè. Ảnh nằm trong `anh/`, chỉ dùng dữ liệu minh hoạ.

## Bật tải về

Người tải phải nhập email. Email được lưu vào một Google Sheet của bạn.

1. Tạo một Google Sheet mới, vào **Tiện ích mở rộng → Apps Script**.
2. Xoá hết mã có sẵn, dán toàn bộ `cong-cu/dang-ky-email.gs`, bấm **Lưu**.
3. Bấm **Triển khai → Tùy chọn triển khai mới**, chọn loại **Ứng dụng web**. Mục *Thực thi bằng tên* chọn **Tôi**, mục *Người có quyền truy cập* chọn **Bất kỳ ai**.
4. Bấm **Triển khai**, cấp quyền khi Google hỏi, rồi chép địa chỉ kết thúc bằng `/exec`.
5. Dán địa chỉ đó vào `DANG_KY` trong `noi-dung.mjs`, chạy `node tao-trang.mjs`.

**Báo bản mới:** mở Google Sheet, vào menu **Báo bản mới**, chọn ứng dụng, nhập số phiên bản và điểm mới, mỗi ý cách nhau bằng dấu chấm phẩy. Gmail thường gửi được khoảng 100 thư mỗi ngày; nếu còn người chưa nhận, hôm sau chạy lại với cùng số phiên bản.

Bộ cài nằm trong kho công khai, nên bước nhập email chỉ áp dụng khi tải từ trang web.

## Ảnh chụp màn hình

Chụp ở cửa sổ khoảng 1000x625, nét gấp đôi. Chụp cửa sổ rộng hơn thì chữ trong ảnh nhỏ và mờ. Mỗi ảnh có hai file webp không nén mất nét: `<tên>.webp` (màn hình nét cao) và `<tên>-1x.webp` (800x500, đúng cỡ hiện trên trang). Mã `?v=` tự đổi khi thay ảnh.

// Toàn bộ nội dung trang web. Sửa ở đây rồi chạy: node tao-trang.mjs

/** Dán đường tải vào giữa hai dấu nháy. Để trống thì trang ghi "Chưa mở tải". Nhiều file cho một máy thì viết { 'chip Apple': '…', 'chip Intel': '…' }. */
export const TAI = {
  'lop-hoc': { windows: 'tai/CaiDat-QuanLyLopHoc-1.5.3.exe', macos: 'tai/QuanLyLopHoc-1.5.3-mac.dmg', android: 'tai/QuanLyLopHoc-1.5.3.apk' },
  'de-thi': { windows: 'tai/CaiDat-QuanLyDeThi-1.4.2.exe', macos: { 'chip Apple': 'tai/QuanLyDeThi-1.4.2-mac-chip-Apple.tar.xz', 'chip Intel': 'tai/QuanLyDeThi-1.4.2-mac-chip-Intel.tar.xz' } },
};
// Địa chỉ nhận email (kết thúc bằng /exec), lấy theo README mục "Bật tải về". Để trống thì các nút tải chưa mở.
export const DANG_KY = 'https://script.google.com/macros/s/AKfycbzcelwgnTzO9J3rvI7ErrBFdPSpoAGSZX9CqkmJqpODh9DSFE5CwNeAg3ESEkVjjCRJ/exec';
export const LIEN_HE = 'https://github.com/truongphamtp/quan-ly-lop-hoc-web/issues';
export const NGAY = '01/01/2027';

export const APP = {
  'lop-hoc': {
    ten: 'Quản lý lớp học', ban: '1.5.3', icon: 'icon-lop-hoc.svg',
    he: { windows: 'Windows 10, 11', macos: 'macOS 11 trở lên', android: 'Điện thoại và máy tính bảng' },
    tom: 'Lấy lớp từ MyDTU, điểm danh, tính điểm, gửi email cho sinh viên, đưa điểm và đề cương lên MyDTU, in sổ đầu bài và phiếu kê.',
  },
  'de-thi': {
    ten: 'Quản lý đề thi', ban: '1.4.2', icon: 'icon-de-thi.png',
    he: { windows: 'Windows 10 trở lên, 64-bit', macos: 'macOS 11 trở lên. Xem loại chip: menu Apple, About This Mac' },
    tom: 'Lưu câu hỏi theo môn, bốc đề theo dạng và điểm, xuất Word bốn mã đề kèm đáp án.',
  },
};

// Trang của từng ứng dụng: [tiêu đề, mô tả, ảnh, chú thích ảnh, bài hướng dẫn]
export const TINH_NANG = {
  'lop-hoc': [
    ['Lấy lớp thẳng từ MyDTU', 'Đăng nhập MyDTU trong cửa sổ riêng, ứng dụng đọc danh sách lớp, sinh viên, lịch học, phòng và đề cương. Bạn xem lại rồi mới nhận. Có trên Windows và macOS.', 'lop-lay-mydtu', 'Xem lại từng lớp trước khi nhận từ MyDTU', 'lay-tu-mydtu'],
    ['Điểm danh chỉ cần bấm người vắng', 'Mọi người mặc định có mặt. Bấm Muộn, Vắng hoặc Có phép cho vài người còn lại, cộng điểm phát biểu ngay trên cùng dòng.', 'lop-diem-danh', 'Màn hình điểm danh một buổi học', 'diem-danh'],
    ['Bảng điểm tự tính theo quy định của bạn', 'Mỗi lớp có cột điểm, trọng số và cách trừ chuyên cần riêng. Gõ điểm trực tiếp hoặc dán cả cột từ Excel, bấm vào tên để xem cách tính.', 'lop-bang-diem', 'Bảng điểm với điểm cộng và cột chấm theo nhóm', 'bang-diem'],
    ['Chia nhóm một lần, dùng cả kỳ', 'Chia ngẫu nhiên, dán danh sách từ Excel hoặc chọn tay. Chấm một điểm cho cả nhóm, rồi chỉnh phần trăm hưởng của từng người.', 'lop-nhom', 'Các nhóm với đề tài và nhóm trưởng', 'chia-nhom'],
    ['Gửi email cho từng sinh viên', 'Gửi cho cả lớp, từng nhóm, nhóm trưởng hoặc người vắng. Mỗi người nhận một thư riêng từ Gmail của bạn, tự điền chuyên cần và bảng điểm của người đó.', 'lop-xem-thu', 'Xem trước thư tổng kết cuối môn của từng người', 'gui-email'],
    ['Đưa điểm lên MyDTU cho nhiều lớp', 'Chọn cột điểm của một hoặc nhiều lớp. Ứng dụng kiểm tra và gắn sẵn điểm vào trang nhập điểm, bạn tự bấm Upload Điểm và gõ mật khẩu. Lưu xong, ứng dụng đọc lại để đối chiếu.', 'lop-dua-diem', 'Các cột điểm đã kiểm tra, sẵn sàng đưa lên', 'dua-diem-mydtu'],
    ['Sổ đầu bài điền sẵn từ dữ liệu điểm danh', 'Ngày, giờ và số sinh viên có mặt lấy từ các buổi đã điểm danh. Phòng, địa điểm và nội dung có sẵn nếu lớp lấy từ MyDTU.', 'lop-so-dau-bai', 'Bảng nhập liệu cho sổ đầu bài', 'so-dau-bai'],
    ['Lấy cột điểm và nội dung từ đề cương', 'Đề cương đọc từ MyDTU hoặc file Word. Ứng dụng nhận ra cơ cấu điểm và chia nội dung cho từng buổi theo lịch dạy, bạn xem trước rồi mới điền. File Word đó đưa tiếp được lên MyDTU.', 'lop-de-cuong', 'Xem trước nội dung lấy từ đề cương', 'lay-tu-de-cuong'],
    ['Phiếu kê khối lượng KL 05 và KL 06', 'Mỗi học kỳ một phiếu, mỗi lớp một dòng, mỗi phiếu in vừa một trang A4.', 'lop-phieu-ke', 'Phiếu kê khối lượng của học kỳ', 'phieu-ke-khoi-luong'],
  ],
  'de-thi': [
    ['Ngân hàng câu hỏi riêng cho từng môn', 'Ba loại câu: trắc nghiệm bốn phương án, câu hỏi ngắn và tự luận. Câu hỏi chứa được hình, bảng và công thức toán.', 'de-cau-hoi', 'Danh sách câu hỏi của một môn', 'ngan-hang-cau-hoi'],
    ['Phân dạng để đề nào cũng cân đối', 'Đặt mã dạng như TN01, NG01, TL01. Bạn luôn thấy mỗi dạng có bao nhiêu câu và còn bao nhiêu câu chưa ra đề.', 'de-dang', 'Các dạng câu hỏi theo từng loại', 'dang-cau-hoi'],
    ['Chọn số câu và điểm, ứng dụng bốc đề', 'Nhập số câu của từng dạng và điểm cả phần, điểm mỗi câu được chia sẵn. Thông tin in trên đề nhập ngay bên cạnh.', 'de-tao-de', 'Màn hình tạo đề', 'tao-de'],
    ['Xem và đổi từng câu trước khi xuất', 'Đề đã bốc hiện đủ câu hỏi và đáp án. Bấm Đổi câu để thay một câu chưa ưng. Ứng dụng cảnh báo khi đề trùng quá 30% với một trong các đề gần nhất của môn.', 'de-da-boc', 'Đề đã bốc, đáp án đúng tô xanh', 'xuat-de-word'],
    ['Đổi mẫu Word theo đơn vị của bạn', 'Lưu mẫu đang dùng ra máy, sửa bằng Word rồi thay vào ứng dụng. Logo cũng thay được.', 'de-mau-word', 'Ba mẫu Word của ứng dụng', 'mau-word-va-logo'],
  ],
};

const anh = (f, chu) => `<figure><a href="../anh/${f}.webp"><img src="../anh/${f}.webp" alt="${chu}" loading="lazy"></a><figcaption>${chu}</figcaption></figure>`;
const dt = (...ds) => `<div class="phones">${ds.map(([f, chu]) => anh(f, chu)).join('')}</div>`;
const buoc = (...b) => `<ol class="steps">${b.map((x) => `<li>${x}</li>`).join('')}</ol>`;
const luu = (t) => `<aside class="tip"><b>Lưu ý</b> ${t}</aside>`;
const bang = (h, ...r) => `<div class="scroll"><table><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map((x) => `<tr>${x.map((y) => `<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// Bài blog. phan: các mục [tiêu đề, nội dung HTML]. tiep: bài nên đọc tiếp.
export const BAI = [
  {
    ma: 'lay-tu-mydtu', app: 'lop-hoc', nhom: 'Bắt đầu', ten: 'Lấy lớp, sinh viên và lịch dạy từ MyDTU',
    tom: 'Đăng nhập một lần, nhận cả học kỳ, không phải tải từng file.', anh: 'lop-lay-mydtu', tiep: ['diem-danh', 'dua-diem-mydtu'],
    phan: [
      ['Cần chuẩn bị', '<p>Máy tính Windows hoặc macOS có Internet và tài khoản MyDTU của bạn. Bản Android chưa có tính năng này: bạn lấy lớp trên máy tính, rồi chuyển sang điện thoại <a href="dung-tren-android.html">qua Google Drive hoặc file sao lưu</a>.</p>'],
      ['Lấy lớp của một học kỳ', buoc('Bấm <b>Lấy từ MyDTU…</b> ở cuối cột bên trái.', 'Đăng nhập trong cửa sổ MyDTU vừa mở. Ứng dụng tự tìm các lớp của học kỳ đang chọn.', 'Kiểm tra <b>Học kỳ</b> và <b>Năm học</b>. Đổi học kỳ thì bấm <b>Tìm lớp</b>.', 'Đánh dấu các lớp cần lấy và bấm <b>Lấy dữ liệu</b>. Trong lúc ứng dụng đọc, đừng bấm trong cửa sổ MyDTU.') + anh('lop-lay-mydtu-1', 'Lớp trên MyDTU, ghi rõ lớp mới và lớp đã có')],
      ['Xem lại rồi nhận', buoc('Đọc dòng dưới tên mỗi lớp: số sinh viên, số buổi, số buổi đã biết phòng và đề cương.', 'Bỏ dấu lớp chưa muốn nhận.', 'Bấm <b>Nhận vào ứng dụng</b>. Chưa bấm nút này thì các lớp trong ứng dụng chưa thay đổi.') + anh('lop-lay-mydtu', 'Lớp đã có chỉ ghi phần thay đổi')],
      ['Ứng dụng lấy những gì', bang(['Dữ liệu', 'Dùng để'], ['Danh sách sinh viên', 'Tạo lớp hoặc cập nhật người vào, người huỷ lớp'], ['Ngày và giờ học', 'Tạo các buổi điểm danh'], ['Phòng và cơ sở', 'Điền sẵn sổ đầu bài'], ['Đề cương môn học', 'Tạo cột điểm cho lớp mới và nội dung từng buổi']) + '<p>Lớp chưa có đề cương trên MyDTU thì ứng dụng dùng đề cương của lớp cùng môn, nếu có. Bạn cũng có thể <a href="dua-de-cuong-mydtu.html">đưa đề cương lên MyDTU</a> từ file Word.</p>'],
      ['Phòng học và lịch khác nhau', '<p>Ứng dụng đọc phòng của từng buổi trên Lịch dạy. Dòng chữ đỏ dưới tên lớp báo buổi chưa rõ phòng, lệch giờ, hoặc chỉ có ở một trong hai trang. Hãy đối chiếu các buổi đó với lịch của trường.</p>'],
      ['Lấy lại giữa kỳ có mất dữ liệu không', '<p>Không. Điểm danh và điểm được giữ nguyên. Phòng bạn tự nhập khác với MyDTU chỉ bị thay khi bạn đánh dấu <b>Thay … chỗ bạn tự nhập</b>. Với lớp đã có, ứng dụng không tự đổi cột điểm. Sinh viên không còn trong danh sách được ghi là huỷ lớp và vẫn khôi phục được.</p>' + luu('Dòng chữ đỏ báo quá nửa sinh viên không khớp thường là do nhầm lớp hoặc nhầm học kỳ. Hãy kiểm tra trước khi chọn.')],
      ['Khi ứng dụng không đọc được một lớp', '<ul><li>Mở trang Điểm danh của lớp đó trong cửa sổ MyDTU, rồi bấm <b>Lấy lớp đang mở trên MyDTU</b>.</li><li>Hoặc tự bấm tải file trong cửa sổ MyDTU. Khi hộp này đang mở, ứng dụng tự nhận file danh sách, đề cương Word và file nhập điểm.</li><li>Vẫn chưa được thì <a href="tao-lop-dau-tien.html">tạo lớp từ file danh sách</a>.</li></ul>'],
      ['Mật khẩu MyDTU có an toàn không', '<p>Bạn gõ mật khẩu trên trang của trường. Ứng dụng không đọc và không lưu mật khẩu. Ở bước lấy lớp, ứng dụng chỉ xem và tải, không ghi gì lên MyDTU.</p>' + luu('Phiên đăng nhập có thể còn lại trên máy như ở trình duyệt. Dùng máy chung thì hãy đăng xuất MyDTU trước khi đóng.')],
    ],
  },
  {
    ma: 'tao-lop-dau-tien', app: 'lop-hoc', nhom: 'Bắt đầu', ten: 'Tạo lớp từ file danh sách của trường',
    tom: 'Cách làm khi không lấy từ MyDTU, dùng được cả trên Android.', anh: 'lop-tao-lop', tiep: ['lay-tu-mydtu', 'lay-tu-de-cuong'],
    phan: [
      ['Cần chuẩn bị', '<p>Trên Windows và macOS, cách nhanh hơn là <a href="lay-tu-mydtu.html">lấy lớp thẳng từ MyDTU</a>. Bài này dành cho Android hoặc khi bạn đã có file.</p><p>File danh sách lớp tải từ hệ thống của trường, tên dạng <code>DiemDanh_….xls</code>. File này có sẵn mã sinh viên, họ tên, ngày sinh và các buổi học.</p><p>Có thêm file Word đề cương môn học (.doc, .docx) thì ứng dụng điền luôn cột điểm và nội dung từng buổi. Phần này không bắt buộc.</p>'],
      ['Tạo lớp', buoc('Bấm <b>Tạo lớp mới</b> ở cuối cột bên trái.', 'Kéo file <code>DiemDanh_….xls</code> vào khung, hoặc bấm vào khung để chọn file. Ứng dụng báo số sinh viên và số buổi học đọc được.', 'Nếu có đề cương, kéo file Word vào khung thứ hai.', 'Xem lại <b>Tên môn học</b>, <b>Mã môn</b>, <b>Số hiệu</b>, <b>Lớp</b>, <b>Học kỳ</b> và <b>Loại hình</b>. Ứng dụng điền sẵn theo mã lớp, bạn sửa được nếu chưa đúng.', 'Kiểm tra các cột điểm và trọng số, rồi bấm <b>Tạo lớp</b>.') + anh('lop-tao-lop', 'Hộp thoại Tạo lớp mới')],
      ['Đặt tên cột điểm cho đúng', '<p>Đặt tên cột giống tên trên hệ thống, ví dụ “Chuyên cần”. Đến lúc xuất điểm, ứng dụng dựa vào tên này để tự ghép file với cột.</p>' + luu('Lớp thứ hai trở đi, chọn <b>Chép từ lớp…</b> ở mục Cột điểm và quy định để khỏi nhập lại.')],
      ['Sắp xếp danh sách lớp', '<p>Kéo thả một lớp ở cột bên trái để đổi thứ tự trong cùng học kỳ. Cần thêm chỗ cho bảng thì bấm nút cạnh chữ <b>Lớp học</b>, hoặc nhấn Ctrl+B (trên Mac là ⌘B), để ẩn hay hiện cột này.</p>'],
      ['Chưa có file danh sách', '<p>Bạn vẫn tạo được lớp trống. Khi có file, vào tab <b>Sinh viên</b> và bấm <b>Cập nhật từ file…</b></p>'],
    ],
  },
  {
    ma: 'lay-tu-de-cuong', app: 'lop-hoc', nhom: 'Bắt đầu', ten: 'Điền cột điểm và sổ đầu bài từ đề cương môn học',
    tom: 'Ứng dụng đọc cơ cấu điểm và chia nội dung theo lịch dạy, từ MyDTU hoặc file Word.', anh: 'lop-de-cuong', tiep: ['dua-de-cuong-mydtu', 'so-dau-bai'],
    phan: [
      ['Lớp lấy từ MyDTU', '<p>Khi bạn <a href="lay-tu-mydtu.html">lấy lớp từ MyDTU</a>, ứng dụng đọc luôn đề cương trên trang của lớp. Lớp mới có sẵn cột điểm và nội dung các buổi. Lớp đã có thì chỉ điền các buổi còn trống, cột điểm giữ nguyên.</p>'],
      ['Dùng file Word', '<p>Lớp chưa có đề cương sẽ hiện dòng nhắc màu vàng kèm nút <b>Chọn đề cương…</b> Cần file đề cương dạng .doc hoặc .docx, có phần cơ cấu đánh giá và chương trình học.</p>'],
      ['Khi tạo lớp mới', '<p>Trong hộp <b>Tạo lớp mới</b>, kéo đề cương vào khung thứ hai. Cột điểm được thêm ngay bên dưới, nội dung các buổi được điền khi bạn bấm <b>Tạo lớp</b>.</p>'],
      ['Với lớp đã có', buoc('Mở tab <b>Sổ đầu bài</b> và bấm <b>Điền theo đề cương…</b>, hoặc vào <b>Quy định &amp; cài đặt</b> và bấm <b>Chọn đề cương…</b>', 'Chọn file đề cương.', 'Ở phần <b>Cột điểm</b>, bỏ dấu những cột không cần và sửa tên, trọng số nếu muốn.', 'Ở phần <b>Nội dung sổ đầu bài</b>, chọn <b>Cách ghi</b> rồi xem trước từng buổi.', 'Bấm <b>Điền vào lớp</b>. Chưa ưng thì bấm <b>Hoàn tác</b>.') + anh('lop-de-cuong', 'Xem trước cột điểm và nội dung trước khi điền')],
      ['Chỉ ghi chương hay ghi nội dung', '<ul><li><b>Chỉ ghi chương</b>: sổ ghi Chương 1, Chương 2… Đây là lựa chọn ban đầu, luôn vừa ô khi in.</li><li><b>Ghi nội dung của chương</b>: sổ ghi tên nội dung. Buổi nào dài quá ô thì chỉ ghi số chương.</li></ul><p>Sau khi điền, bạn đổi lại được ngay ở tab <b>Sổ đầu bài</b>. Buổi bạn tự viết không bị thay.</p>' + anh('lop-noi-dung-chuong', 'Chọn cách ghi và xem trước nội dung từng buổi')],
      ['Ứng dụng giữ lại những gì', '<ul><li>Điểm đã nhập còn nguyên. Cột lớp đã có chỉ đổi trọng số.</li><li>Buổi bạn đã tự viết nội dung không bị thay, trừ khi bạn chọn <b>Ghi đè</b>.</li><li>Điểm thi cuối kỳ do trường nhập nên không được chọn sẵn.</li></ul>' + luu('Lịch của lớp dài hay ngắn hơn đề cương thì nội dung được chia lại cho vừa số buổi. Hãy đọc lại trước khi in sổ.')],
      ['Đưa tiếp lên MyDTU', '<p>Trên Windows và macOS, giữ dấu ở <b>Đưa luôn đề cương này lên MyDTU</b> để dùng tiếp file vừa chọn. Chỉ muốn điền vào lớp thì bỏ dấu này. Xem <a href="dua-de-cuong-mydtu.html">cách đưa đề cương lên MyDTU</a>.</p>'],
      ['Lớp sau cùng môn', '<p>Lớp tạo sau có cùng môn và loại hình tự lấy lại đề cương này, bạn không phải chọn file nữa. Nếu đang có nhiều lớp cùng môn, bạn điền được cho các lớp đó trong một lần.</p>'],
    ],
  },
  {
    ma: 'diem-danh', app: 'lop-hoc', nhom: 'Trong giờ dạy', ten: 'Điểm danh một buổi và cộng điểm phát biểu',
    tom: 'Chỉ bấm vào người vắng, muộn hoặc có phép. Những người còn lại tính là có mặt.', anh: 'lop-diem-danh', tiep: ['quy-dinh-chuyen-can', 'dung-tren-android', 'so-dau-bai'],
    phan: [
      ['Điểm danh', buoc('Mở lớp, chọn tab <b>Điểm danh</b>, rồi chọn buổi học ở danh sách bên trái.', 'Bấm <b>Muộn</b>, <b>Vắng</b> hoặc <b>Có phép</b> cho từng người cần ghi.', 'Bấm <b>Xác nhận đã điểm danh</b>, kể cả khi cả lớp có mặt.') + anh('lop-diem-danh', 'Dòng tóm tắt phía trên cho biết số người có mặt, muộn, vắng và có phép')
        + luu('Buổi chưa xác nhận vẫn được tính như cả lớp có mặt. Khi xuất điểm chuyên cần, ứng dụng nhắc còn bao nhiêu buổi như vậy.')],
      ['Tìm người nhanh', '<p>Gõ tên không dấu cũng tìm được. Bạn có thể lọc theo nhóm, xếp theo nhóm, hoặc bật <b>Chỉ người vắng, muộn</b> để soát lại.</p>'],
      ['Cộng điểm phát biểu', '<p>Đặt số điểm ở ô <b>Mỗi lần bấm + cộng</b> và ghi lý do bên cạnh. Sau đó bấm <b>+</b> ở dòng của sinh viên. Khi đang lọc một nhóm, dùng <b>Cộng cả nhóm</b>. Người vắng và có phép không được cộng.</p>'],
      ['Xem cả kỳ và gửi sinh viên', '<p>Mục <b>Bảng tổng hợp</b> hiện mọi buổi trên một bảng: V là vắng, M là muộn, P là có phép. Bấm <b>Xuất Excel…</b> để lấy bảng này gửi lớp.</p>' + anh('lop-tong-hop', 'Bảng tổng hợp chuyên cần cả kỳ')],
      ['Thêm hoặc sửa buổi', '<p>Buổi dạy bù thêm bằng <b>Thêm buổi học…</b> ở cuối danh sách. Buổi đổi ngày, giờ thì mở buổi đó và bấm <b>Sửa buổi</b>. Bấm nhầm thì có nút <b>Hoàn tác</b> ở góc trên bên phải.</p>'],
    ],
  },
  {
    ma: 'quy-dinh-chuyen-can', app: 'lop-hoc', nhom: 'Điểm', ten: 'Đặt quy định chuyên cần và điểm cộng',
    tom: 'Mức trừ, số lần nghỉ được miễn, muộn quy đổi và thứ tự cột nhận điểm cộng.', anh: 'lop-quy-dinh', tiep: ['bang-diem', 'xuat-diem'],
    phan: [
      ['Các mức có thể đặt', '<p>Vào tab <b>Quy định &amp; cài đặt</b>, phần <b>Chuyên cần</b>. Mỗi lớp có quy định riêng. Lớp mới mặc định không miễn lần nghỉ nào.</p>' + bang(['Mục', 'Ý nghĩa'], ['Điểm ban đầu', 'Điểm khi không vắng buổi nào'], ['Trừ mỗi buổi vắng', 'Số điểm trừ cho một buổi vắng'], ['Trừ mỗi buổi có phép', 'Đặt 0 nếu có phép không bị trừ'], ['Số lần nghỉ được miễn', 'Những lần nghỉ đầu tiên không bị trừ'], ['Số lần muộn bằng 1 vắng', 'Đặt 0 nếu đi muộn không bị trừ'], ['Lần muộn còn lẻ', 'Bỏ qua, hoặc trừ theo tỷ lệ'], ['Cảnh báo từ số buổi vắng', 'Đánh dấu sinh viên vắng nhiều']) + anh('lop-quy-dinh', 'Phần cột điểm và chuyên cần')],
      ['Ví dụ cách tính', '<p>Điểm ban đầu 10, trừ 1 mỗi buổi vắng, miễn 1 lần nghỉ, 2 lần muộn bằng 1 vắng. Một sinh viên vắng 2 buổi và muộn 2 lần:</p>' + bang(['Bước', 'Kết quả'], ['Vắng 2 buổi, miễn 1', 'Tính 1 buổi vắng'], ['Muộn 2 lần', 'Thêm 1 buổi vắng'], ['10 trừ 2', '<b>8 điểm</b>'])],
      ['Điểm cộng đi vào đâu', '<p>Ở phần <b>Điểm cộng</b>, chọn các cột nhận điểm cộng theo thứ tự và mức quy đổi. Điểm được cộng vào cột đầu tiên đến khi đạt tối đa, phần dư chuyển sang cột tiếp theo. Cột đã xuất không nhận thêm.</p>' + luu('Lớp mới chưa chọn sẵn cột nào. Khi đó điểm cộng vẫn được ghi lại nhưng chưa tính vào điểm.')],
      ['Dùng lại cho lớp khác', '<p>Bấm <b>Lấy từ lớp khác…</b> để chép cột điểm, quy định chuyên cần và điểm cộng từ một lớp đã đặt sẵn. Cột đã có điểm được giữ nguyên cách tính.</p>'],
    ],
  },
  {
    ma: 'bang-diem', app: 'lop-hoc', nhom: 'Điểm', ten: 'Nhập điểm nhanh và hiểu cách điểm được tính',
    tom: 'Gõ, dán từ Excel, gộp nhiều bài thành một cột và xem chi tiết từng sinh viên.', anh: 'lop-bang-diem', tiep: ['chia-nhom', 'xuat-diem'],
    phan: [
      ['Ba kiểu cột điểm', bang(['Kiểu', 'Dùng khi'], ['Nhập điểm trực tiếp', 'Có một điểm cho mỗi người, như giữa kỳ'], ['Tính từ chuyên cần', 'Lấy từ dữ liệu điểm danh, không nhập tay'], ['Trung bình nhiều bài', 'Nhiều bài tập nhỏ, mỗi bài một hệ số']) + '<p>Với cột trung bình, bạn chọn bài chưa có điểm được tính là 0 hay bỏ qua.</p>'],
      ['Nhập điểm', buoc('Mở tab <b>Bảng điểm</b>, bấm vào ô đầu tiên.', 'Gõ điểm rồi nhấn <b>Enter</b> để xuống dòng. Dùng dấu phẩy hay dấu chấm đều được.', 'Có sẵn điểm trong Excel thì chép cả cột và dán vào ô đầu tiên.') + anh('lop-bang-diem', 'Cột điểm chính in đậm, cột phụ in nhạt') + luu('Khi dán từ Excel, hãy kiểm tra thứ tự sinh viên hai bên giống nhau.')],
      ['Đọc một ô điểm', '<p>Ô ghi <b>9 +0,5 = 9,5</b> nghĩa là điểm nhập 9, được cộng 0,5 từ điểm phát biểu. Bấm vào tên sinh viên để xem đủ các bước tính.</p>'],
      ['Lưu bảng điểm tổng', '<p>Bấm <b>Lưu bảng điểm tổng…</b> để có file Excel gồm mọi cột. Đây là bản để lưu hoặc xem lại. Đưa điểm lên hệ thống thì làm ở tab <b>Xuất điểm</b>.</p>'],
    ],
  },
  {
    ma: 'chia-nhom', app: 'lop-hoc', nhom: 'Điểm', ten: 'Chia nhóm và chấm điểm theo nhóm',
    tom: 'Chấm một lần cho cả nhóm, vẫn phân biệt được mức đóng góp của từng người.', anh: 'lop-nhom', tiep: ['gui-email', 'bang-diem'],
    phan: [
      ['Ba cách chia nhóm', '<p>Mở tab <b>Nhóm</b>.</p><ul><li><b>Chia ngẫu nhiên…</b> theo số nhóm hoặc số người mỗi nhóm. Có thể chỉ chia những người chưa có nhóm.</li><li><b>Dán từ Excel…</b> với năm cột theo thứ tự dưới đây. Chỉ hai cột đầu là bắt buộc.</li><li><b>Chọn tay:</b> đánh dấu sinh viên rồi bấm <b>Chuyển vào đây</b> ở nhóm muốn thêm.</li></ul>' + anh('lop-nhom', 'Ngôi sao đánh dấu nhóm trưởng')],
      ['Năm cột khi dán từ Excel', bang(['Cột', 'Ghi gì'], ['1. Sinh viên', 'Mã sinh viên hoặc họ tên'], ['2. Nhóm', 'Tên hoặc số nhóm'], ['3. Email', 'Email của sinh viên, dùng để <a href="gui-email.html">gửi thư</a>'], ['4. Đề tài', 'Đề tài của nhóm'], ['5. Nhóm trưởng', 'Điền X cho nhóm trưởng']) + '<p>Ứng dụng báo số người, số nhóm và những dòng bị bỏ qua trước khi bạn bấm <b>Xếp nhóm</b>.</p>'],
      ['Chấm điểm cả nhóm', buoc('Ở tab <b>Nhóm</b>, bấm <b>Chấm điểm nhóm</b>. Bảng điểm mở ở chế độ <b>Theo nhóm</b>.', 'Đánh dấu cột nào chấm theo nhóm, ví dụ “Đồ án nhóm”.', 'Nhập một điểm cho mỗi nhóm.') + anh('lop-diem-nhom', 'Bảng điểm ở chế độ Theo nhóm')],
      ['Điều chỉnh cho từng người', '<p>Chuyển về <b>Theo sinh viên</b>, sửa cột <b>% điểm nhóm</b>. Điểm cá nhân bằng phần trăm này nhân điểm nhóm, từ 0 đến 200% và không vượt điểm tối đa của cột.</p>' + bang(['Điểm nhóm', '% điểm nhóm', 'Điểm cá nhân'], ['8', '100', '8'], ['8', '75', '6'], ['8', '110', '8,8']) + '<p>Bạn cũng có thể nhập thẳng điểm riêng cho một người. Xoá ô đó thì người này lại theo điểm nhóm.</p>'],
      ['Dùng nhóm khi điểm danh', '<p>Tab <b>Điểm danh</b> lọc được theo nhóm và cộng điểm cho cả nhóm sau khi thuyết trình.</p>'],
    ],
  },
  {
    ma: 'gui-email', app: 'lop-hoc', nhom: 'Liên lạc', ten: 'Gửi email cho sinh viên từ Gmail của bạn',
    tom: 'Nhắc nộp bài, cảnh báo vắng, báo kết quả cuối môn. Mỗi người nhận một thư riêng.', anh: 'lop-email', tiep: ['chia-nhom', 'diem-danh'],
    phan: [
      ['Nhập email của sinh viên', '<p>Mở tab <b>Email</b>. Gõ thẳng vào từng ô, hoặc dán cả danh sách:</p>' + buoc('Bấm <b>Dán email từ Excel…</b>', 'Chép các cột có email và mã sinh viên (hoặc họ tên) từ Excel hay Google Trang tính, thứ tự cột tuỳ ý.', 'Dán vào ô, xem số người nhận ra, rồi bấm <b>Lưu</b>.') + '<p>Ứng dụng đánh dấu người chưa có email, email sai dạng, có thể gõ nhầm hoặc trùng nhau.</p>'],
      ['Chọn người nhận', '<ul><li><b>Cả lớp</b> hoặc từng nhóm. Chọn <b>Chỉ nhóm trưởng</b> nếu chỉ cần nhắc đại diện.</li><li><b>Vắng buổi gần nhất</b>: người nghỉ buổi vừa điểm danh, kể cả có phép.</li><li><b>Sắp quá số buổi vắng</b>: theo mức cảnh báo trong <b>Quy định &amp; cài đặt</b>.</li><li>Hoặc đánh dấu từng người trong danh sách.</li><li>Đang ở tab <b>Nhóm</b> thì bấm <b>Gửi email cho nhóm</b> dưới nhóm đó. Tab <b>Email</b> mở ra với nhóm được chọn sẵn.</li></ul>' + anh('lop-email', 'Chọn nhanh hai nhóm, danh sách đánh dấu theo')],
      ['Soạn thư', buoc('Bấm <b>Soạn thư cho … người…</b>', 'Chọn <b>Mẫu thư</b> hoặc tự viết. Có mẫu thông báo chung, nhắc nộp bài, nhắc nhóm trưởng, tổng kết cuối môn và cảnh báo vắng.', 'Thay hết các chỗ ghi <b>[điền …]</b>, ví dụ hạn nộp bài.', 'Đặt con trỏ vào chỗ cần, rồi bấm nút ở hàng <b>Chèn</b> để tự điền tên, lớp, nhóm, ngày vắng hoặc điểm của từng người.', 'Cần gửi kèm tài liệu thì bấm <b>Đính kèm file…</b>, tổng cộng tối đa 15 MB.') + anh('lop-soan-thu', 'Mẫu Tổng kết cuối môn') + '<p>Thư hay dùng thì bấm <b>Lưu thành mẫu</b>. Mẫu này chỉ nằm trên máy bạn.</p>'],
      ['Xem trước và gửi', buoc('Bấm <b>Xem trước</b> và chuyển qua vài thư để kiểm tra. Khung vàng ghi người còn thiếu dữ liệu.', 'Bấm <b>Gửi thử cho tôi</b> để nhận một thư mẫu trong hộp thư của bạn.', 'Bấm <b>Gửi</b> và giữ ứng dụng mở cho đến khi xong.') + anh('lop-xem-thu', 'Mỗi người chỉ thấy kết quả của mình') + luu('Thư đã gửi thì không thu hồi được. Hãy đọc kỹ thư có điểm trước khi gửi.')],
      ['Cho phép gửi thư lần đầu', '<p>Ứng dụng cần đăng nhập Google và được phép gửi thư từ Gmail của bạn. Bạn chỉ làm một lần. Quyền này chỉ cho gửi, ứng dụng không đọc được hộp thư.</p><p>Google có thể hiện trang cảnh báo vì ứng dụng chưa được Google xác minh. Chỉ đi tiếp khi bạn vừa bấm cho phép từ trong ứng dụng cài từ trang này: bấm <b>Nâng cao</b> (Advanced), rồi chọn đi tới ứng dụng.</p>' + luu('Khi chưa được xác minh, Google giới hạn số tài khoản được cấp quyền. Không cấp quyền được thì các tính năng khác vẫn dùng bình thường.')],
      ['Xem lại thư và gửi tiếp', '<ul><li>Bấm <b>Thư đã gửi</b> để xem nội dung từng người đã nhận.</li><li>Gửi dở vì mất mạng thì bấm <b>Gửi tiếp</b>. Người đã nhận không bị gửi lại.</li><li>Thư ghi <b>Chưa rõ</b> thì xem mục Đã gửi trong Gmail trước khi gửi lại.</li><li>Địa chỉ không tồn tại được Gmail báo về hộp thư của bạn, ứng dụng không biết được.</li></ul><p>Người dạy chung lớp cũng xem được danh sách thư đã gửi.</p>'],
    ],
  },
  {
    ma: 'dua-de-cuong-mydtu', app: 'lop-hoc', nhom: 'Hồ sơ', ten: 'Đưa đề cương môn học lên MyDTU từ file Word',
    tom: 'Nhập tỷ lệ điểm, nội dung, CLO, CONT và bài giảng cho các lớp cùng môn.', anh: 'lop-dua-de-cuong', tiep: ['lay-tu-de-cuong', 'lay-tu-mydtu'],
    phan: [
      ['Cần chuẩn bị', '<ul><li>Bản Windows hoặc macOS, máy có Internet.</li><li>File Word đề cương của đúng môn và đúng học kỳ. Nội dung được đưa lên nguyên văn.</li><li>MyDTU còn hạn nhập đề cương và đề cương của lớp chưa được duyệt.</li></ul>'],
      ['Mở phần đưa đề cương', '<ul><li><b>Làm cùng lúc với lớp:</b> bấm <b>Chọn đề cương…</b>, giữ dấu ở <b>Đưa luôn đề cương này lên MyDTU</b>, rồi bấm <b>Điền vào lớp, rồi đưa lên MyDTU</b>.</li><li><b>Chỉ đưa lên MyDTU:</b> vào <b>Quy định &amp; cài đặt</b> và bấm <b>Đưa lên MyDTU…</b> Lớp trên máy không đổi.</li></ul>'],
      ['Kiểm tra trước khi lưu', buoc('Đăng nhập trong cửa sổ MyDTU vừa mở.', 'Đánh dấu các lớp cùng môn cần nhập.', 'Xem <b>Tỷ lệ điểm</b>, <b>Chuẩn đầu ra (CLO)</b> và <b>Nội dung, đề mục (CONT)</b>. Chỗ nào đọc chưa đúng thì sửa ngay.', 'Bấm <b>Kiểm tra</b>. Ứng dụng xem lớp đang có gì trên MyDTU và ghi những phần sẽ lưu, chưa lưu gì.') + anh('lop-dua-de-cuong', 'Dưới tên lớp ghi rõ những phần sẽ lưu') + '<p>Khung đỏ báo tỷ lệ điểm chưa đúng quy định của MyDTU. Phải sửa xong mới lưu được.</p>'],
      ['Lưu lên MyDTU', buoc('Đọc lại dòng <b>Sẽ lưu</b> dưới tên từng lớp.', 'Bấm <b>Lưu lên MyDTU</b>.', 'Chờ dòng <b>Đã lưu, đã đối chiếu</b> ở mỗi lớp.') + luu('Khác với đưa điểm, ở đây ứng dụng tự lưu sau khi bạn bấm. Hãy kiểm tra kỹ trước khi bấm.')],
      ['Ứng dụng không đụng tới những gì', '<ul><li>Đề cương đã được duyệt hoặc đã hết hạn nhập.</li><li>CLO, CONT và bài giảng đã có trên MyDTU. Ứng dụng chỉ thêm phần còn thiếu, không xoá dòng nào.</li><li>Bài giảng của các buổi đã qua, vì MyDTU đã khoá.</li></ul><p>Tỷ lệ điểm và nội dung đề cương cũ được thay bằng bản mới. Bản cũ được giữ lại trên máy, hộp thoại ghi rõ nơi lưu.</p>'],
      ['Khi lưu chưa xong', '<p>Bấm <b>Kiểm tra</b> để xem phần còn lại rồi lưu tiếp, phần đã lưu không bị nhập hai lần. Ngày nào MyDTU không cho chọn thì ứng dụng ghi rõ để bạn tự nhập.</p>'],
    ],
  },
  {
    ma: 'dua-diem-mydtu', app: 'lop-hoc', nhom: 'Điểm', ten: 'Đưa điểm lên MyDTU cho một hoặc nhiều lớp',
    tom: 'Ứng dụng kiểm tra và gắn sẵn điểm, bạn tự bấm lưu trên MyDTU.', anh: 'lop-dua-diem', tiep: ['bang-diem', 'xuat-diem'],
    phan: [
      ['Trước khi đưa điểm', '<ul><li>Dùng bản Windows hoặc macOS, máy có Internet.</li><li>Đặt tên cột điểm giống trên MyDTU, ví dụ “Chuyên cần”, để ứng dụng ghép đúng cột.</li><li>Điểm danh hết các buổi trước khi đưa cột chuyên cần. Buổi chưa điểm danh được tính như cả lớp có mặt.</li></ul>'],
      ['Kiểm tra các cột điểm', buoc('Mở lớp, vào tab <b>Xuất điểm</b> và bấm <b>Đưa điểm lên MyDTU…</b>', 'Đăng nhập trong cửa sổ MyDTU nếu được hỏi.', 'Đánh dấu các cột cần đưa. Làm cho cả học kỳ thì bấm <b>Chọn tất cả lớp</b>.', 'Bấm <b>Kiểm tra</b>. Ứng dụng đối chiếu lớp, cột và hạn nhập điểm, chưa ghi gì lên MyDTU.', 'Đọc cảnh báo dưới từng cột. Cột có chữ đỏ chưa đưa lên được.') + anh('lop-dua-diem', 'Còn buổi chưa điểm danh nên cột Chuyên cần không được chọn sẵn')],
      ['Lưu điểm trên MyDTU', buoc('Bấm <b>Đưa lên</b>. Cửa sổ MyDTU mở trang nhập điểm của cột đầu tiên, file điểm đã gắn sẵn.', 'Xem lại lớp và cột trên trang, tự bấm <b>Upload Điểm</b> và nhập mật khẩu.', 'Chờ ứng dụng đọc lại điểm đã lưu. Khớp thì ứng dụng ghi <b>Đã lưu, đã đối chiếu</b> và chuyển sang cột kế tiếp.') + anh('lop-dua-diem-cho', 'Ứng dụng chờ bạn bấm Upload Điểm cho từng cột') + '<p>Chưa muốn lưu cột nào thì bấm <b>Bỏ qua cột này</b>. Bấm <b>Dừng</b> để kết thúc, các cột đã lưu vẫn giữ trên MyDTU.</p>' + luu('Điểm chỉ được lưu chính thức khi bạn bấm Upload Điểm và nhập mật khẩu. Ứng dụng không bấm thay và không đọc mật khẩu.')],
      ['Các thông báo thường gặp', bang(['Thông báo', 'Cách xử lý'], ['Không tìm thấy cột này trên MyDTU', 'Sửa tên cột trong ứng dụng cho giống MyDTU, rồi kiểm tra lại'], ['Đã hết hạn nhập điểm', 'MyDTU đã khoá cột này, liên hệ đơn vị phụ trách của trường'], ['Có điểm vượt mức tối đa', 'Sửa điểm trong bảng điểm'], ['Chưa khớp', 'Mở lại trang nhập điểm trên MyDTU để xem điểm đã lưu trước khi làm tiếp'])],
      ['Sửa điểm đã đưa lên', '<p>Cột đã đưa lên được khoá trong bảng điểm để hai bên luôn khớp. Cần sửa thì bấm <b>Đã xuất, mở khoá</b> ở đầu cột, sửa rồi đưa lên lại khi MyDTU còn cho nhập.</p>'],
    ],
  },
  {
    ma: 'xuat-diem', app: 'lop-hoc', nhom: 'Điểm', ten: 'Xuất điểm ra file để tự tải lên hệ thống',
    tom: 'Điền điểm vào đúng file của hệ thống, dùng được cả trên Android.', anh: 'lop-xuat-diem', tiep: ['dua-diem-mydtu', 'bang-diem'],
    phan: [
      ['Khi nào dùng cách này', '<p>Trên Windows và macOS, bạn có thể <a href="dua-diem-mydtu.html">đưa điểm thẳng lên MyDTU</a>. Xuất ra file phù hợp khi bạn dùng Android hoặc muốn tự tải file lên.</p>'],
      ['Xuất điểm', buoc('Tải file nhập điểm từ hệ thống, tên dạng <code>CLASS_….xls</code>. Mỗi cột điểm một file.', 'Mở tab <b>Xuất điểm</b> và kéo các file vào. Chọn được nhiều file cùng lúc.', 'Kiểm tra <b>Cột điểm</b> đã ghép đúng. Nếu ứng dụng chưa nhận ra, bạn chọn trong danh sách.', 'Bấm <b>Xem trước điểm</b>, đọc các cảnh báo, rồi bấm <b>Xuất file .xlsx…</b>', 'Tải file .xlsx vừa lưu lên hệ thống.') + anh('lop-xuat-diem', 'Ứng dụng nhắc còn buổi chưa điểm danh')],
      ['Các cảnh báo thường gặp', bang(['Cảnh báo', 'Cách xử lý'], ['Không có trong lớp', 'Cập nhật danh sách sinh viên từ file mới'], ['Đã huỷ lớp', 'Kiểm tra lại với danh sách của trường'], ['Chưa có điểm', 'Bổ sung điểm trong bảng điểm'], ['Vượt mức tối đa', 'Sửa điểm, file này chưa xuất được'])],
      ['Vì sao cột bị khoá sau khi xuất', '<p>Cột đã xuất được chốt điểm để số trong ứng dụng luôn khớp với số đã nộp. Cần sửa thì bấm <b>Đã xuất, mở khoá</b> ở đầu cột, sửa rồi xuất lại.</p>' + luu('Chỉ chọn <b>Ghi điểm dạng chữ</b> khi hệ thống không nhận file điểm dạng số.')],
    ],
  },
  {
    ma: 'so-dau-bai', app: 'lop-hoc', nhom: 'Hồ sơ', ten: 'Làm sổ đầu bài từ dữ liệu điểm danh',
    tom: 'Ngày, giờ và sĩ số có sẵn. Lớp lấy từ MyDTU có thêm phòng, địa điểm và nội dung.', anh: 'lop-so-dau-bai', tiep: ['lay-tu-de-cuong', 'phieu-ke-khoi-luong'],
    phan: [
      ['Tạo sổ', buoc('Mở tab <b>Sổ đầu bài</b>, kiểm tra họ tên giảng viên, tên môn, mã môn và lớp.', 'Kiểm tra <b>Phòng</b>, <b>Địa điểm</b> và <b>Nội dung bài giảng</b> của từng buổi, nhập thêm chỗ còn trống.', 'Xem cột <b>Thứ tự giờ</b>. Ứng dụng suy từ giờ học, bấm vào số để sửa.', 'Bấm <b>Tạo sổ đầu bài…</b> và chọn nơi lưu.') + anh('lop-so-dau-bai', 'Cột Có mặt lấy từ dữ liệu điểm danh')],
      ['Làm nhanh hơn', '<ul><li><a href="lay-tu-mydtu.html">Lấy lớp từ MyDTU</a> để có sẵn phòng và địa điểm.</li><li>Có đề cương môn học thì bấm <b>Điền theo đề cương…</b> để điền nội dung cho mọi buổi.</li><li>Nhập phòng và nội dung ngay lúc điểm danh, cuối kỳ khỏi nhớ lại.</li><li>Nhập địa điểm cho một buổi rồi bấm <b>Điền địa điểm cho buổi cùng thứ</b>.</li><li>Đánh dấu <b>Chỉ các buổi đã điểm danh</b> nếu nộp giữa kỳ.</li></ul>' + luu('Buổi chưa nhập nội dung sẽ giữ dòng chấm để bạn viết tay. Nội dung quá dài được nhắc để không tràn ô.')],
      ['Khi trường đổi mẫu', '<p>Cuối trang có chỗ tải mẫu .xlsx mới. Ứng dụng chỉ điền vào các ô trống và không sửa phần khác. Bấm <b>Dùng lại mẫu có sẵn</b> để quay về mẫu ban đầu.</p>'],
    ],
  },
  {
    ma: 'phieu-ke-khoi-luong', app: 'lop-hoc', nhom: 'Hồ sơ', ten: 'Kê khối lượng cuối kỳ theo mẫu KL 05 và KL 06',
    tom: 'Các lớp trong kỳ tự vào phiếu, mỗi lớp một dòng, mỗi phiếu một trang A4.', anh: 'lop-phieu-ke', tiep: ['so-dau-bai', 'cap-nhat-danh-sach'],
    phan: [
      ['Lập phiếu', buoc('Ở cột bên trái, bấm <b>Phiếu kê khối lượng</b> dưới tên học kỳ.', 'Điền thông tin giảng viên. Lần sau thông tin này có sẵn. Đã có phiếu cũ thì bấm <b>Lấy từ phiếu cũ…</b>', 'Kiểm tra <b>Loại hình</b>, số tín chỉ, sĩ số và giờ của từng lớp. Bỏ dấu ở cột <b>Kê</b> nếu không kê lớp đó.', 'Nhập ngày thi và số lượng bài ở phần chấm bài.', 'Xem hết các nhắc nhở, rồi bấm <b>Xuất phiếu kê…</b>') + anh('lop-phieu-ke', 'Khung vàng liệt kê những chỗ còn thiếu')],
      ['Giờ quy định và giờ thực tế', '<p>Giờ quy định tính 15 giờ cho mỗi tín chỉ. Số tín chỉ được điền sẵn theo mã môn và loại hình, bạn sửa được. Môn chưa có trong danh mục thì ứng dụng lấy mức 15, 30 hoặc 45 gần nhất với lịch. Riêng Tranh tài giải pháp 396 và 496 tính 45 giờ. Giờ thực tế ban đầu bằng giờ quy định. Lớp nào khác thì sửa ngay trong bảng.</p>'],
      ['In phiếu', '<p>Mỗi phiếu nằm gọn một trang A4, số dòng trống tự cân đối.</p>' + luu('Trước khi in, mở file bằng Excel và xem trước trang in để chắc mỗi phiếu đúng một trang.')],
    ],
  },
  {
    ma: 'dung-chung-google-drive', app: 'lop-hoc', nhom: 'Nhiều máy, nhiều người', ten: 'Dùng nhiều máy và dạy chung qua Google Drive',
    tom: 'Điểm danh trên điện thoại, làm điểm trên máy tính, mời người dạy cùng.', anh: 'and-lop', tiep: ['dung-tren-android', 'cap-nhat-danh-sach'],
    phan: [
      ['Có bắt buộc đăng nhập không', '<p>Không. Không đăng nhập thì dữ liệu chỉ nằm trên máy và mọi tính năng khác vẫn dùng được. Đăng nhập khi bạn cần dùng nhiều máy hoặc dạy chung.</p>'],
      ['Bật đồng bộ', buoc('Bấm mục Google Drive ở góc trái dưới, rồi <b>Đăng nhập bằng Google</b>.', 'Đồng ý trong trang Google vừa mở. Các lớp được lưu vào Drive của chính bạn.', 'Cài ứng dụng trên máy thứ hai và đăng nhập cùng tài khoản.') + '<p>Mất mạng vẫn điểm danh được. Có mạng lại, ứng dụng tự đồng bộ.</p>'],
      ['Mời người dạy cùng', buoc('Mở lớp, vào <b>Quy định &amp; cài đặt</b>, phần <b>Dạy chung</b>.', 'Nhập địa chỉ Gmail của người đó và bấm <b>Gửi lời mời</b>.', 'Người được mời đăng nhập, mở mục Google Drive và bấm <b>Chọn lớp trên Google Drive…</b> Mỗi lớp chỉ cần làm một lần.') + '<p>Hai người sửa cùng lúc vẫn gộp được. Nếu cùng sửa một ô thành hai giá trị khác nhau, ứng dụng hiện cả hai để bạn chọn. Mỗi người xuất sổ đầu bài mang tên mình.</p>'],
      ['Ứng dụng thấy gì trong Drive', '<p>Chỉ các file do ứng dụng tạo hoặc do bạn chọn mở. Phần còn lại trong Drive không đọc được.</p>'],
    ],
  },
  {
    ma: 'dung-tren-android', app: 'lop-hoc', nhom: 'Nhiều máy, nhiều người', ten: 'Điểm danh bằng điện thoại Android',
    tom: 'Bố cục riêng cho màn hình nhỏ, dữ liệu khớp với máy tính.', anh: 'and-diem-danh', tiep: ['dung-chung-google-drive', 'diem-danh'],
    phan: [
      ['Khác gì bản máy tính', '<p>Điện thoại hiện danh sách lớp trước. Chạm vào lớp để mở, chạm <b>‹ Lớp</b> hoặc phím Back để quay lại. Khi điểm danh, mỗi sinh viên là một khối với các nút lớn.</p>' + dt(['and-lop', 'Danh sách lớp'], ['and-diem-danh', 'Điểm danh'], ['and-bang-diem', 'Bảng điểm']) + luu('Lấy lớp từ MyDTU, đưa điểm và đưa đề cương lên MyDTU chỉ có trên Windows và macOS. Gửi email cho sinh viên thì làm được trên điện thoại.')],
      ['Lấy lớp từ máy tính sang', '<ul><li><b>Qua Google Drive:</b> đăng nhập cùng tài khoản trên hai máy. Cách này giữ hai bên luôn khớp nhau.</li><li><b>Qua file sao lưu:</b> lưu file <code>.qll</code> trên máy tính, chép sang điện thoại, rồi bấm <b>Mở bản sao lưu…</b> Hai máy sau đó là hai bản riêng.</li></ul>'],
      ['Mẹo khi dùng trên lớp', '<ul><li>Vuốt ngang hàng tab để tới Xuất điểm, Sổ đầu bài và Quy định.</li><li>Bấm <b>Tuỳ chọn</b> để hiện bộ lọc, điểm cộng, phòng và nội dung bài giảng.</li><li>Nhập điểm nhiều cột thì nên làm trên máy tính hoặc máy tính bảng.</li></ul>'],
    ],
  },
  {
    ma: 'cap-nhat-danh-sach', app: 'lop-hoc', nhom: 'Giữ dữ liệu', ten: 'Cập nhật danh sách, sao lưu và sang học kỳ mới',
    tom: 'Xử lý sinh viên vào muộn, huỷ lớp, và cất dữ liệu cũ đúng cách.', anh: 'lop-sinh-vien', tiep: ['tao-lop-dau-tien', 'dung-chung-google-drive'],
    phan: [
      ['Có người vào lớp hoặc huỷ lớp', '<p>Trên máy tính, cách nhanh nhất là bấm <b>Lấy từ MyDTU…</b> và <a href="lay-tu-mydtu.html">lấy lại các lớp</a>. Nếu dùng file thì làm như sau:</p>' + buoc('Tải lại file danh sách mới nhất từ hệ thống.', 'Mở tab <b>Sinh viên</b>, bấm <b>Cập nhật từ file…</b>', 'Xem phần so sánh: ai mới, ai không còn, ai đổi thông tin, lịch học có buổi nào mới.', 'Xác nhận. Điểm danh và điểm đã nhập được giữ nguyên.') + anh('lop-sinh-vien', 'Tab Sinh viên') + '<p>Người vào muộn không bị tính chuyên cần cho các buổi trước ngày vào lớp. Người huỷ lớp vẫn khôi phục được.</p>'],
      ['Sao lưu', '<p>Ứng dụng tự giữ một bản cho mỗi ngày có thay đổi, tối đa 30 ngày, ngay trên máy. Để phòng hỏng máy, vào <b>Quy định &amp; cài đặt</b>, bấm <b>Lưu bản sao (.qll)…</b> và cất ở nơi khác.</p>' + anh('lop-sao-luu', 'Phần Sao lưu trong Quy định & cài đặt')],
      ['Hết học kỳ', '<p>Bấm <b>Lưu trữ</b> cạnh tên học kỳ ở cột bên trái. Các lớp chuyển xuống <b>Học kỳ đã lưu trữ</b>, dữ liệu vẫn mở xem được và khôi phục được bất cứ lúc nào.</p>'],
    ],
  },
  {
    ma: 'ngan-hang-cau-hoi', app: 'de-thi', nhom: 'Bắt đầu', ten: 'Lập môn học và ngân hàng câu hỏi đầu tiên',
    tom: 'Mỗi môn một ngân hàng riêng, với trắc nghiệm, câu hỏi ngắn và tự luận.', anh: 'de-cau-hoi', tiep: ['dang-cau-hoi', 'nhap-tu-excel-word'],
    phan: [
      ['Thêm môn học', '<p>Bấm <b>Thêm môn</b> trên thanh đầu trang và nhập mã, tên môn. Ô chọn bên cạnh dùng để chuyển giữa các môn. Câu hỏi của môn nào chỉ hiện ở môn đó.</p>'],
      ['Thêm câu hỏi', buoc('Tạo ít nhất một dạng cho loại câu bạn cần, ở tab <b>Dạng câu hỏi</b>.', 'Sang tab <b>Câu hỏi</b>, bấm <b>Thêm câu hỏi</b>.', 'Chọn loại câu và dạng, nhập nội dung cùng đáp án rồi lưu.') + anh('de-cau-hoi', 'Đáp án đúng tô xanh, cột phải ghi số lần đã ra đề')],
      ['Ba loại câu', bang(['Loại', 'Đặc điểm'], ['Trắc nghiệm', 'Bốn phương án A, B, C, D'], ['Câu hỏi ngắn', 'Sinh viên trả lời trong khung vài dòng'], ['Tự luận', 'Có thể chia dạng hoặc để trống'])],
      ['Tìm và soát lại', '<p>Lọc theo loại câu hoặc gõ vào ô tìm kiếm. Cột <b>Đã ra đề</b> cho biết câu nào đã dùng nhiều.</p>'],
    ],
  },
  {
    ma: 'nhap-tu-excel-word', app: 'de-thi', nhom: 'Bắt đầu', ten: 'Nhập hàng loạt câu hỏi từ Excel hoặc Word',
    tom: 'Đưa bộ câu hỏi có sẵn vào ứng dụng, không gõ lại từng câu.', anh: 'de-nhap-file', tiep: ['ngan-hang-cau-hoi', 'dang-cau-hoi'],
    phan: [
      ['Dùng file Excel mẫu', buoc('Ở tab <b>Câu hỏi</b>, bấm <b>Tải file Excel mẫu</b>.', 'Điền câu hỏi vào đúng cột. Cột mã dạng của câu tự luận để trống được.', 'Bấm <b>Nhập từ file</b> và chọn file vừa điền.', 'Xem lại danh sách ứng dụng đọc được rồi xác nhận nhập.')],
      ['Nhập từ Word', '<p>Bấm <b>Nhập từ file</b> và chọn file Word có câu hỏi. Sau khi đọc, bạn gán dạng cho các câu chưa có dạng rồi mới lưu.</p>' + anh('de-nhap-file', 'Xem lại từng câu và gán dạng trước khi nhập') + luu('Thử trước với một file vài câu. Khi ứng dụng đọc đúng cách trình bày của bạn, hãy nhập cả file.')],
      ['Chọn cách nào', bang(['Nên dùng', 'Khi'], ['Excel', 'Nhiều câu trắc nghiệm, cần gán dạng ngay'], ['Word', 'Đã có sẵn đề cũ, có hình hoặc công thức'], ['Nhập trực tiếp', 'Thêm vài câu lẻ'])],
    ],
  },
  {
    ma: 'dang-cau-hoi', app: 'de-thi', nhom: 'Soạn đề', ten: 'Phân dạng câu hỏi để đề luôn cân đối',
    tom: 'Dùng mã dạng để kiểm soát mỗi đề có bao nhiêu câu ở từng phần kiến thức.', anh: 'de-dang', tiep: ['tao-de', 'nhap-tu-excel-word'],
    phan: [
      ['Dạng là gì', '<p>Dạng là một nhóm câu hỏi cùng loại, có mã do bạn đặt. Khi tạo đề, bạn chọn mỗi dạng bao nhiêu câu thay vì để bốc ngẫu nhiên cả ngân hàng.</p>'],
      ['Tạo dạng', buoc('Mở tab <b>Dạng câu hỏi</b>.', 'Bấm <b>Thêm dạng</b> ở phần Trắc nghiệm, Câu hỏi ngắn hoặc Tự luận.', 'Nhập mã và tên, ví dụ TN01 “Khái niệm cơ bản”.') + anh('de-dang', 'Mỗi dạng ghi rõ số câu và số câu chưa ra đề')],
      ['Gợi ý cách chia', '<ul><li>Theo chương: TN01 là chương 1, TN02 là chương 2.</li><li>Theo mức độ: nhận biết, vận dụng, phân tích.</li><li>Theo kiểu bài: TL01 bài tập tính toán, TL02 phân tích tình huống.</li></ul>' + luu('Theo dõi cột <b>Chưa ra đề</b>. Khi số này thấp hơn số câu cần cho một đề, hãy bổ sung câu mới cho dạng đó.')],
    ],
  },
  {
    ma: 'tao-de', app: 'de-thi', nhom: 'Soạn đề', ten: 'Tạo một đề thi từ đầu đến cuối',
    tom: 'Chọn cấu trúc, điền thông tin, bốc câu và đổi câu chưa ưng.', anh: 'de-tao-de', tiep: ['xuat-de-word', 'dang-cau-hoi'],
    phan: [
      ['Chọn cấu trúc đề', '<p>Ở tab <b>Tạo đề</b>, nhập số câu cho từng dạng và điểm cho cả phần. Ứng dụng tự chia điểm mỗi câu. Dòng trên cùng cho biết tổng số câu và tổng điểm.</p>' + bang(['Phần', 'Số câu', 'Điểm cả phần', 'Mỗi câu'], ['Trắc nghiệm', '10', '3', '0,3'], ['Câu hỏi ngắn', '3', '3', '1'], ['Tự luận', '1', '4', '4']) + anh('de-tao-de', 'Cấu trúc đề bên trái, thông tin in trên đề bên phải')],
      ['Điền thông tin in trên đề', '<p>Gồm trường, khoa, bộ môn, tên môn, khối lớp, học kỳ, thời gian làm bài, có dùng tài liệu hay không, trưởng bộ môn và giảng viên ra đề. Chọn <b>ĐƯỢC</b> dùng tài liệu thì hiện thêm ô <b>Tài liệu được sử dụng</b>, ví dụ “giáo trình, 01 tờ A4 viết tay”. Nội dung này in trong dòng lưu ý cuối đề. <b>Lần ra đề trong kỳ</b> ghép với A, B, C, D thành mã đề, ví dụ 1A.</p>'],
      ['Bốc câu và xem lại', buoc('Bấm <b>Bốc câu hỏi</b>.', 'Đọc lại đề ở phần <b>Đề đã bốc</b>.', 'Câu nào chưa ưng thì bấm <b>Đổi câu</b> bên cạnh câu đó.') + anh('de-da-boc', 'Mỗi câu ghi mã dạng và số lần đã ra đề')],
      ['Khi có cảnh báo trùng đề', '<p>Ứng dụng so đề mới với từng đề trong 3 đề gần nhất của môn. Nếu trùng quá 30%, bạn sẽ thấy cảnh báo. Đổi bớt câu đã dùng, hoặc thêm câu mới vào ngân hàng.</p>'],
    ],
  },
  {
    ma: 'xuat-de-word', app: 'de-thi', nhom: 'Xuất đề', ten: 'Xuất đề: bản MyDTU, bốn mã đề và đáp án',
    tom: 'Mỗi lần xuất có đủ file cho khâu duyệt đề, in đề và chấm bài.', anh: 'de-da-xuat', tiep: ['mau-word-va-logo', 'tao-de'],
    phan: [
      ['Các file nhận được', '<p>Bấm <b>Xuất đề</b> ở phần Đề đã bốc. Trên Windows, đề được lưu mặc định trong thư mục “De thi” của Documents.</p>' + bang(['File', 'Dùng để'], ['Bản tải lên MyDTU', 'Đưa lên hệ thống duyệt đề'], ['Bốn mã đề A, B, C, D', 'In phát cho sinh viên'], ['Đáp án', 'In nộp khảo thí để chấm bài'])],
      ['Bốn mã đề khác nhau ở đâu', '<p>Chỉ phần trắc nghiệm được tráo. Câu hỏi ngắn và tự luận giống nhau ở cả bốn mã. Phương án như “A,B,C đều đúng” luôn nằm cuối để không sai nghĩa khi tráo.</p>'],
      ['Phiếu làm bài', '<ul><li>Số ô trả lời trắc nghiệm và số khung câu hỏi ngắn đúng bằng số câu của đề.</li><li>Phiếu chiếm đúng 3 trang đầu, dòng chấm để viết lấp đến gần cuối trang 3.</li><li>Đề luôn bắt đầu ở trang 4.</li></ul>'],
      ['Phần “HẾT” và chữ ký', '<p>Chữ “HẾT”, dòng lưu ý và chữ ký luôn nằm chung một trang. Trang trên không đủ chỗ thì câu hỏi cuối được đem sang trang mới cùng phần này. Với câu tự luận dài, chỉ vài đoạn cuối được đem sang.</p>' + luu('Bạn không cần tự thêm ngắt trang hay dòng trống. Mẫu Word riêng lưu từ bản trước vẫn dùng được, cách dàn trang mới tự áp dụng khi xuất đề.')],
      ['Trước khi in', '<ul><li>Mở từng file bằng Word, xem công thức, cuối trang 3 và trang cuối.</li><li>So đáp án của ít nhất một mã đề với bản in.</li><li>File có ghi tên giảng viên và tên môn trong thuộc tính, người nhận file xem được.</li></ul>'],
      ['Xem lại đề cũ', '<p>Tab <b>Đề đã xuất</b> lưu lịch sử các đề. Ứng dụng dùng lịch sử này để tính mức trùng, nên đừng xoá các đề gần đây nếu không cần.</p>' + anh('de-da-xuat', 'Mở thư mục chứa đề, xuất lại hoặc xoá từng đề')],
    ],
  },
  {
    ma: 'mau-word-va-logo', app: 'de-thi', nhom: 'Xuất đề', ten: 'Thay logo và mẫu Word theo đơn vị của bạn',
    tom: 'Sửa mẫu bằng chính Word, thêm được cả ô thông tin mới.', anh: 'de-mau-word', tiep: ['xuat-de-word', 'chuyen-may-de-thi'],
    phan: [
      ['Thay logo', '<p>Ở tab <b>Tạo đề</b>, kéo xuống phần <b>Logo</b> và tải ảnh của bạn lên. Logo mới được dùng cho các đề xuất sau đó.</p>'],
      ['Sửa mẫu Word', buoc('Mở tab <b>Mẫu và sao lưu</b>.', 'Bấm <b>Lưu mẫu đang dùng</b> ở mẫu cần sửa.', 'Sửa file đó bằng Word: phông chữ, lề, phần đầu trang.', 'Quay lại ứng dụng và bấm <b>Thay mẫu</b>.') + anh('de-mau-word', 'Ba mẫu: bản MyDTU, đề in cho sinh viên và đáp án') + luu('Giữ nguyên các chữ trong dấu <code>{{ }}</code>. Đó là chỗ ứng dụng điền nội dung.')],
      ['Thêm một ô thông tin mới', '<p>Gõ một thẻ mới vào mẫu, ví dụ <code>{{PHONG_THI}}</code>. Sau khi thay mẫu, màn hình <b>Tạo đề</b> có thêm ô nhập tương ứng.</p>'],
    ],
  },
  {
    ma: 'chuyen-may-de-thi', app: 'de-thi', nhom: 'Giữ dữ liệu', ten: 'Sao lưu và chuyển ngân hàng đề sang máy khác',
    tom: 'Một file sao lưu chứa mọi môn, câu hỏi và lịch sử đề.', anh: 'de-sao-luu', tiep: ['ngan-hang-cau-hoi', 'mau-word-va-logo'],
    phan: [
      ['Chuyển sang máy khác', buoc('Trên máy cũ, mở <b>Mẫu và sao lưu</b> và bấm <b>Sao lưu</b>.', 'Chép file sao lưu sang máy mới bằng USB hoặc nơi lưu trữ riêng của bạn.', 'Trên máy mới, bấm <b>Khôi phục từ bản sao lưu</b> và chọn file đó.') + '<p>Cách này dùng được giữa Windows và macOS.</p>' + anh('de-sao-luu', 'Khôi phục sẽ thay dữ liệu hiện tại, ứng dụng giữ lại một bản của dữ liệu cũ')],
      ['Bảo vệ file sao lưu', luu('File sao lưu không được mã hoá. Ai có file đều đọc được câu hỏi và đáp án. Đừng gửi qua nhóm chat chung.') + '<p>Đặt mật khẩu cho máy và cất bản sao ở nơi chỉ bạn mở được.</p>'],
      ['Khi nào nên sao lưu', '<ul><li>Sau khi nhập một lượng lớn câu hỏi.</li><li>Sau mỗi lần xuất đề chính thức.</li><li>Trước khi gỡ ứng dụng.</li></ul>'],
    ],
  },
];

export const HOI = [
  ['Ai được dùng hai ứng dụng này?', 'Giảng viên Đại học Duy Tân. Các mẫu biểu, mã lớp và quy trình xuất file đều làm theo cách làm việc của trường. Vui lòng không chuyển bộ cài ra ngoài.'],
  ['Dữ liệu sinh viên và đề thi nằm ở đâu?', 'Trên máy của bạn. Quản lý đề thi không kết nối Internet. Quản lý lớp học chỉ kết nối MyDTU khi bạn yêu cầu, chỉ đưa lớp lên Google Drive của chính bạn khi bạn đăng nhập Google, và chỉ gửi email khi bạn bấm Gửi.'],
  ['Ứng dụng có tự đẩy điểm hoặc đề lên MyDTU không?', 'Không tự ý. Với điểm, Quản lý lớp học gắn sẵn file, còn bạn tự bấm Upload Điểm và nhập mật khẩu. Với đề cương môn học, ứng dụng chỉ lưu sau khi bạn xem trước và bấm Lưu lên MyDTU. Quản lý đề thi chỉ tạo file để bạn tự tải lên.'],
  ['Ứng dụng có đọc được hộp thư Gmail của tôi không?', 'Không. Quyền bạn cấp chỉ cho ứng dụng gửi thư. Ứng dụng chỉ gửi khi bạn bấm Gửi, mỗi sinh viên nhận một thư riêng.'],
  ['Ứng dụng có biết mật khẩu MyDTU của tôi không?', 'Không. Bạn đăng nhập trên trang của trường, trong cửa sổ riêng. Ứng dụng không đọc và không lưu mật khẩu.'],
  ['Cập nhật bản mới có mất dữ liệu không?', 'Không, khi bạn cài đè lên bản cũ. Bạn vẫn nên sao lưu trước.'],
];

export const CAI = {
  windows: ['Windows', buoc('Tải bộ cài về. Nếu là file .zip thì giải nén trước.', 'Mở file cài và làm theo hướng dẫn trên màn hình.', 'Nếu Windows hiện cảnh báo SmartScreen, hãy chắc rằng file lấy từ trang này, rồi bấm <b>More info</b> và <b>Run anyway</b>.')],
  macos: ['macOS', buoc('Mở file tải về. Nếu là file .tar.xz, bấm đúp để giải nén.', 'Kéo ứng dụng vào thư mục <b>Applications</b>.', 'Mở ứng dụng. Lần đầu macOS sẽ chặn vì ứng dụng chưa đăng ký với Apple.', '<b>macOS 15 trở lên:</b> vào <b>System Settings</b>, <b>Privacy &amp; Security</b>, kéo xuống và bấm <b>Open Anyway</b>.', '<b>macOS 11 đến 14:</b> giữ phím Control, bấm vào ứng dụng, rồi chọn <b>Open</b>.') + '<p>Chỉ phải làm một lần cho mỗi bản cài.</p>'],
  android: ['Android', buoc('Tải file .apk về điện thoại và chạm để mở.', 'Nếu máy hỏi, cho phép trình duyệt hoặc ứng dụng quản lý file <b>cài ứng dụng không rõ nguồn gốc</b>.', 'Bấm <b>Cài đặt</b>. Bản mới cài đè lên bản cũ, dữ liệu giữ nguyên.', 'Cài xong, bạn nên tắt lại quyền vừa cho phép.') + '<p>Dành cho Quản lý lớp học.</p>'],
};

// Tìm kiếm: các từ cùng nghĩa. Mục nào chứa một từ trong nhóm thì tìm bằng những từ còn lại cũng ra.
export const DONG_NGHIA = [
  ['vắng', 'nghỉ học', 'chuyên cần', 'điểm danh'], ['muộn', 'trễ'], ['sao lưu', 'backup', 'dự phòng', 'khôi phục'],
  ['Android', 'điện thoại', 'mobile', 'apk', 'máy tính bảng'], ['tráo', 'trộn đề', 'xáo đề', 'đảo đề', 'mã đề'],
  ['Google Drive', 'đồng bộ', 'đám mây', 'cloud', 'đăng nhập'], ['dạy chung', 'dạy cùng', 'chia sẻ lớp', 'mời giảng viên'],
  ['nhập từ file', 'import'], ['xuất', 'export'], ['Word', 'docx'], ['Excel', 'xls', 'xlsx'], ['macOS', 'macbook', 'máy mac', 'apple'],
  ['MyDTU', 'cổng trường', 'hệ thống của trường'], ['email', 'gmail', 'thư', 'mail', 'nhắc nộp bài', 'thông báo cho sinh viên'], ['CLO', 'CONT', 'chuẩn đầu ra', 'nhập đề cương'], ['Upload Điểm', 'nộp điểm', 'nhập điểm lên hệ thống', 'đẩy điểm'], ['lịch dạy', 'thời khoá biểu', 'lịch học'],
  ['đề cương', 'syllabus', 'chương trình học', 'kế hoạch giảng dạy'], ['ẩn cột', 'thu gọn'], ['kéo thả', 'sắp xếp', 'đổi thứ tự'], ['tín chỉ', 'số TC'],
  ['khối lượng', 'kê giờ', 'giờ chuẩn', 'KL 05', 'KL 06'], ['điểm cộng', 'phát biểu', 'thưởng điểm'], ['trọng số', 'phần trăm', 'tỷ lệ'],
  ['cài đặt', 'cài', 'setup', 'install'], ['huỷ lớp', 'rút môn', 'nghỉ môn'], ['trùng', 'lặp câu', 'đạo đề'], ['in đề', 'in phát', 'phiếu làm bài'], ['chữ ký', 'HẾT', 'ngắt trang', 'dàn trang'],
  ['bảo mật', 'riêng tư', 'mật khẩu', 'mã hoá'], ['Hoàn tác', 'undo', 'bấm nhầm'], ['thay', 'đổi logo', 'sửa logo'],
];
export const TIM_NHIEU = ['lấy lớp từ MyDTU', 'đưa điểm lên MyDTU', 'gửi email', 'trộn đề', 'dạy chung', 'sổ đầu bài', 'sao lưu', 'cài trên Mac'];

// Trang riêng tư (rieng-tu.html): [tiêu đề, nội dung]
export const RIENG = {
  'lop-hoc': `<p>Dữ liệu nằm trên máy của bạn và, nếu bạn đăng nhập Google, trên Google Drive của bạn. Điểm chỉ được gửi lên MyDTU khi bạn tự bấm lưu trên trang của trường. Người làm ứng dụng không có máy chủ và không nhận được dữ liệu nào.</p>
<h3>Ứng dụng lưu những gì</h3><ul><li>Dữ liệu lớp bạn nhập: tên, mã, ngày sinh và email sinh viên, thư đã gửi, điểm danh, điểm, nhóm, nội dung buổi dạy.</li><li>Thông tin giảng viên để in lên sổ đầu bài và phiếu kê. Phần này chỉ lưu trên máy, trừ khi bạn tự gửi file đi.</li><li>Khi đăng nhập Google: địa chỉ Gmail và mã phiên đăng nhập, lưu trên máy bạn. Ứng dụng không biết mật khẩu Google của bạn.</li></ul>
<h3>Kết nối MyDTU</h3><p>Bản Windows và macOS mở MyDTU trong một cửa sổ riêng khi bạn yêu cầu. Bạn đăng nhập trên trang của trường, ứng dụng không đọc và không lưu mật khẩu. Ứng dụng đọc danh sách lớp, sinh viên, lịch dạy, phòng, đề cương và điểm trên trang nhập điểm, rồi xử lý ngay trên máy bạn. Đề cương môn học chỉ được lưu lên MyDTU sau khi bạn bấm nút lưu trong ứng dụng. Phiên đăng nhập có thể còn lại trên máy như ở trình duyệt, bạn đăng xuất MyDTU để kết thúc.</p>
<h3>Gửi thư qua Gmail</h3><p>Khi bạn dùng tính năng gửi email, ứng dụng xin thêm quyền <code>gmail.send</code>. Quyền này chỉ cho gửi thư, không cho đọc hộp thư. Thư đi thẳng từ máy bạn qua Gmail tới sinh viên, có thể gồm chuyên cần và điểm của chính người đó nếu bạn chọn. Nội dung thư và người nhận được lưu cùng lớp học, nên người dạy chung lớp cũng xem được.</p>
<h3>Dữ liệu trên Google Drive</h3><p>Với Drive, ứng dụng chỉ xin quyền <code>drive.file</code>, để tạo thư mục “Quản lý lớp học”, lưu và đồng bộ các file lớp, chia sẻ lớp với người bạn mời và mở lớp người khác chia sẻ cho bạn. Ứng dụng không xem được các file khác trong Drive của bạn.</p>
<h3>Ai xem được dữ liệu</h3><p>Chỉ bạn và những người bạn mời dạy chung lớp. Người được mời xem và sửa được toàn bộ dữ liệu của lớp đó, và hai bên thấy địa chỉ Gmail của nhau. Dữ liệu không được bán, không dùng cho quảng cáo, không dùng để huấn luyện trí tuệ nhân tạo và không gửi cho bên nào ngoài những nơi nêu trên. Ứng dụng không thu thập số liệu sử dụng.</p>
<h3>Xoá dữ liệu và rút quyền</h3><ul><li>Đăng xuất sẽ xoá phiên đăng nhập trên máy và yêu cầu Google huỷ quyền. Bạn cũng rút quyền được tại <a href="https://myaccount.google.com/permissions">trang tài khoản Google</a>.</li><li>File trên Drive vẫn còn sau khi đăng xuất. Bạn xoá chúng trong Google Drive như file bình thường.</li><li>Hãy lưu bản sao trước khi gỡ ứng dụng nếu còn cần dữ liệu.</li></ul>
<p>Việc dùng và chuyển thông tin nhận từ Google API tuân theo <a href="https://developers.google.com/terms/api-services-user-data-policy">Chính sách dữ liệu người dùng của Google API Services</a>, gồm cả yêu cầu Limited Use.</p>`,
  'de-thi': `<p>Ứng dụng không thu thập dữ liệu của bạn. Mọi thứ bạn nhập chỉ nằm trên máy tính của bạn, và ứng dụng không kết nối Internet.</p>
<h3>Ứng dụng lưu những gì</h3><ul><li>Môn học, dạng câu hỏi, câu hỏi, đáp án và hình ảnh trong câu hỏi.</li><li>Thông tin in trên đề: tên trường, khoa, bộ môn, lớp, tên giảng viên, tên trưởng bộ môn, logo.</li><li>Lịch sử các đề đã xuất, file mẫu Word riêng và các lựa chọn cài đặt.</li></ul>
<h3>File trên máy</h3><p>Ứng dụng chỉ mở những file bạn chọn. File Word và Excel xuất ra có ghi tên giảng viên và tên môn học trong phần thuộc tính, người nhận file có thể xem được.</p>
<h3>Bảo vệ dữ liệu</h3><p>Dữ liệu và bản sao lưu không được mã hoá. Người dùng được máy của bạn, hoặc có bản sao lưu, có thể đọc nội dung. Bạn nên đặt mật khẩu cho máy và cất bản sao lưu ở nơi an toàn.</p>
<h3>Xoá dữ liệu</h3><ul><li>Bạn xoá được từng câu hỏi, từng đề đã xuất hoặc cả môn học ngay trong ứng dụng.</li><li>File đề thi và bản sao lưu đã lưu ra ngoài vẫn còn, và bạn tự xoá khi không cần.</li><li>Hãy sao lưu trước khi gỡ ứng dụng nếu còn cần dữ liệu.</li></ul>`,
  email: `<p>Khi tải ứng dụng, bạn để lại email để nhận bản cập nhật tính năng mới và sửa lỗi. Email, ứng dụng, nền tảng bạn tải và ngày đăng ký được lưu trong Google Sheet của người phát triển. Mỗi thư đều có link ngừng nhận.</p>`,
};

// Điểm mới theo phiên bản, mới nhất ở trên: [phiên bản, [điểm mới…]]
export const MOI = {
  'lop-hoc': [['1.5.3', ['<a href="blog/gui-email.html">Email</a> có tab riêng, không còn nằm chung với Nhóm.', 'Bấm <b>Gửi email cho nhóm</b> ngay ở tab <a href="blog/chia-nhom.html">Nhóm</a>, người trong nhóm được chọn sẵn.']], ['1.5.2', ['<a href="blog/gui-email.html">Gửi email cho sinh viên</a> từ Gmail của bạn: cả lớp, theo nhóm, nhóm trưởng hoặc người vắng. Có mẫu tổng kết cuối môn kèm chuyên cần và bảng điểm của từng người.', '<a href="blog/dua-de-cuong-mydtu.html">Đưa đề cương môn học lên MyDTU</a> từ file Word cho các lớp cùng môn (Windows, macOS).', 'Dán danh sách nhóm kèm email, đề tài và nhóm trưởng trong một lần.', 'Lấy từ MyDTU đọc phòng của từng buổi và báo chỗ lịch khác nhau.']], ['1.3.1', ['<a href="blog/lay-tu-mydtu.html">Lấy lớp từ MyDTU</a>: sinh viên, lịch dạy, phòng và đề cương của cả học kỳ (Windows, macOS).', '<a href="blog/dua-diem-mydtu.html">Đưa điểm lên MyDTU</a> cho một hoặc nhiều lớp, có đối chiếu sau khi lưu (Windows, macOS).', 'Địa điểm ngoài các cơ sở của trường được giữ nguyên tên trong sổ đầu bài.']], ['1.2.1', ['Sổ đầu bài lấy từ đề cương cho chọn <a href="blog/lay-tu-de-cuong.html">chỉ ghi chương hoặc ghi nội dung của chương</a>. Mỗi trang sổ in vừa một tờ.', 'Phiếu kê KL 05 cộng sẵn tổng sinh viên, giờ quy định và giờ thực tế ở mỗi bảng.', 'Lớp không dùng điểm cộng thì bảng điểm và file xuất ra không còn cột này.']], ['1.2.0', ['<a href="blog/lay-tu-de-cuong.html">Lấy cột điểm và nội dung sổ đầu bài</a> từ file Word đề cương môn học. Lớp sau cùng môn tự dùng lại.', 'Tự điền tên môn, loại hình và số tín chỉ theo mã lớp. Giờ quy định tính theo tín chỉ.', 'Kéo thả để đổi thứ tự lớp, ẩn hiện cột lớp học bằng Ctrl+B (Mac: ⌘B).', 'Lớp mới mặc định không miễn lần nghỉ nào và chưa chọn cột nhận điểm cộng. Lớp đã tạo giữ nguyên quy định.']], ['1.1.0', ['Có sẵn mẫu sổ đầu bài mới của trường, cột nội dung bài giảng rộng hơn.', 'Phiếu kê khối lượng in vừa một trang A4, giờ quy định tự về 15, 30, 45.', 'Bảng điểm in đậm các cột chính để dễ đọc.']]],
  'de-thi': [['1.4.2', ['<a href="blog/xuat-de-word.html">Phiếu làm bài</a> lấp đầy đến cuối trang 3, đề luôn bắt đầu ở trang 4.', 'Chữ “HẾT”, lưu ý và chữ ký luôn nằm chung một trang, không còn bị tách rời câu hỏi cuối.', 'Đề được dùng tài liệu thì ghi được <a href="blog/tao-de.html">tên tài liệu</a>, in ngay trong dòng lưu ý cuối đề.', 'Mẫu Word riêng của bạn vẫn dùng được, không phải làm lại.']], ['1.4.1', ['Bộ cài nhẹ hơn. Bản macOS tách riêng cho chip Apple và chip Intel.', 'Tính năng giữ nguyên như bản 1.4.0. Cài đè lên bản cũ, dữ liệu không đổi.']]],
};

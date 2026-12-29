// Lưu email người tải và gửi thư báo bản mới. Dán vào Google Sheet: Tiện ích mở rộng > Apps Script.
// Cách cài: xem README.md, mục "Bật tải về".
const COT = ['Email', 'Ứng dụng', 'Nền tảng', 'Ngày đăng ký', 'Nhận thư', 'Mã huỷ', 'Đã báo bản'];
const UNG_DUNG = { 'lop-hoc': 'Quản lý lớp học', 'de-thi': 'Quản lý đề thi' };
const NEN_TANG = { windows: 'Windows', macos: 'macOS', android: 'Android' };
const TRANG_TAI = 'https://truongphamtp.github.io/mydtu/tai-ve.html';

function bang_() {
  const f = SpreadsheetApp.getActive();
  const s = f.getSheetByName('Đăng ký') || f.insertSheet('Đăng ký');
  if (!s.getLastRow()) { s.appendRow(COT); s.setFrozenRows(1); }
  return s;
}

// Trang web gọi vào đây khi có người nhập email
function doPost(e) {
  const tra = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const khoa = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents), email = String(d.email || '').trim().toLowerCase();
    // Ký tự đầu phải là chữ hoặc số, để nội dung gửi lên không thành công thức trong bảng
    if (email.length > 120 || !/^[a-z0-9][a-z0-9._%+-]*@[a-z0-9.-]+\.[a-z]{2,}$/.test(email)) return tra({ ok: false, loi: 'email' });
    if (!Object.hasOwn(UNG_DUNG, d.app) || !Object.hasOwn(NEN_TANG, d.he)) return tra({ ok: false, loi: 'app' });
    khoa.waitLock(10000);
    const s = bang_(), ds = s.getDataRange().getValues(), app = UNG_DUNG[d.app];
    const i = ds.findIndex((r) => r[0] === email && r[1] === app);
    if (i < 0) s.appendRow([email, app, NEN_TANG[d.he], new Date(), 'Có', Utilities.getUuid(), '']);
    else {
      if (!String(ds[i][2]).includes(NEN_TANG[d.he])) s.getRange(i + 1, 3).setValue(ds[i][2] + ', ' + NEN_TANG[d.he]);
      s.getRange(i + 1, 5).setValue('Có');
    }
    return tra({ ok: true });
  } catch (loi) {
    return tra({ ok: false, loi: 'may-chu' });
  } finally { khoa.releaseLock(); }
}

// Link huỷ nhận thư. Phải bấm nút mới huỷ, vì hộp thư có thể tự mở link để quét.
function doGet(e) {
  const ma = String(e.parameter.huy || '').replace(/[^a-z0-9-]/gi, '');
  const html = ma
    ? `<p id="t">Ngừng nhận thư báo bản mới?</p><button onclick="this.disabled=true;google.script.run.withSuccessHandler(function(k){document.getElementById('t').textContent=k}).huyNhanThu('${ma}')">Ngừng nhận thư</button>`
    : '<p>Trang đăng ký đang hoạt động.</p>';
  return HtmlService.createHtmlOutput(`<div style="font:18px sans-serif;padding:32px">${html}</div>`).setTitle('Công cụ giảng viên');
}
function huyNhanThu(ma) {
  const s = bang_(), i = s.getDataRange().getValues().findIndex((r, k) => k && r[5] === ma);
  if (i < 0) return 'Không tìm thấy đăng ký này.';
  s.getRange(i + 1, 5).setValue('Không');
  return 'Đã huỷ. Bạn sẽ không nhận thư báo bản mới nữa.';
}

// Menu trong Google Sheet
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Báo bản mới')
    .addItem('Quản lý lớp học…', 'baoLopHoc').addItem('Quản lý đề thi…', 'baoDeThi').addToUi();
}
function baoLopHoc() { bao_('lop-hoc'); }
function baoDeThi() { bao_('de-thi'); }
function bao_(ma) {
  const ui = SpreadsheetApp.getUi(), app = UNG_DUNG[ma], nut = ui.ButtonSet.OK_CANCEL;
  const hoi = (cau) => { const r = ui.prompt(app, cau, nut); return r.getSelectedButton() === ui.Button.OK ? r.getResponseText().trim() : ''; };
  const ban = hoi('Số phiên bản mới, ví dụ 1.2.0'); if (!ban) return;
  const moi = hoi('Bản này có gì mới? (vài câu ngắn)'); if (!moi) return;
  const s = bang_(), ds = s.getDataRange().getValues();
  const gui = ds.map((r, i) => ({ r, i })).filter(({ r, i }) => i && r[1] === app && r[4] === 'Có' && String(r[6]) !== 'v' + ban);
  const con = MailApp.getRemainingDailyQuota();
  if (!gui.length) return ui.alert('Không còn ai cần báo về bản ' + ban + '.');
  if (ui.alert(app, `Gửi thư báo bản ${ban} cho ${Math.min(gui.length, con)} người?`, nut) !== ui.Button.OK) return;
  const goc = ScriptApp.getService().getUrl();
  let xong = 0;
  for (const { r, i } of gui.slice(0, con)) {
    MailApp.sendEmail({ to: r[0], name: 'Công cụ giảng viên', subject: `${app} có bản ${ban}`,
      body: `${app} vừa có bản ${ban}.\n\n${moi}\n\nTải tại: ${TRANG_TAI}\n\nBạn nhận thư này vì đã để lại email khi tải ứng dụng.\nNgừng nhận thư: ${goc}?huy=${r[5]}` });
    s.getRange(i + 1, 7).setValue('v' + ban); // ghi ngay, để lần sau gửi tiếp mà không gửi trùng
    xong++;
  }
  const thieu = gui.length - xong;
  ui.alert(`Đã gửi ${xong} thư.` + (thieu ? ` Còn ${thieu} người vì hết hạn mức gửi trong ngày. Mai chạy lại với đúng số phiên bản này để gửi tiếp.` : ''));
}

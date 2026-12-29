// Dựng trang web từ noi-dung.mjs. Chạy: node tao-trang.mjs
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { APP, BAI, CAI, DANG_KY, DONG_NGHIA, HOI, RIENG, LIEN_HE, MOI, NGAY, TAI, TIM_NHIEU, TINH_NANG } from './noi-dung.mjs';

const HE = { windows: 'Windows', macos: 'macOS', android: 'Android' };
const bo = (s) => s.replace(/<[^>]+>/g, '');
const esc = (s) => s.replace(/&(?!amp;)/g, '&amp;').replace(/"/g, '&quot;');
const neo = (s) => bo(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const bai = (ma) => { const b = BAI.find((x) => x.ma === ma); if (!b) throw new Error('Không có bài ' + ma); return b; };
const phut = (b) => Math.max(1, Math.round(bo(b.phan.flat().join(' ')).split(/\s+/).length / 200));

// Gắn mã theo nội dung file để trình duyệt không giữ bản cũ khi thay ảnh
const ma = {};
const v = (f) => `${f}?v=${ma[f] ??= createHash('sha256').update(readFileSync(f)).digest('hex').slice(0, 8)}`;
// Ảnh chụp có hai cỡ: <tên>.webp cho màn hình nét cao, <tên>-1x.webp đúng cỡ thật cho màn hình thường
const rong = (f) => (f.startsWith('and-') ? 390 : f.startsWith('de-') ? 1280 : 1240);
const net = (html) => html
  .replace(/<img src="((?:\.\.\/)?)anh\/([\w-]+)\.webp"/g, (_, g, f) => {
    const w = rong(f), h = f.startsWith('and-') ? 800 : w * 0.625;
    return `<img src="${g}${v(`anh/${f}-1x.webp`)}" srcset="${g}${v(`anh/${f}-1x.webp`)} 1x, ${g}${v(`anh/${f}.webp`)} 1.01x" width="${w}" height="${h}"`;
  })
  .replace(/href="((?:\.\.\/)?)(anh\/[\w-]+\.webp)"/g, (_, g, f) => `href="${g}${v(f)}"`)
  .replace(/(href|src)="((?:\.\.\/)?)(style\.css|trang\.js)"/g, (_, t, g, f) => `${t}="${g}${v(f)}"`);

function trang({ file, ten, tom, than, dang = '', lop = '' }) {
  const g = file.includes('/') ? '../' : '';
  const nav = [['lop-hoc.html', 'Quản lý lớp học'], ['de-thi.html', 'Quản lý đề thi'], ['tai-ve.html', 'Tải về'], ['blog/index.html', 'Blog hướng dẫn']];
  writeFileSync(file, net(`<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>${ten}</title>
<meta name="claude:search" content="${esc(tom)} Thuộc trang giới thiệu và hướng dẫn hai ứng dụng Quản lý lớp học và Quản lý đề thi cho giảng viên, màu xanh lục đậm và đỏ, có blog hướng dẫn.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(tom)}">
<link rel="icon" href="${g}anh/icon-lop-hoc.svg">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="${g}style.css">
</head>
<body class="${lop}">
<a class="skip" href="#noi-dung">Tới nội dung</a>
<header class="top"><a class="home" href="${g}index.html"><img src="${g}anh/icon-lop-hoc.svg" alt=""><img src="${g}anh/icon-de-thi.png" alt=""><span>Công cụ giảng viên</span></a>
<nav aria-label="Trang chính">${nav.map(([h, t]) => `<a href="${g}${h}"${dang === h ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav><button class="mo" data-mo type="button" aria-label="Tìm tính năng">Tìm<span> tính năng</span></button></header>
<main id="noi-dung">
${than(g)}
</main>
<footer class="band foot"><div><p><b>Dành cho giảng viên Đại học Duy Tân.</b> Truongpham phát triển. Đây không phải trang thông tin chính thức của trường.</p>
<p><a href="${g}tai-ve.html">Tải về</a><a href="${g}blog/index.html">Blog hướng dẫn</a><a href="${g}rieng-tu.html">Chính sách riêng tư</a><a href="${LIEN_HE}">Góp ý, báo lỗi</a></p></div></footer>
<dialog id="hop" aria-label="Tìm tính năng"><form method="dialog"><input id="hoi" type="search" placeholder="Bạn muốn làm gì?" aria-label="Tìm tính năng" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="kq"><button>Đóng</button></form><p id="bao" role="status"></p><div id="kq" role="listbox" aria-label="Kết quả"></div></dialog>
<script src="${g}tim-kiem.js" data-goc="${g}"></script>
<script src="${g}trang.js"></script>
</body>
</html>
`));
}

const the = (b, g) => `<a class="post ${b.app}" href="${g}blog/${b.ma}.html" data-app="${b.app}" data-tim="${esc(neo([b.ten, b.tom, b.nhom, APP[b.app].ten, ...b.phan.map((p) => p[0])].join(' ')).replace(/-/g, ' '))}"><span class="thumb"><img src="${g}anh/${b.anh}.webp" alt="" loading="lazy"></span><small>${APP[b.app].ten} · ${b.nhom}</small><b>${b.ten}</b><span>${b.tom}</span></a>`;
const nut = (app, he) => {
  const l = TAI[app][he];
  return l && DANG_KY ? `<span class="nut">${Object.entries(typeof l === 'string' ? { '': l } : l).map(([loai, u]) => `<button class="btn" type="button" data-tai="${u}" data-app="${app}" data-he="${he}" data-ten="${HE[he]}${loai && ` ${loai}`}">Tải cho ${loai || HE[he]}</button>`).join('')}</span>` : '<span class="none">Chưa mở tải</span>';
};

mkdirSync('blog', { recursive: true });

trang({
  file: 'index.html', ten: 'Công cụ giảng viên', tom: 'Hai ứng dụng cho giảng viên Đại học Duy Tân: Quản lý lớp học và Quản lý đề thi.',
  than: (g) => `<section class="band intro"><div><h1>Đơn giản hóa thủ tục sau mỗi giờ dạy</h1><p>Hai ứng dụng dành riêng cho giảng viên Đại học Duy Tân, từ buổi điểm danh đầu kỳ đến đề thi cuối kỳ. Dữ liệu nằm trên máy của bạn.</p>
<div class="ask"><button data-mo type="button">Bạn muốn làm gì? Gõ tên tính năng</button><p>Hay tìm: ${TIM_NHIEU.map((t) => `<button data-mo="${t}" type="button">${t}</button>`).join('')}</p></div></div></section>
<section class="duo">
${Object.entries(APP).map(([k, a]) => `<div class="${k}"><img class="ico" src="anh/${a.icon}" alt=""><h2>${a.ten}</h2><p>${a.tom}</p><p class="act"><a class="btn" href="${k}.html">Xem tính năng</a><a href="blog/index.html#${k}">Đọc hướng dẫn</a></p><p class="os">${k === 'lop-hoc' ? 'Windows, macOS, Android' : 'Windows, macOS'}</p><div class="win"><img src="anh/${k === 'lop-hoc' ? 'lop-diem-danh' : 'de-da-boc'}.webp" alt="Màn hình ${a.ten}"></div></div>`).join('\n')}
</section>
<section class="band"><div><h2>Cả học kỳ trong hai ứng dụng</h2>
<ol class="term">
<li><b>Đầu kỳ</b><a href="blog/tao-lop-dau-tien.html">Tạo lớp từ file DiemDanh</a><a href="blog/chia-nhom.html">Chia nhóm</a><a href="blog/quy-dinh-chuyen-can.html">Đặt quy định chuyên cần</a></li>
<li><b>Mỗi buổi dạy</b><a href="blog/diem-danh.html">Điểm danh, cộng điểm</a><a href="blog/dung-tren-android.html">Dùng điện thoại trên lớp</a></li>
<li class="d"><b>Trước kỳ thi</b><a href="blog/ngan-hang-cau-hoi.html">Bổ sung ngân hàng câu hỏi</a><a href="blog/tao-de.html">Bốc đề theo dạng</a><a href="blog/xuat-de-word.html">Xuất bốn mã đề</a></li>
<li><b>Cuối kỳ</b><a href="blog/xuat-diem.html">Xuất điểm</a><a href="blog/so-dau-bai.html">In sổ đầu bài</a><a href="blog/phieu-ke-khoi-luong.html">Kê khối lượng</a></li>
</ol></div></section>
<section class="band soft"><div><div class="head"><h2>Bắt đầu từ các bài này</h2><a href="blog/index.html">Xem cả ${BAI.length} bài</a></div>
<div class="posts">${['diem-danh', 'xuat-diem', 'tao-de'].map((m) => the(bai(m), g)).join('')}</div></div></section>
<section class="band"><div class="two"><h2>Câu hỏi thường gặp</h2><div>${HOI.map(([h, d]) => `<details id="${neo(h)}"><summary>${h}</summary><p>${d}</p></details>`).join('')}</div></div></section>`,
});

for (const [k, a] of Object.entries(APP)) {
  const ds = BAI.filter((b) => b.app === k);
  trang({
    file: `${k}.html`, ten: a.ten, tom: `${a.ten}: ${a.tom}`, dang: `${k}.html`, lop: k,
    than: (g) => `<section class="band hero"><div><img class="ico" src="anh/${a.icon}" alt=""><h1>${a.ten}</h1><p>${a.tom}</p><p class="act"><a class="btn" href="tai-ve.html">${DANG_KY && Object.values(TAI[k]).some(Boolean) ? `Tải bản ${a.ban}` : 'Cách cài đặt'}</a><a href="blog/${ds[0].ma}.html">Bắt đầu sử dụng</a></p><p class="os">${Object.values(a.he).map((x) => x.split('. ')[0]).join('. ')}.</p></div></section>
${TINH_NANG[k].map(([t, m, f, c, b]) => `<section class="band feat"><div><div><h2>${t}</h2><div><p>${m}</p><a href="blog/${bai(b).ma}.html">Hướng dẫn: ${bai(b).ten}</a></div></div><figure><a href="anh/${f}.webp"><img src="anh/${f}.webp" alt="${c}" loading="lazy"></a></figure></div></section>`).join('\n')}
${k === 'lop-hoc' ? `<section class="band soft"><div class="mob"><div><h2>Mang theo lớp trên điện thoại</h2><p>Bản Android có cùng tính năng, bố cục riêng cho màn hình nhỏ. Đăng nhập Google để hai máy luôn khớp nhau và mời người dạy cùng.</p><a href="blog/dung-tren-android.html">Hướng dẫn: ${bai('dung-tren-android').ten}</a></div><div class="phones"><figure><img src="anh/and-diem-danh.webp" alt="Điểm danh trên điện thoại"></figure><figure><img src="anh/and-lop.webp" alt="Danh sách lớp trên điện thoại"></figure></div></div></section>` : `<section class="band soft"><div class="two"><h2>Không kết nối Internet</h2><div><p>Câu hỏi, đáp án và đề chỉ nằm trên máy của bạn. Ứng dụng không cần tài khoản và không gửi dữ liệu đi đâu. Dữ liệu và bản sao lưu không được mã hoá, nên hãy đặt mật khẩu cho máy.</p><a href="blog/chuyen-may-de-thi.html">Hướng dẫn: ${bai('chuyen-may-de-thi').ten}</a></div></div></section>`}
<section class="band"><div><h2>Tất cả bài hướng dẫn</h2><ul class="list">${ds.map((b) => `<li><a href="blog/${b.ma}.html">${b.ten}</a><span>${b.tom}</span></li>`).join('')}</ul><p class="mute">Ảnh chụp dùng dữ liệu minh hoạ.</p></div></section>`,
  });
}

trang({
  file: 'tai-ve.html', ten: 'Tải về và cài đặt', tom: 'Tải và cài Quản lý lớp học cho Windows, macOS, Android và Quản lý đề thi cho Windows, macOS.', dang: 'tai-ve.html',
  than: () => `<section class="band intro"><div><h1>Tải về và cài đặt</h1><p>Bộ cài chỉ dành cho giảng viên Đại học Duy Tân.${!DANG_KY || Object.values(TAI).some((x) => Object.values(x).some((y) => y === '')) ? ` Những bản ghi “Chưa mở tải” sẽ có đường tải tại đây. Cần dùng sớm, bạn <a href="${LIEN_HE}">nhắn cho người phát triển</a>.` : ''}</p></div></section>
<section class="duo dl">${Object.entries(APP).map(([k, a]) => `<div class="${k}"><img class="ico" src="anh/${a.icon}" alt=""><h2>${a.ten}</h2><p>Phiên bản ${a.ban}</p><ul>${Object.keys(a.he).map((h) => `<li><span><b>${HE[h]}</b><small>${a.he[h]}</small></span>${nut(k, h)}</li>`).join('')}</ul></div>`).join('')}</section>
<section class="band soft"><div><h2 id="diem-moi">Điểm mới</h2><div class="moi">${Object.entries(MOI).map(([k, ds]) => `<div class="${k}">${ds.map(([v, y]) => `<h3>${APP[k].ten} ${v}</h3><ul>${y.map((x) => `<li>${x}</li>`).join('')}</ul>`).join('')}</div>`).join('')}</div></div></section>
<section class="band"><div><h2>Cách cài trên máy của bạn</h2><div class="tabs" id="cai">${Object.entries(CAI).map(([h, [t, n]]) => `<section id="cai-${h}"><h3>${t}</h3>${n}</section>`).join('')}</div></div></section>
<section class="band soft"><div class="two"><h2>Chuyển dữ liệu sang máy mới</h2><div><p><b>Quản lý lớp học:</b> đăng nhập Google trên cả hai máy, hoặc lưu file .qll rồi mở ở máy mới. <a href="blog/cap-nhat-danh-sach.html">Xem hướng dẫn</a></p><p><b>Quản lý đề thi:</b> bấm Sao lưu ở máy cũ và Khôi phục từ bản sao lưu ở máy mới. <a href="blog/chuyen-may-de-thi.html">Xem hướng dẫn</a></p></div></div></section>
${DANG_KY ? `<dialog id="xin" aria-labelledby="xin-ten"><form id="xin-form" data-gui="${DANG_KY}"><h2 id="xin-ten"></h2><label for="email">Email của bạn</label><input id="email" type="email" required maxlength="120" autocomplete="email" placeholder="ten@example.com"><p>Email dùng để nhận bản cập nhật tính năng mới và sửa lỗi trong tương lai</p><p id="xin-bao" role="alert"></p><div><button class="chinh">Tải về</button><button type="button" id="xin-dong">Đóng</button></div></form></dialog>` : ''}`,
});

trang({
  file: 'rieng-tu.html', ten: 'Chính sách riêng tư', tom: 'Quản lý lớp học, Quản lý đề thi và trang web này lưu dữ liệu gì, ở đâu, ai xem được.', dang: '',
  than: () => `<section class="band intro"><div><h1>Chính sách riêng tư</h1><p>Cập nhật ${NGAY}.</p></div></section>
<section class="band"><div class="read"><nav class="toc" aria-label="Trong trang này"><b>Trong trang này</b><a href="#lop-hoc">Quản lý lớp học</a><a href="#de-thi">Quản lý đề thi</a><a href="#email">Email khi tải ứng dụng</a><a href="#lien-he">Liên hệ</a></nav>
<article><h2 id="lop-hoc">Quản lý lớp học</h2>${RIENG['lop-hoc']}<h2 id="de-thi">Quản lý đề thi</h2>${RIENG['de-thi']}<h2 id="email">Email khi tải ứng dụng</h2>${RIENG.email}<h2 id="lien-he">Liên hệ</h2><p>Gửi câu hỏi tại <a href="${LIEN_HE}">trang góp ý trên GitHub</a>. Trang đó công khai, bạn đừng gửi thông tin sinh viên hay nội dung đề thi.</p></article></div></section>`,
});

trang({
  file: 'blog/index.html', ten: 'Blog hướng dẫn', tom: 'Hướng dẫn chi tiết từng tính năng của Quản lý lớp học và Quản lý đề thi, tìm theo từ khoá hoặc lọc theo ứng dụng.', dang: 'blog/index.html',
  than: (g) => `<section class="band intro"><div><h1>Blog hướng dẫn</h1><p>Mỗi bài đi hết một tính năng, có ảnh màn hình và từng bước làm.</p>
<div class="find"><input id="tim" type="search" placeholder="Tìm bài, ví dụ: sổ đầu bài" aria-label="Tìm bài hướng dẫn"><div role="group" aria-label="Lọc theo ứng dụng"><button data-loc="" aria-pressed="true">Tất cả</button><button data-loc="lop-hoc" aria-pressed="false">Quản lý lớp học</button><button data-loc="de-thi" aria-pressed="false">Quản lý đề thi</button></div></div></div></section>
<section class="band"><div>${Object.keys(APP).map((k) => `<div class="group"><h2>${APP[k].ten}</h2><div class="posts">${BAI.filter((b) => b.app === k).map((b) => the(b, g)).join('')}</div></div>`).join('')}<p id="trong" hidden>Không có bài nào khớp. Thử từ khoá ngắn hơn, ví dụ “điểm” hoặc “Word”.</p></div></section>`,
});

for (const b of BAI) {
  const a = APP[b.app], ds = BAI.filter((x) => x.app === b.app), i = ds.indexOf(b);
  trang({
    file: `blog/${b.ma}.html`, ten: b.ten, tom: b.tom, dang: 'blog/index.html', lop: b.app + ' art',
    than: (g) => `<section class="band hero"><div><p class="crumb"><a href="index.html">Blog hướng dẫn</a> / <a href="index.html#${b.app}">${a.ten}</a></p><h1>${b.ten}</h1><p>${b.tom}</p><p class="os">Đọc ${phut(b)} phút. Cập nhật ${NGAY}, theo bản ${a.ban}.</p></div></section>
<section class="band"><div class="read"><nav class="toc" aria-label="Trong bài này"><b>Trong bài này</b>${b.phan.map(([t]) => `<a href="#${neo(t)}">${t}</a>`).join('')}</nav>
<article>${b.phan.map(([t, n]) => `<h2 id="${neo(t)}">${t}</h2>${n}`).join('\n')}<p class="mute">Ảnh chụp dùng dữ liệu minh hoạ. Làm theo mà chưa được, bạn <a href="${LIEN_HE}">báo lỗi tại đây</a>.</p>
<p class="pn">${i ? `<a href="${ds[i - 1].ma}.html"><small>Bài trước</small>${ds[i - 1].ten}</a>` : '<span></span>'}${ds[i + 1] ? `<a href="${ds[i + 1].ma}.html"><small>Bài tiếp theo</small>${ds[i + 1].ten}</a>` : ''}</p></article></div></section>
<section class="band soft"><div><h2>Đọc thêm</h2><div class="posts">${b.tiep.map((m) => the(bai(m), g)).join('')}</div></div></section>`,
  });
}
// Dữ liệu tìm kiếm: mỗi mục trong bài là một kết quả riêng, để bấm vào là tới đúng chỗ
const chu = (s) => s.replace(/<figure>.*?<\/figure>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+([.,:;])/g, '$1').replace(/\s+/g, ' ').trim();
const muc = [
  ...BAI.flatMap((b) => [{ u: `blog/${b.ma}.html`, t: b.ten, c: b.app, n: b.nhom, x: b.tom, b: 1 },
    ...b.phan.map(([t, n]) => ({ u: `blog/${b.ma}.html#${neo(t)}`, t, c: b.app, n: b.ten, x: chu(n) }))]),
  ...Object.entries(CAI).map(([h, [t, n]]) => ({ u: `tai-ve.html#cai-${h}`, t: `Cài đặt trên ${t}`, c: '', n: 'Tải về và cài đặt', x: chu(n) })),
  ...Object.entries(MOI).flatMap(([k, ds]) => ds.map(([v, y]) => ({ u: 'tai-ve.html#diem-moi', t: `Điểm mới của bản ${v}`, c: k, n: 'Tải về và cài đặt', x: y.join(' ') }))),
  ...HOI.map(([t, n]) => ({ u: `index.html#${neo(t)}`, t, c: '', n: 'Câu hỏi thường gặp', x: chu(n) })),
].map((m) => {
  const co = ` ${neo(`${m.t} ${m.x}`)}-`;
  const k = DONG_NGHIA.filter((d) => d.some((w) => co.includes(`-${neo(w)}-`) || co.startsWith(` ${neo(w)}-`))).flat();
  return k.length ? { ...m, k: k.join(' ') } : m;
});
writeFileSync('tim-kiem.js', `// Tạo tự động từ noi-dung.mjs, không sửa tay\nwindow.TIM = {\n  goc: document.currentScript.dataset.goc,\n  app: ${JSON.stringify(Object.fromEntries(Object.entries(APP).map(([k, a]) => [k, a.ten])))},\n  nhieu: ${JSON.stringify(TIM_NHIEU)},\n  muc: [\n${muc.map((m) => '    ' + JSON.stringify(m)).join(',\n')},\n  ],\n};\n`);
console.log(`Đã dựng ${5 + 1 + BAI.length} trang.`);

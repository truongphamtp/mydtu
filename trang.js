{
  // Blog: tìm không cần dấu và lọc theo ứng dụng
  const tim = document.getElementById('tim');
  if (tim) {
    const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
    const nut = [...document.querySelectorAll('[data-loc]')];
    let app = '';
    const ve = () => {
      const q = plain(tim.value).split(/[^a-z0-9]+/).filter(Boolean);
      let n = 0;
      for (const g of document.querySelectorAll('.group')) {
        let c = 0;
        for (const p of g.querySelectorAll('.post')) {
          p.hidden = !((!app || p.dataset.app === app) && q.every((x) => p.dataset.tim.includes(x)));
          if (!p.hidden) c++;
        }
        g.hidden = !c; n += c;
      }
      nut.forEach((b) => b.setAttribute('aria-pressed', b.dataset.loc === app));
      document.getElementById('trong').hidden = n > 0;
    };
    const tuHash = () => { const h = location.hash.slice(1); app = nut.some((b) => b.dataset.loc === h) ? h : ''; ve(); };
    nut.forEach((b) => b.addEventListener('click', () => { app = b.dataset.loc; ve(); }));
    tim.addEventListener('input', ve);
    addEventListener('hashchange', tuHash);
    tuHash();
  }
  // Tải về: đưa hướng dẫn cài của máy đang dùng lên đầu
  const cai = document.getElementById('cai');
  if (cai) {
    const u = navigator.userAgent, h = /Android/.test(u) ? 'android' : /Macintosh/.test(u) ? 'macos' : /Windows/.test(u) ? 'windows' : '';
    const s = h && document.getElementById('cai-' + h);
    if (s) { cai.prepend(s); s.classList.add('mine'); }
  }
}
{
  // Khung tìm tính năng: mở bằng nút, phím / hoặc Ctrl K (Mac: Command K)
  const hop = document.getElementById('hop'), hoi = document.getElementById('hoi'), kq = document.getElementById('kq'), bao = document.getElementById('bao');
  const { goc, app, nhieu, muc } = window.TIM;
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
  const gon = (s) => ' ' + plain(s).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const BO = new Set('cach lam sao the nao de cho toi muon co duoc khong la va o tren nhu bang'.split(' '));
  const ds = muc.map((m) => ({ ...m, pt: gon(m.t), pn: gon(m.n), px: gon(m.x), pk: gon(m.k || '') }));
  let chon = 0;

  const tim = (q) => {
    const ca = gon(q).trim(), du = ca.split(' ').filter(Boolean), chinh = du.filter((w) => !BO.has(w)), tu = chinh.length ? chinh : du;
    const cham = ds.map((m) => {
      let d = 0, n = 0;
      for (const w of tu) {
        const x = ' ' + w + (w === du[du.length - 1] ? '' : ' '), v = m.pt.includes(x) ? 10 : m.pk.includes(x) ? 4 : m.px.includes(x) ? 3 : m.pn.includes(x) ? 2 : 0;
        if (v) { d += v; n++; }
      }
      const cum = ' ' + ca;
      if (tu.length && m.pt.includes(cum)) d += 20; else if (m.pk.includes(cum)) d += 9; else if (m.px.includes(cum)) d += 12;
      return { m, d: d + (m.b ? 1 : 0), n };
    });
    // Ưu tiên mục chứa đủ mọi từ; không có thì lấy mục khớp nhiều từ nhất
    const max = Math.max(0, ...cham.map((c) => c.n));
    return { du: max === tu.length, ra: max ? cham.filter((c) => c.n === max).sort((a, b) => b.d - a.d).slice(0, 8).map((c) => c.m) : [] , tu };
  };
  // Gõ có dấu thì chỉ tô đúng chữ có dấu đó ("trộn" không tô "trong")
  const khop = (p, tu) => {
    const go = hoi.value.normalize('NFC').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => tu.includes(plain(w)));
    return go.some((w) => (plain(w) === w ? plain(p) : p.normalize('NFC').toLowerCase()).startsWith(w));
  };
  const to = (el, s, tu) => {
    // Tô từ khớp; so theo từng từ gốc nên dấu tiếng Việt vẫn giữ nguyên
    for (const p of s.split(/([\s.,:;()“”]+)/)) {
      if (p && khop(p, tu)) { const k = document.createElement('mark'); k.textContent = p; el.append(k); } else el.append(p);
    }
  };
  const doan = (s, tu) => {
    const w = s.split(' '), i = Math.max(0, w.findIndex((x) => khop(x.replace(/^[^\p{L}\p{N}]+/u, ''), tu)) - 5);
    return (i ? '… ' : '') + w.slice(i, i + 24).join(' ') + (w.length > i + 24 ? ' …' : '');
  };
  const danhDau = () => [...kq.children].forEach((a, i) => {
    a.setAttribute('aria-selected', i === chon);
    if (i === chon) { hoi.setAttribute('aria-activedescendant', a.id); a.scrollIntoView({ block: 'nearest' }); }
  });
  const ve = () => {
    kq.replaceChildren(); chon = 0; hoi.removeAttribute('aria-activedescendant');
    if (!gon(hoi.value).trim()) {
      bao.textContent = 'Hay tìm:';
      for (const t of nhieu) { const b = document.createElement('button'); b.type = 'button'; b.className = 'goi'; b.textContent = t; b.onclick = () => { hoi.value = t; ve(); hoi.focus(); }; bao.append(b); }
      return;
    }
    const { ra, du, tu } = tim(hoi.value);
    bao.textContent = !ra.length ? 'Chưa có tính năng nào khớp. Thử từ ngắn hơn, ví dụ “điểm”, “đề” hoặc “Excel”.' : du ? `${ra.length} kết quả phù hợp nhất` : 'Không có mục nào khớp đủ, đây là các mục gần nhất';
    ra.forEach((m, i) => {
      const a = document.createElement('a'), b = document.createElement('b'), n = document.createElement('small'), x = document.createElement('span');
      a.href = goc + m.u; a.id = 'kq' + i; a.className = m.c; a.setAttribute('role', 'option'); a.onclick = () => hop.close();
      to(b, m.t, tu); n.textContent = [app[m.c], m.n].filter(Boolean).join(' · '); to(x, doan(m.x, tu), tu);
      a.append(n, b, x); kq.append(a);
    });
    danhDau();
  };
  const mo = (q = '') => { hoi.value = q; ve(); if (!hop.open) hop.showModal(); hoi.focus(); };
  document.querySelectorAll('[data-mo]').forEach((b) => b.addEventListener('click', () => mo(b.dataset.mo)));
  hoi.addEventListener('input', ve);
  hoi.addEventListener('keydown', (e) => {
    const n = kq.children.length;
    if (e.isComposing) return; // đang gõ dấu bằng bộ gõ tiếng Việt
    if (n && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); chon = (chon + (e.key === 'ArrowDown' ? 1 : n - 1)) % n; danhDau(); }
    if (e.key === 'Escape') { e.preventDefault(); hop.close(); }
    if (e.key === 'Enter') { e.preventDefault(); kq.children[chon]?.click(); }
  });
  hop.addEventListener('click', (e) => { if (e.target === hop) hop.close(); });
  addEventListener('keydown', (e) => {
    const go = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !go)) { e.preventDefault(); if (!hop.open) mo(); }
  });
  // Kết quả là một câu hỏi thường gặp thì mở sẵn câu trả lời
  const moCau = () => { const d = document.getElementById(location.hash.slice(1)); if (d?.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', moCau); moCau();
}

{
  // Nhập email trước khi tải. Lưu được email rồi mới bắt đầu tải.
  const xin = document.getElementById('xin');
  if (xin) {
    const form = document.getElementById('xin-form'), email = document.getElementById('email'), bao = document.getElementById('xin-bao'), nut = form.querySelector('.chinh');
    let chon;
    const nho = (v) => { try { if (v) localStorage.setItem('email', v); return localStorage.getItem('email') || ''; } catch { return ''; } };
    document.querySelectorAll('[data-tai]').forEach((b) => b.addEventListener('click', () => {
      chon = b.dataset; bao.textContent = ''; email.value ||= nho();
      document.getElementById('xin-ten').textContent = `Tải ${window.TIM.app[chon.app]} cho ${b.textContent.replace('Tải cho ', '')}`;
      xin.showModal(); email.focus();
    }));
    document.getElementById('xin-dong').addEventListener('click', () => xin.close());
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { tai, app, he } = chon;
      nut.disabled = true; nut.textContent = 'Đang lưu…'; bao.textContent = '';
      try {
        // Gửi dạng chữ thường để Apps Script nhận được từ trang khác
        const tra = await (await fetch(form.dataset.gui, { method: 'POST', body: JSON.stringify({ email: email.value.trim(), app, he }), signal: AbortSignal.timeout(20000) })).json();
        if (tra.ok) {
          nho(email.value.trim()); xin.close();
          const a = document.createElement('a'); a.href = tai; a.download = ''; document.body.append(a); a.click(); a.remove();
        } else bao.textContent = tra.loi === 'email' ? 'Email này chưa đúng. Bạn kiểm tra lại giúp nhé.' : 'Chưa lưu được email. Bạn thử lại sau ít phút.';
      } catch { bao.textContent = 'Chưa kết nối được. Bạn kiểm tra mạng rồi bấm Tải về lần nữa.'; }
      nut.disabled = false; nut.textContent = 'Tải về';
    });
  }
}

/* KK-EDU GIA SƯ SỐ - BẢNG NHÁP dùng chung cho mọi bài kiểm tra (28/12/2026). © 2026 Nguyễn Duy Điển. Bảo lưu mọi quyền.
   Mở song song với bài thi (bên phải trên màn hình rộng, bên dưới trên điện thoại). Viết tay, tô, tẩy, kẻ hình, gõ chữ và kí hiệu toán, nhiều trang.
   Bản nháp chỉ nằm trên thiết bị (localStorage), không gửi lên máy chủ. Lưu ra ảnh PNG hoặc tệp PDF ngay trong trình duyệt, không cần thư viện ngoài.
   Dùng:  KKNhap.dat({khoa, tieuDe, cau: () => "Câu 3", de: () => "đề bài"})  rồi  KKNhap.nut() (nút nổi)  hoặc phần tử có thuộc tính data-kkn (bấm để bật, tắt).
          KKNhap.mo()  KKNhap.dong()  KKNhap.go() (đóng, bỏ nút)  KKNhap.coNoiDung()  KKNhap.luuPDF()  KKNhap.luuAnh() */
(function () {
  "use strict";
  if (window.KKNhap) return;
  var PW = 1000, PH = 1414, TOI_DA_TRANG = 20, GIU = 8;
  var MAU = [["#14213d", "Mực đen"], ["#1d5fd1", "Xanh dương"], ["#c4281c", "Đỏ"], ["#13715b", "Xanh lá"], ["#8a4fc4", "Tím"]];
  var NET = [[3, "Nét mảnh"], [5, "Nét vừa"], [9, "Nét đậm"]];
  var GIAY = [["oli", "Ô li"], ["ke", "Kẻ ngang"], ["trang", "Giấy trắng"]];
  var KI = ["√", "²", "³", "π", "≤", "≥", "≠", "≈", "±", "×", "÷", "∈", "∠", "△", "⊥", "∥", "⇒", "⇔", "∞", "°", "α", "β", "Δ", "→"];
  var C = null, N = null, R = null, el = {}, nutNoi = null, hen = 0;
  var cd = { cc: "but", mau: 0, net: 0, giay: "oli" };
  try { var cu = JSON.parse(localStorage.getItem("kkn_cd") || "null"); if (cu) { cd.mau = MAU[cu.mau] ? cu.mau : 0; cd.net = NET[cu.net] ? cu.net : 0; cd.giay = cu.giay || "oli"; cd.w = +cu.w || 0; cd.h = +cu.h || 0; } } catch (e) {}
  function luuCd() { try { localStorage.setItem("kkn_cd", JSON.stringify({ mau: cd.mau, net: cd.net, giay: cd.giay, w: cd.w || 0, h: cd.h || 0 })); } catch (e) {} }
  function svg(p) { return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; }
  var I = {
    but: '<path d="M4 20l1-4.5L16.5 4a2 2 0 0 1 3 0l.5.5a2 2 0 0 1 0 3L8.5 19z"/><path d="M14.5 6l3.5 3.5"/>', to: '<path d="M9 14l-3 3v2h4l2-2M9 14l3 3M9 14l8-9 3.5 3.5L12 17M4 21.5h16"/>',
    tay: '<path d="M8.5 19.5H20M4 14.5L13.5 5a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8L11 19.5H8.5L4 15.5a.8.8 0 0 1 0-1z"/><path d="M9 9.5l6 6"/>',
    thang: '<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.6"/><circle cx="19" cy="5" r="1.6"/>', cn: '<rect x="4" y="6" width="16" height="12" rx="1"/>', tron: '<ellipse cx="12" cy="12" rx="8.5" ry="7"/>',
    chu: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>', keo: '<path d="M8 11.5V6a1.5 1.5 0 0 1 3 0v5M11 10.500V4.700a1.500 1.500 0 0 1 3 0V11M14 11V6.200a1.500 1.500 0 0 1 3 0V14c0 4-2 6.500-5.500 6.500S7 18.500 5.500 15.500L4.300 13a1.400 1.400 0 0 1 2.400-1.400L8 13.500"/>',
    lui: '<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>', toi: '<path d="M16 5l4 4-4 4"/><path d="M20 9H10a5.500 5.500 0 0 0 0 11h3"/>', xoa: '<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"/>',
    luu: '<path d="M12 4v11M7.500 11l4.500 4.500L16.500 11M5 20h14"/>', dong: '<path d="M6 6l12 12M18 6L6 18"/>', to2: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>', truoc: '<path d="M15 5l-7 7 7 7"/>', sau: '<path d="M9 5l7 7-7 7"/>', them: '<path d="M12 5v14M5 12h14"/>',
    phong: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5M8 10.500h5M10.500 8v5"/>', thu: '<circle cx="10.500" cy="10.500" r="6"/><path d="M15 15l5 5M8 10.500h5"/>', nhap: '<rect x="4" y="3.500" width="13" height="17" rx="2"/><path d="M7.500 8h6M7.500 11.500h4"/><path d="M12.500 16.500l.6-2.600 6-6a1.400 1.400 0 0 1 2 2l-6 6z"/>'
  };
  var CC = [["but", "Bút", "Bút viết"], ["to", "Tô", "Bút dạ tô nổi"], ["tay", "Tẩy", "Tẩy"], ["thang", "Kẻ", "Kẻ đoạn thẳng"], ["cn", "Hộp", "Vẽ hình chữ nhật"], ["tron", "Tròn", "Vẽ hình tròn, elip"], ["chu", "Chữ", "Gõ chữ và kí hiệu"], ["keo", "Kéo", "Kéo trang giấy"]];

  var CSS = "#kkNhap{position:fixed;z-index:2147482000;display:flex;flex-direction:column;background:#eef3f1;color:#0f2420;font:500 14px/1.4 'Be Vietnam Pro',system-ui,'Segoe UI',Arial,sans-serif;box-shadow:0 0 0 1px #b9cdc5,0 0 34px rgba(13,47,42,.28)}" +
    "#kkNhap *{box-sizing:border-box}#kkNhap[data-vt=phai]{top:0;right:0;bottom:0;width:var(--kkn-w)}#kkNhap[data-vt=duoi]{left:0;right:0;bottom:0;height:var(--kkn-h)}#kkNhap[data-vt=het]{inset:0}" +
    "html.kkn-phai body{padding-right:var(--kkn-w)!important}html.kkn-duoi body{padding-bottom:var(--kkn-h)!important}" +
    "#kkNhap .kd{display:flex;align-items:center;gap:6px;padding:6px 8px 6px 14px;background:#0d2f2a;color:#fff;flex:none}#kkNhap .kd b{font-size:15px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#kkNhap .kd b small{font-weight:500;color:#c5dcd4;font-size:12.5px;margin-left:8px}" +
    "#kkNhap button{font:inherit;cursor:pointer;border:1px solid #c3d6cf;background:#fff;color:#0f2420;border-radius:9px;min-height:40px;min-width:40px;padding:0 8px;display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:none}" +
    "#kkNhap button:disabled{opacity:.42;cursor:default}#kkNhap button:focus-visible,#kkNhap .kc:focus-visible,#kkNhap .kv:focus-visible{outline:3px solid #f2a42c;outline-offset:1px}#kkNhap .kd button{background:transparent;border-color:rgba(255,255,255,.35);color:#fff}#kkNhap .kd .klu{background:#f2a42c;border-color:#f2a42c;color:#0d2f2a;font-weight:700;padding:0 13px}" +
    "#kkNhap .kt{display:flex;gap:5px;padding:7px 8px;overflow-x:auto;flex:none;background:#fff;border-bottom:1px solid #d3e2dc;scrollbar-width:thin}#kkNhap[data-vt=phai] .kt,#kkNhap[data-vt=het] .kt{flex-wrap:wrap}#kkNhap .kt button[aria-pressed=true]{background:#0d2f2a;color:#fff;border-color:#0d2f2a}#kkNhap .kt i{flex:none;width:1px;background:#d3e2dc;margin:4px 2px}" +
    "#kkNhap .km span{width:20px;height:20px;border-radius:50%}#kkNhap .kt .km[aria-pressed=true]{background:#fff;border:2.5px solid #0d2f2a}#kkNhap .kn span{background:currentColor;border-radius:9px;width:20px}" +
    "#kkNhap .kk{display:none;gap:4px;padding:5px 8px;overflow-x:auto;background:#fff8ea;border-bottom:1px solid #eedcb4;flex:none}#kkNhap[data-cc=chu] .kk{display:flex}#kkNhap .kk button{min-width:36px;min-height:36px;font-size:17px;padding:0 4px}" +
    "#kkNhap .kv{position:relative;flex:1;min-height:0;overflow:hidden;background:#cfdcd7}#kkNhap canvas{position:absolute;left:0;top:0;width:100%;height:100%}#kkNhap .ki{touch-action:none;cursor:crosshair}#kkNhap[data-cc=keo] .ki{cursor:grab}#kkNhap[data-cc=chu] .ki{cursor:text}" +
    "#kkNhap textarea{position:absolute;z-index:3;margin:0;padding:0 2px;border:1.5px dashed #0d785c;border-radius:4px;background:rgba(255,255,255,.88);resize:none;overflow:hidden;font-family:'Be Vietnam Pro',system-ui,Arial,sans-serif;line-height:1.35;outline:none;white-space:pre}" +
    "#kkNhap .kp{display:flex;align-items:center;gap:5px;padding:6px 8px;background:#fff;border-top:1px solid #d3e2dc;flex:none;overflow-x:auto}#kkNhap .kp>span{flex:1;min-width:92px;text-align:center;font-size:13px;color:#46605a}" +
    "#kkNhap .kc{position:absolute;z-index:4;background:transparent;touch-action:none}#kkNhap[data-vt=phai] .kc{left:-7px;top:0;bottom:0;width:14px;cursor:col-resize}#kkNhap[data-vt=duoi] .kc{left:0;right:0;top:-10px;height:20px;cursor:row-resize}#kkNhap[data-vt=het] .kc{display:none}" +
    "#kkNhap .kc::after{content:'';position:absolute;border-radius:9px;background:#f2a42c}#kkNhap[data-vt=phai] .kc::after{left:4px;top:50%;width:6px;height:54px;margin-top:-27px}#kkNhap[data-vt=duoi] .kc::after{left:50%;top:7px;height:6px;width:64px;margin-left:-32px}" +
    "#kkNhap .kb{position:absolute;right:8px;top:52px;z-index:6;background:#fff;border:1px solid #b9cdc5;border-radius:13px;box-shadow:0 14px 40px rgba(13,47,42,.3);padding:12px;display:grid;gap:7px;width:min(300px,calc(100% - 16px))}#kkNhap .kb[hidden]{display:none}#kkNhap .kb button{justify-content:flex-start;padding:7px 12px;text-align:left;line-height:1.35}#kkNhap .kb p{margin:2px 2px 0;font-size:12.5px;color:#46605a}" +
    "#kkNhap .kh{position:absolute;left:50%;bottom:62px;transform:translateX(-50%);z-index:7;background:#0d2f2a;color:#fff;border-radius:10px;padding:8px 14px;max-width:92%;font-size:13.5px}" +
    "#kkNhapNut{position:fixed;left:16px;bottom:18px;z-index:2147481000;min-height:50px;padding:0 17px;border-radius:999px;border:2px solid #f2a42c;background:#0d2f2a;color:#fff;font:700 15px 'Be Vietnam Pro',system-ui,Arial,sans-serif;display:inline-flex;align-items:center;gap:8px;cursor:pointer;box-shadow:0 8px 26px rgba(13,47,42,.35)}#kkNhapNut:focus-visible{outline:3px solid #f2a42c;outline-offset:2px}html.kkn-mo #kkNhapNut{display:none}" +
    "#kkNhap{container-type:inline-size}@container (max-width:680px){#kkNhap .kp button em{display:none}#kkNhap .kp button{padding:0 9px}}@container (max-width:535px){#kkNhap .kt button em{display:none}#kkNhap .kd b small{display:none}}" +
    "@media(max-width:560px){#kkNhap .kd b small{display:none}#kkNhap .kt button em,#kkNhap .kp button em{display:none}}#kkNhap em{font-style:normal}@media print{#kkNhap,#kkNhapNut{display:none!important}html.kkn-phai body,html.kkn-duoi body{padding:0!important}}";

  /* ---------- dữ liệu và lưu trên thiết bị ---------- */
  function trangMoi() { return { q: "", s: [] }; }
  function nap(khoa) {
    var d = null; try { d = JSON.parse(localStorage.getItem("kkn_d_" + khoa) || "null"); } catch (e) {}
    N = { khoa: khoa, p: d && Array.isArray(d.p) && d.p.length ? d.p : [trangMoi()], cur: 0, un: [], re: [] };
    N.cur = Math.min(N.p.length - 1, Math.max(0, d && d.cur || 0));
  }
  function ds() { try { return JSON.parse(localStorage.getItem("kkn_ds") || "[]"); } catch (e) { return []; } }
  function luu() {
    clearTimeout(hen); hen = 0; if (!N) return;
    var L = ds().filter(function (x) { return x !== N.khoa; }), co = coNoiDung();
    if (!co) { try { localStorage.removeItem("kkn_d_" + N.khoa); localStorage.setItem("kkn_ds", JSON.stringify(L)); } catch (e) {} return; }
    L.push(N.khoa); while (L.length > GIU) { try { localStorage.removeItem("kkn_d_" + L.shift()); } catch (e) { break; } }
    var s = JSON.stringify({ p: N.p, cur: N.cur });
    for (;;) {
      try { localStorage.setItem("kkn_d_" + N.khoa, s); localStorage.setItem("kkn_ds", JSON.stringify(L)); N.day = false; return; }
      catch (e) { if (L.length > 1) { try { localStorage.removeItem("kkn_d_" + L.shift()); } catch (e2) { return; } } else { if (!N.day) { N.day = true; bao("Bộ nhớ trình duyệt đã đầy. Hãy lưu bản nháp ra ảnh hoặc PDF."); } return; } }
    }
  }
  function henLuu() { clearTimeout(hen); hen = setTimeout(luu, 350); }
  function coNoiDung() { return !!N && N.p.some(function (p) { return p.s.length > 0; }); }
  function T() { return N.p[N.cur]; }
  function nhanCau() { try { return String(C && C.cau ? C.cau() || "" : "").slice(0, 40); } catch (e) { return ""; } }

  /* ---------- vẽ ---------- */
  function veGiay(g, W, H, k, giay) {
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); if (giay === "trang") return;
    g.lineWidth = Math.max(.5, k); var b = giay === "ke" ? 50 : 40, x, y;
    g.strokeStyle = giay === "ke" ? "#cfdff0" : "#dbe8f2"; g.beginPath();
    for (y = b; y < PH; y += b) { g.moveTo(0, y * k); g.lineTo(W, y * k); }
    if (giay === "oli") for (x = b; x < PW; x += b) { g.moveTo(x * k, 0); g.lineTo(x * k, H); }
    g.stroke();
  }
  function veNet(g, s) {     /* g đã đặt phép biến đổi về đơn vị trang */
    var d = s.d, i; g.save(); g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = s.w; g.strokeStyle = g.fillStyle = MAU[s.c] ? MAU[s.c][0] : MAU[0][0];
    if (s.t === "e") { g.globalCompositeOperation = "destination-out"; g.strokeStyle = g.fillStyle = "#000"; }
    if (s.t === "h") { g.globalAlpha = .3; g.lineCap = "butt"; }
    if (s.t === "x") { g.font = "500 " + s.w + "px 'Be Vietnam Pro',system-ui,Arial,sans-serif"; g.textBaseline = "top"; String(s.x).split("\n").forEach(function (l, j) { g.fillText(l, d[0], d[1] + s.w * .12 + j * s.w * 1.35); }); g.restore(); return; }
    g.beginPath();
    if (s.t === "l") { g.moveTo(d[0], d[1]); g.lineTo(d[2], d[3]); g.stroke(); }
    else if (s.t === "r") { g.rect(Math.min(d[0], d[2]), Math.min(d[1], d[3]), Math.abs(d[2] - d[0]), Math.abs(d[3] - d[1])); g.stroke(); }
    else if (s.t === "o") { g.ellipse((d[0] + d[2]) / 2, (d[1] + d[3]) / 2, Math.abs(d[2] - d[0]) / 2, Math.abs(d[3] - d[1]) / 2, 0, 0, Math.PI * 2); g.stroke(); }
    else if (d.length <= 2 || (d.length === 4 && d[0] === d[2] && d[1] === d[3])) { g.arc(d[0], d[1], s.w / 2, 0, Math.PI * 2); g.fill(); }
    else { g.moveTo(d[0], d[1]); for (i = 2; i < d.length - 2; i += 2) g.quadraticCurveTo(d[i], d[i + 1], (d[i] + d[i + 2]) / 2, (d[i + 1] + d[i + 3]) / 2); g.lineTo(d[d.length - 2], d[d.length - 1]); g.stroke(); }
    g.restore();
  }
  var V = { z: 1, ox: 0, oy: 0, k: 1, W: 0, H: 0, dpr: 1 }, dang = null, khung = 0;
  function kep() {
    V.k = V.W / PW * V.z; var vw = V.W / V.k, vh = V.H / V.k;
    V.ox = vw >= PW ? (PW - vw) / 2 : Math.max(0, Math.min(PW - vw, V.ox)); V.oy = vh >= PH ? 0 : Math.max(0, Math.min(PH - vh, V.oy));
  }
  function doCo() {
    if (!R) return; var r = el.kv.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return;
    V.W = r.width; V.H = r.height; V.dpr = Math.min(2.5, window.devicePixelRatio || 1);
    [el.kg, el.ki].forEach(function (c) { c.width = Math.round(V.W * V.dpr); c.height = Math.round(V.H * V.dpr); }); kep(); ve();
  }
  function dat(g) { var k = V.k * V.dpr; g.setTransform(k, 0, 0, k, -V.ox * k, -V.oy * k); }
  function ve() {
    khung = 0; if (!R || !N) return; var a = el.kg.getContext("2d"), g = el.ki.getContext("2d");
    a.setTransform(1, 0, 0, 1, 0, 0); a.fillStyle = "#cfdcd7"; a.fillRect(0, 0, el.kg.width, el.kg.height); dat(a); a.save(); a.beginPath(); a.rect(0, 0, PW, PH); a.clip(); veGiay(a, PW, PH, 1, cd.giay); a.restore();
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, el.ki.width, el.ki.height); dat(g); T().s.forEach(function (s) { veNet(g, s); }); if (dang) veNet(g, dang);
  }
  function xinVe() { if (!khung) khung = requestAnimationFrame(ve); }

  /* ---------- thao tác bút, chuột, ngón tay ---------- */
  var tro = {}, boChu = false, coBut = false, chum = null, keo = null;
  function diem(e) { var r = el.ki.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / V.k + V.ox), Math.round((e.clientY - r.top) / V.k + V.oy)]; }
  function ghi(s) { var p = T(); if (!p.q) p.q = nhanCau(); p.s.push(s); N.un.push({ i: N.cur, s: s }); if (N.un.length > 300) N.un.shift(); N.re = []; henLuu(); capNhat(); }
  function xuong(e) {
    if (e.button > 0) return; var ten = Object.keys(tro).length; tro[e.pointerId] = [e.clientX, e.clientY, e.pointerType]; if (el.kb) el.kb.hidden = true;
    if (e.pointerType === "pen") coBut = true;
    if (e.pointerType === "touch" && ten === 1) { dang = null; keo = null; var a = Object.keys(tro).map(function (k) { return tro[k]; }); chum = { d: Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), x: (a[0][0] + a[1][0]) / 2, y: (a[0][1] + a[1][1]) / 2, z: V.z }; xinVe(); return; }
    if (ten >= 1) return;
    try { el.ki.setPointerCapture(e.pointerId); } catch (x) {}
    if (o.ta) { chotChu(); if (cd.cc === "chu") { boChu = true; return; } } boChu = false;
    if (cd.cc === "keo" || (e.pointerType === "touch" && coBut)) { keo = [e.clientX, e.clientY, V.ox, V.oy]; return; }
    var p = diem(e); if (cd.cc === "chu") return;       /* ô chữ mở ở sự kiện click để bàn phím điện thoại bật lên */
    var w = NET[cd.net][0], t = { but: "p", to: "h", tay: "e", thang: "l", cn: "r", tron: "o" }[cd.cc];
    dang = { t: t, c: cd.mau, w: t === "h" ? 26 + w * 2 : t === "e" ? 22 + w * 5 : w, d: t === "l" || t === "r" || t === "o" ? [p[0], p[1], p[0], p[1]] : [p[0], p[1]] }; dang.id = e.pointerId; xinVe(); e.preventDefault();
  }
  function chay(e) {
    if (!tro[e.pointerId]) return; tro[e.pointerId] = [e.clientX, e.clientY, e.pointerType];
    if (chum) { var a = Object.keys(tro).map(function (k) { return tro[k]; }); if (a.length < 2) return; var d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), x = (a[0][0] + a[1][0]) / 2, y = (a[0][1] + a[1][1]) / 2;
      V.ox -= (x - chum.x) / V.k; V.oy -= (y - chum.y) / V.k; phong(chum.z * d / Math.max(20, chum.d), x, y); chum.x = x; chum.y = y; return; }
    if (keo) { V.ox = keo[2] - (e.clientX - keo[0]) / V.k; V.oy = keo[3] - (e.clientY - keo[1]) / V.k; kep(); xinVe(); return; }
    if (!dang || dang.id !== e.pointerId) return;
    if (dang.t === "l" || dang.t === "r" || dang.t === "o") { var q = diem(e); if (e.shiftKey) q = nan(dang, q); dang.d[2] = q[0]; dang.d[3] = q[1]; }
    else { var es = e.getCoalescedEvents ? e.getCoalescedEvents() : []; if (!es.length) es = [e]; es.forEach(function (v) { var p = diem(v), n = dang.d.length; if (Math.abs(p[0] - dang.d[n - 2]) + Math.abs(p[1] - dang.d[n - 1]) >= 2) dang.d.push(p[0], p[1]); }); }
    xinVe();
  }
  function nan(s, q) { var dx = q[0] - s.d[0], dy = q[1] - s.d[1]; if (s.t !== "l") { var m = Math.max(Math.abs(dx), Math.abs(dy)); return [s.d[0] + (dx < 0 ? -m : m), s.d[1] + (dy < 0 ? -m : m)]; } var g = Math.round(Math.atan2(dy, dx) / (Math.PI / 12)) * Math.PI / 12, r = Math.hypot(dx, dy); return [Math.round(s.d[0] + r * Math.cos(g)), Math.round(s.d[1] + r * Math.sin(g))]; }
  function len(e) {
    if (!tro[e.pointerId]) return; delete tro[e.pointerId]; if (chum) { if (!Object.keys(tro).length) chum = null; return; } keo = null;
    if (dang && dang.id === e.pointerId) { var s = dang; dang = null; delete s.id; var hinh = s.t === "l" || s.t === "r" || s.t === "o"; if (!(hinh && Math.abs(s.d[2] - s.d[0]) + Math.abs(s.d[3] - s.d[1]) < 5) && e.type !== "pointercancel") ghi(s); xinVe(); }
  }
  function phong(z, cx, cy) {
    var r = el.ki.getBoundingClientRect(); cx = cx == null ? r.width / 2 : cx - r.left; cy = cy == null ? r.height / 2 : cy - r.top;
    var x = cx / V.k + V.ox, y = cy / V.k + V.oy; V.z = Math.max(.5, Math.min(4, z)); V.k = V.W / PW * V.z; V.ox = x - cx / V.k; V.oy = y - cy / V.k; chotChu(); kep(); xinVe(); capNhat();
  }
  function lan(e) { e.preventDefault(); if (e.ctrlKey || e.metaKey) { phong(V.z * (e.deltaY < 0 ? 1.12 : .89), e.clientX, e.clientY); return; } chotChu(); V.oy += e.deltaY / V.k; V.ox += e.deltaX / V.k; kep(); xinVe(); }

  /* ---------- gõ chữ ---------- */
  var o = { ta: null, p: null };
  function datO() { if (!o.ta) return; if (o.p[1] > V.oy + V.H / V.k - 60) { V.oy = o.p[1] - V.H / V.k * .4; kep(); ve(); } var c = o.ta.style; c.left = (o.p[0] - V.ox) * V.k + "px"; c.top = (o.p[1] - V.oy) * V.k + "px"; c.fontSize = 30 * V.k + "px"; o.ta.oninput(); }
  function moChu(p) {
    var t = document.createElement("textarea"), co = 30; t.setAttribute("aria-label", "Ô gõ chữ trên bảng nháp"); t.rows = 1; t.spellcheck = false; o = { ta: t, p: p, c: cd.mau };
    t.style.cssText = "left:" + (p[0] - V.ox) * V.k + "px;top:" + (p[1] - V.oy) * V.k + "px;font-size:" + co * V.k + "px;font-weight:500;color:" + MAU[cd.mau][0] + ";width:" + 90 * V.k + "px";
    function gian() { t.style.height = "auto"; t.style.width = Math.max(90 * V.k, Math.min(t.scrollWidth + 14, V.W)) + "px"; t.style.height = t.scrollHeight + "px"; }
    t.oninput = gian; t.onkeydown = function (e) { e.stopPropagation(); if (e.key === "Escape") { chotChu(); el.ki.focus(); } }; t.onblur = function () { setTimeout(function () { if (o.ta === t && document.activeElement !== t) chotChu(); }, 120); };
    el.kv.appendChild(t); t.focus({ preventScroll: true }); gian();
  }
  function chotChu() { var t = o.ta; if (!t) return; o.ta = null; var v = t.value.replace(/\s+$/, ""); t.remove(); if (v) { ghi({ t: "x", c: o.c, w: 30, d: o.p, x: v.slice(0, 2000) }); xinVe(); } }

  /* ---------- xuất ảnh, PDF ---------- */
  function ten(duoi) { var s = String(C && C.tieuDe || "bai-thi").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60), d = new Date(); function h(n) { return String(n).padStart(2, "0"); } return "KK-EDU_Nhap_" + s + "_" + d.getFullYear() + "-" + h(d.getMonth() + 1) + "-" + h(d.getDate()) + duoi; }
  function veTrang(i) {
    var k = 1.6, dau = 74, c = document.createElement("canvas"), m = document.createElement("canvas"); c.width = m.width = PW * k; m.height = PH * k; c.height = (PH + dau) * k;
    var g = c.getContext("2d"), n = m.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.save(); g.translate(0, dau * k); veGiay(g, PW * k, PH * k, k, cd.giay); g.restore();
    n.scale(k, k); N.p[i].s.forEach(function (s) { veNet(n, s); }); g.drawImage(m, 0, dau * k);
    g.fillStyle = "#0d2f2a"; g.fillRect(0, 0, c.width, (dau - 4) * k); g.fillStyle = "#f2a42c"; g.fillRect(0, (dau - 4) * k, c.width, 4 * k); g.textBaseline = "middle"; g.fillStyle = "#fff"; g.font = "700 " + 21 * k + "px 'Be Vietnam Pro',system-ui,Arial,sans-serif";
    var t = "Bảng nháp · " + (C && C.tieuDe || "KK-EDU") + (N.p[i].q ? " · " + N.p[i].q : ""), xa = 700 * k; while (g.measureText(t).width > xa && t.length > 8) t = t.slice(0, -2) + "…"; g.fillText(t, 24 * k, 35 * k);
    g.textAlign = "right"; g.font = "500 " + 17 * k + "px 'Be Vietnam Pro',system-ui,Arial,sans-serif"; g.fillText(new Date().toLocaleDateString("vi-VN") + " · trang " + (i + 1) + "/" + N.p.length, c.width - 24 * k, 35 * k); return c;
  }
  function blobCua(c, kieu, q) { return new Promise(function (ok, hong) { c.toBlob(function (b) { b ? ok(b) : hong(new Error("blob")); }, kieu, q); }); }
  function tai(b, t) { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = t; a.style.display = "none"; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 8000); }
  function coVe() { var r = []; N.p.forEach(function (p, i) { if (p.s.length) r.push(i); }); return r; }
  function taoPDF() {        /* PDF 1.4 tối giản: mỗi trang A4 đứng chứa một ảnh JPEG */
    var ix = coVe(), te = new TextEncoder();
    return ix.reduce(function (p, i) { return p.then(function (a) { var c = veTrang(i); return blobCua(c, "image/jpeg", .9).then(function (b) { return b.arrayBuffer(); }).then(function (b) { a.push({ d: new Uint8Array(b), w: c.width, h: c.height }); return a; }); }); }, Promise.resolve([])).then(function (A) {
      var ph = [], dai = 0, off = []; function them(x) { var b = typeof x === "string" ? te.encode(x) : x; ph.push(b); dai += b.length; } function ob(n, s) { off[n] = dai; them(n + " 0 obj\n" + s + "\nendobj\n"); }
      var td = "FEFF" + Array.from("Bảng nháp KK-EDU - " + (C && C.tieuDe || "")).map(function (z) { var s = ""; for (var i = 0; i < z.length; i++) s += z.charCodeAt(i).toString(16).padStart(4, "0"); return s; }).join("").toUpperCase();
      them("%PDF-1.4\n"); them(new Uint8Array([37, 226, 227, 207, 211, 10])); ob(1, "<</Type/Catalog/Pages 2 0 R>>"); ob(2, "<</Type/Pages/Count " + A.length + "/Kids[" + A.map(function (_, i) { return (4 + i * 3) + " 0 R"; }).join(" ") + "]>>"); ob(3, "<</Title<" + td + ">/Producer(KK-EDU)>>");
      A.forEach(function (a, i) { var n = 4 + i * 3, W = 595.28, H = 841.89, k = Math.min((W - 24) / a.w, (H - 24) / a.h), w = a.w * k, h = a.h * k, s = "q " + w.toFixed(2) + " 0 0 " + h.toFixed(2) + " " + ((W - w) / 2).toFixed(2) + " " + ((H - h) / 2).toFixed(2) + " cm /A Do Q";
        ob(n, "<</Type/Page/Parent 2 0 R/MediaBox[0 0 " + W + " " + H + "]/Resources<</XObject<</A " + (n + 2) + " 0 R>>>>/Contents " + (n + 1) + " 0 R>>"); ob(n + 1, "<</Length " + s.length + ">>stream\n" + s + "\nendstream");
        off[n + 2] = dai; them((n + 2) + " 0 obj\n<</Type/XObject/Subtype/Image/Width " + a.w + "/Height " + a.h + "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + a.d.length + ">>stream\n"); them(a.d); them("\nendstream\nendobj\n"); });
      var x = dai, so = off.length; them("xref\n0 " + so + "\n0000000000 65535 f \n"); for (var j = 1; j < so; j++) them(String(off[j]).padStart(10, "0") + " 00000 n \n"); them("trailer<</Size " + so + "/Root 1 0 R/Info 3 0 R>>\nstartxref\n" + x + "\n%%EOF\n"); return new Blob(ph, { type: "application/pdf" });
    });
  }
  function san() { chotChu(); luu(); if (!coNoiDung()) { bao("Bảng nháp còn trống, chưa có gì để lưu."); return false; } return true; }
  function xong(t) { bao("Đã lưu " + t + " vào thiết bị."); return true; }
  function hong() { bao("Trình duyệt chưa lưu được tệp. Hãy thử định dạng kia."); return false; }
  function chuPhong() { try { return Promise.race([document.fonts.load("500 30px 'Be Vietnam Pro'", "Bảng nháp"), new Promise(function (r) { setTimeout(r, 1500); })]).catch(function () {}); } catch (e) { return Promise.resolve(); } }
  function luuPDF() { if (!san()) return Promise.resolve(false); return chuPhong().then(taoPDF).then(function (b) { tai(b, ten(".pdf")); return xong("tệp PDF (" + coVe().length + " trang)"); }).catch(hong); }
  function luuAnh(tat) {
    if (!san()) return Promise.resolve(false); var ix = tat ? coVe() : [T().s.length ? N.cur : coVe()[0]];
    return chuPhong().then(function () { return ix.reduce(function (p, i) { return p.then(function () { return blobCua(veTrang(i), "image/png"); }).then(function (b) { tai(b, ten("_trang-" + (i + 1) + ".png")); return new Promise(function (r) { setTimeout(r, ix.length > 1 ? 350 : 0); }); }); }, Promise.resolve()); }).then(function () { return xong(ix.length > 1 ? ix.length + " ảnh" : "ảnh trang " + (ix[0] + 1)); }).catch(hong);
  }
  function chiaSe() { if (!san()) return; chuPhong().then(taoPDF).then(function (b) { return navigator.share({ files: [new File([b], ten(".pdf"), { type: "application/pdf" })], title: "Bảng nháp KK-EDU" }); }).catch(function (e) { if (!e || e.name !== "AbortError") hong(); }); }
  function chiaDuoc() { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(["x"], "a.pdf", { type: "application/pdf" })] })); } catch (e) { return false; } }

  /* ---------- khung bảng ---------- */
  var hb = 0; function bao(t) { if (!R) return; el.kh.textContent = t; el.kh.hidden = false; clearTimeout(hb); hb = setTimeout(function () { if (el.kh) el.kh.hidden = true; }, 3600); }
  function nutB(a, ic, nhan, chu, them) { return '<button type="button" data-a="' + a + '" aria-label="' + nhan + '" title="' + nhan + '"' + (them || "") + ">" + svg(I[ic]) + (chu ? "<em>" + chu + "</em>" : "") + "</button>"; }
  function dung() {
    if (!document.getElementById("kkNhapCss")) { var st = document.createElement("style"); st.id = "kkNhapCss"; st.textContent = CSS; document.head.appendChild(st); }
    R = document.createElement("section"); R.id = "kkNhap"; R.setAttribute("role", "region"); R.setAttribute("aria-label", "Bảng nháp");
    R.innerHTML = '<div class="kc" role="separator" tabindex="0" aria-label="Kéo để đổi cỡ bảng nháp" aria-valuemin="25" aria-valuemax="75" aria-valuenow="42"></div>' +
      '<div class="kd"><b>Bảng nháp<small>chỉ lưu trên máy này</small></b><button type="button" class="klu" data-a="luu" aria-haspopup="true" aria-expanded="false" aria-label="Lưu bản nháp ra ảnh hoặc PDF">' + svg(I.luu) + "Lưu</button>" + nutB("het", "to2", "Phóng to hoặc thu nhỏ bảng nháp") + nutB("dong", "dong", "Đóng bảng nháp") + "</div>" +
      '<div class="kt" role="toolbar" aria-label="Dụng cụ nháp">' + CC.map(function (c) { return nutB("cc-" + c[0], c[0], c[2], c[1], ' aria-pressed="false"'); }).join("") + "<i></i>" +
      MAU.map(function (m, i) { return '<button type="button" class="km" data-a="mau-' + i + '" aria-label="' + m[1] + '" title="' + m[1] + '" aria-pressed="false"><span style="background:' + m[0] + '"></span></button>'; }).join("") + "<i></i>" +
      NET.map(function (n, i) { return '<button type="button" class="kn" data-a="net-' + i + '" aria-label="' + n[1] + '" title="' + n[1] + '" aria-pressed="false"><span style="height:' + n[0] + 'px"></span></button>'; }).join("") + "</div>" +
      '<div class="kk" role="toolbar" aria-label="Kí hiệu toán">' + KI.map(function (k) { return '<button type="button" data-k="' + k + '" aria-label="Chèn kí hiệu ' + k + '">' + k + "</button>"; }).join("") + "</div>" +
      '<div class="kv"><canvas class="kg" aria-hidden="true"></canvas><canvas class="ki" tabindex="0" role="img" aria-label="Trang giấy nháp. Viết, vẽ bằng chuột, bút hoặc ngón tay; chọn Chữ để gõ."></canvas></div>' +
      '<div class="kp">' + nutB("lui", "lui", "Hoàn tác") + nutB("toi", "toi", "Làm lại") + nutB("xoa", "xoa", "Xóa sạch trang này") + nutB("truoc", "truoc", "Trang nháp trước") + '<span aria-live="polite"></span>' + nutB("sau", "sau", "Trang nháp sau") + nutB("them", "them", "Thêm trang nháp", "Trang mới") + nutB("thu", "thu", "Thu nhỏ giấy") + nutB("phong", "phong", "Phóng to giấy") + '<button type="button" data-a="giay" aria-label="Đổi loại giấy">Ô li</button></div>' +
      '<div class="kb" hidden><button type="button" data-a="pdf"><span><b>Tệp PDF</b>, tất cả các trang</span></button><button type="button" data-a="anh"><span><b>Ảnh PNG</b>, trang đang mở</span></button><button type="button" data-a="anhs"><span><b>Ảnh PNG</b>, tất cả các trang</span></button>' + (chiaDuoc() ? '<button type="button" data-a="chia">Chia sẻ tệp PDF</button>' : "") + "<p>Bản nháp không gửi lên máy chủ và không tính điểm. Máy giữ lại " + GIU + " bản nháp gần nhất.</p></div>" + '<div class="kh" role="status" hidden></div>';
    document.body.appendChild(R); ["kc", "kv", "kg", "ki", "kb", "kh", "kt", "kk", "kp"].forEach(function (k) { el[k] = R.querySelector("." + k); });
    el.ki.addEventListener("pointerdown", xuong); el.ki.addEventListener("pointermove", chay); ["pointerup", "pointercancel"].forEach(function (t) { el.ki.addEventListener(t, len); }); el.ki.addEventListener("mousedown", function (e) { e.preventDefault(); if (cd.cc !== "chu") el.ki.focus({ preventScroll: true }); }); el.ki.addEventListener("click", function (e) { if (cd.cc === "chu" && !boChu && !o.ta) moChu(diem(e)); }); el.ki.addEventListener("wheel", lan, { passive: false }); el.ki.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    el.kk.addEventListener("pointerdown", function (e) { if (e.target.closest("button")) e.preventDefault(); });
    R.addEventListener("click", bam); R.addEventListener("keydown", phim); keoCo(); if (window.ResizeObserver) { el.ro = new ResizeObserver(function () { doCo(); datO(); });   /* bàn phím điện thoại bật lên cũng đổi cỡ: giữ ô đang gõ */ el.ro.observe(el.kv); }
  }
  function phim(e) {
    if (e.target.tagName === "TEXTAREA") return; var k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === "z") { e.preventDefault(); lam(e.shiftKey ? "toi" : "lui"); } else if ((e.ctrlKey || e.metaKey) && k === "y") { e.preventDefault(); lam("toi"); }
    else if (e.key === "Escape") { e.stopPropagation(); if (!el.kb.hidden) { el.kb.hidden = true; capNhat(); } else dong(); }
    else if (e.target === el.ki && /^Arrow|^Page/.test(e.key)) { e.preventDefault(); var b = e.key.indexOf("Page") === 0 ? V.H / V.k * .8 : 60; if (/Up/.test(e.key)) V.oy -= b; if (/Down/.test(e.key)) V.oy += b; if (/Left/.test(e.key)) V.ox -= b; if (/Right/.test(e.key)) V.ox += b; kep(); xinVe(); }
  }
  function bam(e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.k) { if (!o.ta) moChu([Math.round(V.ox + 60), Math.round(V.oy + 60)]); var t = o.ta; t.setRangeText(b.dataset.k, t.selectionStart, t.selectionEnd, "end"); t.oninput(); t.focus(); return; }
    lam(b.dataset.a);
  }
  function lam(a) {
    var m; if (!a) return; if (a !== "luu" && el.kb) el.kb.hidden = true; if (!/^(mau|net)-/.test(a)) chotChu();
    if ((m = /^cc-(.+)$/.exec(a))) cd.cc = m[1]; else if ((m = /^mau-(\d)$/.exec(a))) { cd.mau = +m[1]; if (cd.cc === "tay" || cd.cc === "keo") cd.cc = "but"; if (o.ta) { o.c = cd.mau; o.ta.style.color = MAU[cd.mau][0]; o.ta.focus(); } luuCd(); } else if ((m = /^net-(\d)$/.exec(a))) { cd.net = +m[1]; luuCd(); }
    else if (a === "lui") { var u = N.un.pop(); if (u) { N.cur = u.i; if (u.x) { T().s = u.x; } else { var k = T().s.lastIndexOf(u.s); if (k >= 0) T().s.splice(k, 1); } N.re.push(u); henLuu(); } }
    else if (a === "toi") { var r = N.re.pop(); if (r) { N.cur = r.i; if (r.x) T().s = []; else T().s.push(r.s); N.un.push(r); henLuu(); } }
    else if (a === "xoa") { if (T().s.length) { N.un.push({ i: N.cur, x: T().s }); N.re = []; T().s = []; henLuu(); bao("Đã xóa trang này. Bấm Hoàn tác nếu lỡ tay."); } }
    else if (a === "truoc") { if (N.cur > 0) { N.cur--; V.oy = 0; henLuu(); } } else if (a === "sau") { if (N.cur < N.p.length - 1) { N.cur++; V.oy = 0; henLuu(); } }
    else if (a === "them") { if (N.p.length >= TOI_DA_TRANG) bao("Mỗi bài thi có tối đa " + TOI_DA_TRANG + " trang nháp."); else { N.p.push(trangMoi()); N.cur = N.p.length - 1; V.oy = 0; henLuu(); } }
    else if (a === "phong" || a === "thu") { phong(V.z * (a === "phong" ? 1.25 : .8)); return; } else if (a === "giay") { var i = GIAY.findIndex(function (g) { return g[0] === cd.giay; }); cd.giay = GIAY[(i + 1) % GIAY.length][0]; luuCd(); }
    else if (a === "luu") el.kb.hidden = !el.kb.hidden; else if (a === "pdf") luuPDF(); else if (a === "anh") luuAnh(false); else if (a === "anhs") luuAnh(true); else if (a === "chia") chiaSe();
    else if (a === "het") { el.het = !el.het; boTri(); } else if (a === "dong") { dong(); return; }
    capNhat(); xinVe();
  }
  function capNhat() {
    if (!R || !N) return; R.dataset.cc = cd.cc; function pr(a, v) { var b = R.querySelector('[data-a="' + a + '"]'); if (b) b.setAttribute("aria-pressed", v ? "true" : "false"); } function kh(a, v) { R.querySelector('[data-a="' + a + '"]').disabled = v; }
    CC.forEach(function (c) { pr("cc-" + c[0], c[0] === cd.cc); }); MAU.forEach(function (_, i) { pr("mau-" + i, i === cd.mau); }); NET.forEach(function (_, i) { pr("net-" + i, i === cd.net); });
    kh("lui", !N.un.length); kh("toi", !N.re.length); kh("xoa", !T().s.length); kh("truoc", N.cur === 0); kh("sau", N.cur >= N.p.length - 1);
    el.kp.querySelector("span").textContent = "Trang " + (N.cur + 1) + "/" + N.p.length + (T().q ? " · " + T().q : ""); el.kp.querySelector('[data-a="giay"]').textContent = GIAY.filter(function (g) { return g[0] === cd.giay; }).map(function (g) { return g[1]; })[0] || "Ô li";
    R.querySelector('[data-a="luu"]').setAttribute("aria-expanded", el.kb.hidden ? "false" : "true"); document.querySelectorAll("[data-kkn]").forEach(function (b) { b.setAttribute("aria-pressed", "true"); });
  }
  function boTri() {
    if (!R) return; var W = document.documentElement.clientWidth, H = window.innerHeight, h = document.documentElement, rong = W >= 900 || (W >= 700 && W > H), vt = el.het ? "het" : rong ? "phai" : "duoi";
    var w = Math.round(Math.max(320, Math.min(W * .72, cd.w ? W * cd.w : Math.min(W * .42, 720)))), c = Math.round(Math.max(210, Math.min(H * .8, H * (cd.h || .5)))); R.dataset.vt = vt; h.style.setProperty("--kkn-w", w + "px"); h.style.setProperty("--kkn-h", c + "px");
    h.classList.add("kkn-mo"); h.classList.toggle("kkn-phai", vt === "phai"); h.classList.toggle("kkn-duoi", vt === "duoi"); h.classList.toggle("kkn-hep", vt === "phai" && W - w < 860); el.kc.setAttribute("aria-valuenow", Math.round(vt === "duoi" ? c / H * 100 : w / W * 100)); el.kc.setAttribute("aria-orientation", vt === "duoi" ? "horizontal" : "vertical"); if (!window.ResizeObserver) doCo();
  }
  function keoCo() {
    var kc = el.kc, on = false; kc.addEventListener("pointerdown", function (e) { on = true; try { kc.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    kc.addEventListener("pointermove", function (e) { if (!on) return; if (R.dataset.vt === "phai") cd.w = Math.max(.25, Math.min(.72, 1 - e.clientX / document.documentElement.clientWidth)); else cd.h = Math.max(.25, Math.min(.8, 1 - e.clientY / window.innerHeight)); boTri(); });
    ["pointerup", "pointercancel"].forEach(function (t) { kc.addEventListener(t, function () { if (on) { on = false; luuCd(); } }); });
    kc.addEventListener("keydown", function (e) { var d = { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); if (R.dataset.vt === "phai") cd.w = Math.max(.25, Math.min(.72, (cd.w || .42) + d * .04)); else cd.h = Math.max(.25, Math.min(.8, (cd.h || .5) + d * .04)); boTri(); luuCd(); });
  }
  function datCanh(c) { c = c || {}; if (N && C && c.khoa !== C.khoa) { chotChu(); luu(); N = null; } C = c; if (!N) { nap(String(c.khoa || "chung")); if (R) { V.oy = 0; capNhat(); xinVe(); } } return api; }
  function mo() { if (R) return; if (!N) nap(String(C && C.khoa || "chung")); el.het = false; dung(); V.z = document.documentElement.clientWidth < 700 ? 1.5 : 1; V.ox = V.oy = 0; boTri(); doCo(); capNhat(); chuPhong().then(xinVe); }
  function dong() {
    if (!R) return; chotChu(); luu(); if (el.ro) el.ro.disconnect(); R.remove(); R = null; el = {}; tro = {}; dang = chum = keo = null; document.documentElement.classList.remove("kkn-mo", "kkn-phai", "kkn-duoi", "kkn-hep");
    document.querySelectorAll("[data-kkn]").forEach(function (b) { b.setAttribute("aria-pressed", "false"); }); var n = document.querySelector("[data-kkn]") || nutNoi; if (n) try { n.focus({ preventScroll: true }); } catch (e) {}
  }
  function nut() { if (nutNoi && nutNoi.isConnected) return; if (!document.getElementById("kkNhapCss")) { var st = document.createElement("style"); st.id = "kkNhapCss"; st.textContent = CSS; document.head.appendChild(st); } nutNoi = document.createElement("button"); nutNoi.id = "kkNhapNut"; nutNoi.type = "button"; nutNoi.innerHTML = svg(I.nhap) + "Bảng nháp"; nutNoi.onclick = mo; document.body.appendChild(nutNoi); }
  function go() { dong(); if (nutNoi) { nutNoi.remove(); nutNoi = null; } }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-kkn]"); if (!b) return; e.preventDefault(); if (R) dong(); else mo(); });
  window.addEventListener("resize", function () { if (R) boTri(); }); window.addEventListener("pagehide", function () { if (N) { chotChu(); luu(); } }); document.addEventListener("visibilitychange", function () { if (document.hidden && N) luu(); });
  var api = { dat: datCanh, mo: mo, dong: dong, nut: nut, go: go, dangMo: function () { return !!R; }, coNoiDung: coNoiDung, luuPDF: luuPDF, luuAnh: luuAnh, _pdf: taoPDF, bieuTuong: svg(I.nhap), _trangThai: function () { return N; } };
  window.KKNhap = api;
  /* tự gắn: <script src="/kk-nhap.js" data-tu="luyen" data-td="Phòng luyện"> hiện nút nổi ngay, mỗi ngày một bản nháp */
  var cs = document.currentScript; if (cs && cs.dataset.tu) { var hn = new Date(); datCanh({ khoa: cs.dataset.tu + "-" + hn.getFullYear() + "-" + (hn.getMonth() + 1) + "-" + hn.getDate(), tieuDe: cs.dataset.td || "KK-EDU" }); nut(); }
})();

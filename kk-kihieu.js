/* KK-EDU GIA SƯ SỐ - TRÌNH BÀY KÍ HIỆU KHOA HỌC trong đề kiểm tra (28/12/2026). © 2026 Nguyễn Duy Điển. Bảo lưu mọi quyền.
   Chỉ đổi cách hiển thị: lũy thừa (10^-3), chỉ số dưới (u_(n+1), log_2 8, x1), công thức và ion (H2SO4, SO4 2-), đơn vị (m2, cm3), dấu nhân, mũi tên, dấu so sánh, căn, số pi, phân số.
   Không đổi dữ liệu, không đổi đáp án. Sách có mã lệnh (Tin học, Công nghệ thông tin...) giữ nguyên các kí hiệu có thể là mã.
   Dùng:  KKKH.dep(phần tử, mã sách)      KKKH.bien(chuỗi, mã sách) trả về chuỗi có dấu: \uE001 mũ \uE002, \uE003 chỉ số \uE004, \uE005 tử \uE006 mẫu \uE007
         KKKH.dong(chuỗi) đánh dấu chỗ xuống dòng \uE008: lời giải nhiều bước viết liền được tách mỗi bước một dòng */
(function () {
  "use strict";
  var W = typeof window !== "undefined" ? window : {}; if (W.KKKH) return;
  var M1 = "\uE001", M2 = "\uE002", D1 = "\uE003", D2 = "\uE004", P1 = "\uE005", P2 = "\uE006", P3 = "\uE007";
  var mu = function (s) { return M1 + s + M2; }, duoi = function (s) { return D1 + s + D2; };
  var KT = "He|Li|Be|Ne|Na|Mg|Al|Si|Cl|Ar|Ca|Cr|Mn|Fe|Ni|Cu|Zn|Br|Ag|Ba|Hg|Pb|Sn|Co|Au|Pt|Ti|Se|Kr|Sr|Cd|Cs|Xe|H|B|C|N|O|F|P|S|K|I|V|U|X|R|M";
  var SO = "(?:[2-9]|[1-9]\\d)?", N1 = "(?:" + KT + ")" + SO, N2 = "\\((?:" + N1 + ")+\\)" + SO, NH = "(?:" + N1 + "|" + N2 + "|\\[(?:" + N1 + "|" + N2 + ")+\\](?:(?:[2-9]|[1-9]\\d)(?![+-]))?)";
  var CTHH = new RegExp("(?<![\\p{L}_])(\\d{0,4}|[nmdM])(" + NH + "{1,16})(?![\\p{L}\\d])", "gu"), TACH = new RegExp(KT, "g");
  /* ion: chữ số đứng ngay trước dấu là điện tích với ion một nguyên tố; với NH4+, SO4 2-... chữ số thuộc công thức */
  var ION = /(?<![\p{L}\d_\-–])(\d{0,2})((?:NH4|H3O|Na|Ag|Li|Cu|Cs|Hg|H|K)\+|(?:[A-Z][a-z]?)[23][+-]|(?:NO3|NO2|HCO3|MnO4|CH3COO|HSO4|H2PO4|HSO3|AlO2|SCN|OCl|ClO|OH|CN|Cl|Br|F|I)-|(?:SO4|CO3|SO3|HPO4|Cr2O7|CrO4|S2O3|SiO3) ?2-|PO4 ?3-)(?![\p{L}\d([])/gu;
  var RIENG = /^(CO2|H2O|H2O2|O2|O3|CH4|NH3|NH4|NO2|NO3|N2O|SO2|SO3|SO4|H2S|H2SO4|HNO3|CaCO3|SiO2|Al2O3|Fe2O3|Fe3O4|C6H12O6|NaHCO3|Na2CO3|P2O5|K2O|H3PO4|TiO2|CuSO4|Ca\(OH\)2|C2H5OH|LiFePO4|MnO2|SF6|CH3OH|C2H4|CaSO4|KNO3|KH2PO4|NH4NO3|\(NH4\)2SO4)$/;
  var DON = /^(H2|N2|O2|O3|Cl2|Br2|I2|S8|P4)$/, KHONG = /^(COP|SSP|SV|NV|SN|HK|PC|CN|CK|KC|KH|BK|SK|CP|IP|HS|VN|UN|SP|PV|KV|HP)\d+$|^H\dN\d$/;
  function congThuc(s, hoa, HOA, e, ion) {
    if (ion) s = s.replace(ION, function (y, he, x) {
      var m = /^([A-Z][a-z]?)([23][+-])$/.exec(x); if (m) return he + m[1] + mu(m[2]);
      m = /^(.*?) ?(\d?[+-])$/.exec(/^(SO4|CO3|SO3|HPO4|Cr2O7|CrO4|S2O3|SiO3|PO4)/.test(x) ? x : x.replace(/([+-])$/, " $1")); return he + m[1].replace(/\d+/g, duoi) + mu(m[2]);
    });
    if (e) s = s.replace(/(?<![\p{L}\d])([1-7][spdf])(\d{1,2})(?![\p{L}\d])/gu, function (x, o, n) { return o + mu(n); });
    /* công thức chung CnH2n+2, CxHyOz, oxide NOx, polymer (...)n */
    if (hoa) s = s.replace(/(?<![\p{L}])C([nmx])H(2?[nmy](?:[+\-]\d)?)(Oz(?![\p{L}\d]))?/gu, function (x, a, b, z) { return "C" + duoi(a) + "H" + duoi(b) + (z ? "O" + duoi("z") : ""); }).replace(/(?<![\p{L}\d])([NS]O)x(?![\p{L}\d])/gu, function (x, a) { return a + duoi("x"); });
    if (HOA) s = s.replace(/(\((?:[^()]|\([^()]*\))*[A-Z](?:[^()]|\([^()]*\))*\))n(?![\p{L}\d(])/gu, function (x, a) { return a + duoi("n"); });
    s = s.replace(CTHH, function (x, he, ct) {
      if (!/\d/.test(ct)) return x; var t = ct.replace(/^[([]|[)\]]$/g, ""), nt = {}, n = 0; (ct.match(TACH) || []).forEach(function (k) { if (!nt[k]) { nt[k] = 1; n++; } });
      if (KHONG.test(ct)) return x; if (hoa ? !(n > 1 || DON.test(t) || (HOA && t === "F2")) : !(RIENG.test(ct) || RIENG.test(t))) return x;
      return he + ct.replace(/\d+/g, duoi);
    });
    return hoa ? s.replace(/\](\d?[+-])(?![\p{L}\d([])/gu, function (x, d) { return "]" + mu(d); }) : s;
  }
  var TRONG = "(?:[^()]|\\((?:[^()]|\\([^()]*\\))*\\))*";
  var MU = new RegExp("(?<=[\\p{L}\\d)\\]²³'|‖%∞" + D2 + M2 + "])\\^(?:(-?)\\((" + TRONG + ")\\)|(\\d*[+-](?![\\p{L}\\d(√])|-?\\d+(?:,\\d+)?|√\\d+|-?p(?:H|OH|K[ab])|-?[\\p{L}∞](?![\\p{L}])|\\*))", "gu");
  function luyThua(s) { return s.replace(MU, function (x, am, ng, k) { return mu(ng !== undefined ? (am ? "-(" + luyThua(ng) + ")" : luyThua(ng)) : k); }); }
  var HL = { sigma: "σ", alpha: "α", beta: "β", theta: "θ", lambda: "λ", omega: "ω", gamma: "γ", epsilon: "ε", delta: "δ" }, CS = /(?<![\p{L}_])(log|lim|max|min|sum|sigma|alpha|beta|theta|lambda|omega|gamma|epsilon|delta|[A-Z]{3,4}|[∑Σ∫∏]|[A-Za-zα-ωΑ-ΩΔ∆][A-Za-z]?|(?<=[)\]]))_(?:\(([^()]*)\)|\{([^{}]*)\}|(\d+(?:,\d+)?|[A-Z]{1,4}|[\p{L}\d∞]{1,4})(?![\p{L}\d_]))/gu;
  var TS = "[\\p{L}]\\d|\\d|(?<![\\p{L}])[A-Z]{1,3}|[)%²³°π]|" + M2 + "|" + D2 + "|" + P3, NHAN = new RegExp("(" + TS + ") x (?=\\d|\\(|√|π|căn|sin|cos|tan|cot|log|ln|[A-Za-z]\\d|[A-Za-zα-ω](?:\\s*[=+\\-:/.,;)×²³^" + M1 + D1 + "]| x |\\s*$))", "gu");
  /* phân số đứng: chỉ ở môn Toán; bỏ qua ngày tháng, số trong lũy thừa; √3/2 là (√3)/2 */
  var PS = /(?<![\p{L}\d/,.√\uE003-\uE007]|\d )(√\d{1,3}|\d{1,3}(?: \d{3})+|\d{1,4})\/(\d{1,3}(?: \d{3})+(?!\d)|\d{1,4})(?![\p{L}\d/]|[,.]\d)/gu, NGAY = /(ngày|tháng|mùng|lễ|sáng|chiều|tối|hôm|dịp|đến|từ|kỉ niệm|quốc khánh)\s*$/iu;
  /* "x" giữa chữ và số, giữa hai đại lượng: là phép nhân, trừ khi trong câu x là ẩn số */
  function chiSo(s) { return s.replace(CS, function (x, c, a, b, d) { return (HL[c] || c) + duoi(a !== undefined ? chiSo(a) : b !== undefined ? chiSo(b) : d.replace(/^([A-Z][A-Za-z]*)([2-9])$/, function (y, k, n) { return k + duoi(n); })); }); }
  var AN = /(?<![\p{L}])x ?[=+\-:<>≤≥≠→,.;?)²³^]|(?:tìm|gọi|ẩn|biến|theo|trục|tại|biết|nghiệm|của|số|giá trị|nếu|với|khi|là|và|bình phương) x(?![\p{L}])|(?<![\p{L}])x (?:và|hoặc|hay|ở|từ|bằng|là|thì|để|nên|khi|có|được|theo|với|trong|tại|thỏa|sao|mà|thuộc|tiến|y|z|lớn|nhỏ|nguyên|dương|âm)(?![\p{L}])/iu;
  function nhanChu(s, ca) { s = s.replace(/([\p{L}%)'´²³\uE002\uE004]) x (?=\d)/gu, function (x, a, o) { return /(?:^|[^\p{L}])(?:tìm|biết|của|theo|nếu|với|khi|là|số|ẩn|gọi|và|hoặc|hay|trục|biến|cho|tại|trị|nhân|chia)$/iu.test(s.slice(Math.max(0, o - 6), o + 1)) ? x : a + " × "; }); return ca && !AN.test(s) ? s.replace(/([\p{L}%)'\d]) x (?=[\p{L}(])/gu, "$1 × ") : s; }
  function phanSo(s) {
    return s.split(/(\uE001[^\uE001\uE002]*\uE002)/).map(function (doan, i) { return i % 2 ? doan : doan.replace(PS, function (x, a, b, o) { return NGAY.test(doan.slice(Math.max(0, o - 14), o)) || !+b.replace(/ /g, "") || /^0\d/.test(a) || (+a > 12 && +b <= 12 && /ngày|lễ/i.test(s)) ? x : P1 + a + P2 + b + P3; }); }).join("");
  }
  function chiSoChu(s, re) { return s.replace(re, function (x, he, cum) { return he + cum.replace(/([A-Za-zα-ωθλ])(\d{1,2})/g, function (y, c, n) { return c + duoi(n); }); }); }
  var THUONG = /(?<![\p{L}\d_])(\d{0,3})((?:[a-wyzα-ω]\d{1,2}){1,4}|x\d{1,2}(?![.,]\d))(?=[xyz]?(?![\p{L}\d]))/gu, HOAD = /(?<![\p{L}\d_])(\d{0,3})((?:[A-Za-wyz][0-4]){2,4}|[ACDEFGHIJLMNPQRSTUVW][0-4])(?=[xyz]?(?![\p{L}\d]))/gu, HOAT = /(?<![\p{L}\d_])(\d{0,3})((?:[FMNPQSV][0-2]|Q3){1,4})(?![\p{L}\d])/gu;
  function bien(s, ma) {
    s = String(s); ma = ma || ""; if (!/[\^_\d]|->|=>|<=|>=|!=|<-|căn|pi| x /.test(s) || /\b(Ellipse|Circle|Hyperbola|Parabola|Segment|Polygon|Slider|Sequence|SUM|AVERAGE|COUNTIFS?|IF|print|range)\(/.test(s)) return s;
    var LENH = /-TIN-|^DH-IT|^QT-DH-(AI|KHDL)|^QT-THS-(ML|CS)/.test(ma), HOA = /-HOA-/.test(ma), hoa = HOA || /KHTN|PT-SINH|^TH-KH-|^NCQ-(CS|PT)|^NC-(CS|PT)|^DH-(MT|NL|SS|TN|SK)$/.test(ma), TOAN = /-TOAN-/.test(ma);
    var CT = !LENH && !/-(TV|NV|TA|LS|DL|AN|MT|GDCD|GDTC|HDTN|DD|LSDL|QPAN|KTPL)-/.test(ma);
    s = s.replace(/(?<![\p{L}\d])PM ?(2[.,]5|10)(?![\d.,]\d)/gu, function (x, n) { return "PM" + duoi(n); });   /* bụi mịn PM2.5, PM10 */
    if (/\dx\d/.test(s) && !/(?<![\p{L}\d])x\d/u.test(s)) s = s.replace(/(?<![\p{L}\d.,])(\d{1,4}(?:,\d+)?)x(?=\d)/gu, function (x, a) { return a === "0" ? x : a + "×"; });   /* bảng 2x2, 6x4 + 8x9: phép nhân hoặc cỡ bảng; có x1, x2 đứng riêng thì là ẩn số */
    if (!LENH) s = s.replace(/(?<![\p{L}\d])([tT])1\/2(?![\d\/])/gu, function (x, t) { return t + duoi("1/2"); });   /* chu kì bán rã */
    if (/(?<![\p{L}\d])1s[12](?![\p{L}\d])/u.test(s)) s = s.replace(/(?<![\p{L}\d])([1-7][spdf])(\d{1,2})(?![\p{L}\d])/gu, function (x, a, n) { return a + mu(n); });   /* cấu hình electron */
    if (/\d/.test(s)) s = congThuc(s, hoa, HOA, HOA || ma === "DH-TN" || /\[(?:Ar|Ne|He|Kr)\]/.test(s), hoa || /^PT-CN|^DH-(CNKT|SXCB|KT)$/.test(ma));
    if (s.indexOf("^") > 0 && !/(^|[\s"“'(:])=[A-Z(\d]/.test(s)) s = luyThua(s);
    if (s.indexOf("_") > 0) s = LENH ? s.replace(/(?<![\p{L}_])log_(\d+)(?![\p{L}\d_])/gu, function (x, n) { return "log" + duoi(n); }).replace(/(?<![\p{L}\d_])([A-Z])_(\d+)(?![\p{L}\d_])/gu, function (x, c, n) { return c + duoi(n); }) : chiSo(s);
    s = s.replace(/(?<![\p{L}\d_])(km|hm|dam|dm|cm|mm|μm|µm|nm)([23])(?![\p{L}\d])/gu, function (x, d, n) { return d + mu(n); }).replace(/\/(s2|m2|m3)(?![\p{L}\d])/gu, function (x, d) { return "/" + d[0] + mu(d[1]); });
    if (/(?<![\p{L}\d_])m[23](?![\p{L}\d])/u.test(s) && !/(?<![\p{L}\d])m1(?![\p{L}\d])/u.test(s)) s = s.replace(/(?<![\p{L}\d_])m([23])(?![\p{L}\d])(?! *=)/gu, function (x, n) { return "m" + mu(n); });
    s = s.replace(LENH ? /(\d|\)) x (?=\d)/g : NHAN, "$1 × "); s = s.replace(/(?<![\p{L}])((?:AA|Aa|aa|BB|Bb|bb|DD|Dd|dd){1,3}) x (?=AA|Aa|aa|BB|Bb|bb|DD|Dd|dd)/gu, "$1 × "); if (/ x /.test(s) && !/-TA-/.test(ma)) s = nhanChu(s, !LENH && !/^(CS|PT)-TOAN|^DH-(TK|KT|TN)$|^QT-(DH-(GT|DS|XS)|TS-BY)/.test(ma)); if (CT) s = s.replace(/(?<![\p{L}])([A-Za-z]) x (?=[A-Za-z](?![\p{L}]))/gu, "$1 × ");
    if (!/\bdef |[;{}]\s*$/.test(s)) s = (/<-(?!>)/.test(s) && /[^<]->/.test(s) ? s.replace(/<-(?!>)/g, "←") : s).replace(/<->/g, "↔").replace(/(?<![\-<])->/g, "→");
    if (!LENH) s = s.replace(/<=>/g, "⇔").replace(/(?<![<>=!])=>/g, "⇒").replace(/([\p{L}\d)\]²³%\uE002\uE004\uE007]) ?(<=|>=|!=) ?(?=-?[\d(√]|căn|-?[A-Za-zα-ω][\d\w]?(?![\p{L}]))/gu, function (x, a, d) { return a + " " + { "<=": "≤", ">=": "≥", "!=": "≠" }[d] + " "; });
    s = s.replace(/(?<![\p{L}])((?:\d|[a-z])?)căn\(/gu, "$1√(");
    if (CT) {
      if (/-TOAN-|-LI-|^NC|^DH-(TK|KT|SS|TN|XH)$/.test(ma)) s = s.replace(/(^|[^\p{L}\d]|\d )(?<!(?:một|hai|ba|mỗi|các|những|nhiều|số) )căn (?=\d+(?! ?(?:m|hộ|nhà|phòng|\d)))/gu, function (x, a) { return (/\d /.test(a) ? a[0] : a) + "√"; });
      s = s.replace(/([=(+\-:×·*/] ?|\d)căn (?=\d)/g, "$1√");
      if (!/^NC-PT-10$|SINH|HOA/.test(ma)) s = s.replace(/(?<![\p{L}\-])(\d{0,2} ?)pi(?![\p{L}\-])/gu, "$1π");
      if (/-(TOAN|LI|HOA|KHTN)-|^NC-(CS|PT|DH|THS)|^NCQ-(CS|PT)|^DH-(TK|TN|KT|KTXD|MT)$|^QT-DH-(DS|GT)|^PT-CN/.test(ma)) s = chiSoChu(s, THUONG);
      if (/-(KHTN|LI)-/.test(ma)) s = s.replace(/(?<![\p{L}\d])igh(?![\p{L}\d])/gu, "i" + duoi("gh"));   /* góc tới hạn */
      if (/-(KHTN|HOA)-/.test(ma)) s = s.replace(/(?<![\p{L}\d])m(ct|dd|dm)(?![\p{L}\d])/gu, function (x, d) { return "m" + duoi(d); }).replace(/(?<![\p{L}\d])CM(?= ?[=×.])/g, "C" + duoi("M"));   /* khối lượng chất tan, dung dịch; nồng độ mol */
      if (HOA) s = s.replace(/(?<![\p{L}\d_])(p?)K(C|a|b|w|sp)(?![\p{L}\d_])/gu, function (x, p, d) { return p + "K" + duoi(d); });   /* hằng số cân bằng, hằng số acid, base */
      if (TOAN) s = chiSoChu(s, HOAT); else if (/-(LI|HOA|KHTN|SINH)-|^NCQ-(CS|PT)|^NC-(CS|PT|DH|THS|TS)|^DH-(TN|KT|SS|TK|XH|MT)$|^QT-DH-XS|^THS-|^TS-NL/.test(ma)) s = /giấy|(?:khổ|cỡ|poster|áp phích|bản đồ|tờ|trang|in|trên|bảng|một|hai|hồ sơ) A[0-5](?![\p{L}\d])|(?:phage|virus|tế bào) T\d/iu.test(s) || (/(?<![\p{L}\d])A[3-6](?![\p{L}\d])/u.test(s) && !/(?<![\p{L}\d])A[12](?![\p{L}\d])/u.test(s)) ? s : chiSoChu(s, HOAD);   /* A0 đến A6 là khổ giấy, phage T4 là tên gọi */
    }
    return TOAN || /^NCQ-TH|^NC-(TH|CS)/.test(ma) ? phanSo(s) : s;
  }
  /* ---------- phần tử trên trang ---------- */
  var CSS = ".kkh-m,.kkh-d{font-size:.74em;line-height:0;position:relative;vertical-align:baseline}.kkh-m{top:-.45em}.kkh-d{top:.22em}.kkh-ps{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.2;margin:0 3px;font-size:.92em}.kkh-ps>span:first-child{border-bottom:1.5px solid currentColor;padding:0 4px 1px}.kkh-ps>span:last-child{padding:1px 4px 0}";
  /* không đụng: ô nhập, mã lệnh, bài viết của người học, số câu, điểm, nhãn nút */
  var BOQUA = "textarea,script,style,svg,code,pre,option,input,.kkh-ps,.kkh-m,.kkh-d,[data-nguyen],.qhead,.qnav,.lv,.badge,.eyebrow,.mrow,.num small,.fld label,.kt-v,.kt-bai,.kt-dan,.kt-pt,.kt-mh,.kt-tong,.kt-vb,.kt-2";
  function css() { if (!document.getElementById("kkKhCss")) { var s = document.createElement("style"); s.id = "kkKhCss"; s.textContent = CSS; document.head.appendChild(s); } }
  /* lời giải nhiều bước viết liền: mỗi bước một dòng; ngắt dòng có sẵn trong dữ liệu cũng hiện ra */
  var XD = "\uE008", SAU = /([.!?…)"”]) +(?=(?:Đáp án(?: đúng)?(?: là)?|Đáp số|Thứ tự đúng|Vậy chọn|Vậy đáp án đúng là|Lưu ý|Chú ý|Lỗi hay gặp|Vì sao sai|Sai thường gặp|Sai phổ biến|Các (?:lựa chọn|đáp án)(?: khác| còn lại)? sai|Kiểm tra(?: lại)?|Thử lại|Cách khác|Nhận xét|Kết luận|Bé nhớ) ?:)/g;
  function dong(s) {
    if ((s.match(/Bước \d{1,2} ?:/g) || []).length > 1) s = s.replace(/(\S)\s+(?=Bước \d{1,2} ?:)/g, "$1" + XD).replace(SAU, "$1" + XD);
    return s.indexOf("\n") > 0 ? s.replace(/(\S)\n+(?=\S)/g, "$1" + XD) : s;
  }
  function nut(s) {
    var goc = document.createDocumentFragment(), ds = [goc], t = "", i, c, e; var xa = function () { if (t) { ds[ds.length - 1].appendChild(document.createTextNode(t)); t = ""; } };
    for (i = 0; i < s.length; i++) {
      c = s[i];
      if (c === M1 || c === D1) { xa(); e = document.createElement(c === M1 ? "sup" : "sub"); e.className = c === M1 ? "kkh-m" : "kkh-d"; ds[ds.length - 1].appendChild(e); ds.push(e); }
      else if (c === M2 || c === D2) { xa(); if (ds.length > 1) ds.pop(); }
      else if (c === XD) { xa(); ds[ds.length - 1].appendChild(document.createElement("br")); }
      else if (c === P1) { xa(); var a = s.indexOf(P2, i), b = s.indexOf(P3, i), tu = s.slice(i + 1, a), mau = s.slice(a + 1, b); e = document.createElement("span"); e.className = "kkh-ps"; e.setAttribute("role", "img"); e.setAttribute("aria-label", tu + " phần " + mau); [tu, mau].forEach(function (x) { var y = document.createElement("span"); y.textContent = x; e.appendChild(y); }); ds[ds.length - 1].appendChild(e); i = b; }
      else t += c;
    }
    xa(); return goc;
  }
  function dep(goc, ma) {
    if (!goc || !document.createTreeWalker) return goc; css();
    var w = document.createTreeWalker(goc, 4, { acceptNode: function (n) { var p = n.parentElement; return p && !p.closest(BOQUA) && n.nodeValue.trim().length > 1 ? 1 : 2; } }), L = [], n;
    while ((n = w.nextNode())) L.push(n);
    L.forEach(function (x) { try { var s = x.nodeValue, r = dong(bien(s, ma)); if (r !== s) x.parentNode.replaceChild(nut(r), x); } catch (e) {} });
    return goc;
  }
  /* theo dõi một vùng: nội dung vẽ lại lúc nào cũng được trình bày; ma là mã sách hoặc hàm trả về mã sách */
  function theoDoi(goc, ma) {
    if (!goc) return; var lay = typeof ma === "function" ? ma : function () { return ma; }; if (goc._kkh) goc._kkh.disconnect(); dep(goc, lay());
    if (W.MutationObserver) { goc._kkh = new MutationObserver(function (R) { R.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1) dep(n, lay()); else if (n.nodeType === 3 && n.parentNode) dep(n.parentNode, lay()); }); }); }); goc._kkh.observe(goc, { childList: true, subtree: true }); }
  }
  W.KKKH = { dep: dep, bien: bien, dong: dong, theoDoi: theoDoi }; if (typeof module !== "undefined" && module.exports) module.exports = { bien: bien, dong: dong };
})();

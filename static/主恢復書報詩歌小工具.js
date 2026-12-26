// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-red; icon-glyph: music;

/**
 * 主恢復書報繁體閱讀器 — iPhone / iPad 「詩歌點播＋原位歌詞」桌面小工具 (Scriptable)
 * 支援：
 *  1) 桌面直接顯示詩歌數字點播盤 或 當前點選詩歌嘅完整分節歌詞（免開主閱讀器 App！）
 *  2) 點擊數字鍵即開小工具專屬輕量選詩＋歌詞卡，撳完號碼即刻原位睇晒全首歌詞（繁體／中英對照／字體放大縮小），並同步到桌面小工具
 *  3) 支援全 11 本詩歌（5,634 首）自動快取至本機離線閱讀；只有主動點「🎹 琴譜／伴奏↗」先會開啟主閱讀器
 */

const SCRIPT_NAME = Script.name() || "主恢復書報詩歌小工具";
const STATE_FILE = "ministry_hymn_widget_state_v2.json";
const PWA_BASE_URL = "https://calebcc96.github.io/ministry-reader-pro/";

const BOOKS = [
  { id: "da",  short: "大本", full: "大本詩歌 (786首)",    sampleCode: "447" },
  { id: "bu",  short: "補充", full: "補充本詩歌 (638首)",  sampleCode: "25" },
  { id: "en",  short: "英文", full: "英文 Hymns (1348首)", sampleCode: "608" },
  { id: "xin", short: "新歌", full: "新歌頌詠 (166首)",    sampleCode: "1" },
  { id: "er",  short: "兒童", full: "兒童詩歌 (169首)",    sampleCode: "1" },
  { id: "csr", short: "新詩", full: "新詩歌本 (434首)",    sampleCode: "1" },
  { id: "ns",  short: "NS",   full: "New Songs (797首)",   sampleCode: "1" },
  { id: "nt",  short: "NT",   full: "New Tunes (604首)",   sampleCode: "1" },
  { id: "lb",  short: "YP",   full: "Young People (195首)",sampleCode: "1" },
  { id: "ec",  short: "Child",full: "Children (149首)",    sampleCode: "1" },
  { id: "by",  short: "標語", full: "標語詩歌 (348首)",    sampleCode: "1" }
];

const SEED_HYMN_447 = {
  t: "何等奧妙，父、子、靈乃是一神",
  m: "經歷神・藉三身位 · Bb Major 4/4 · 對照 英#608",
  u: "sg/da/da447.htm",
  s: [
    ["一", 0, "何等奧妙，父、子、靈乃是一神，\n身位雖三，本質卻是一靈；\n何等榮耀，這位神進我裏面，\n在子裏面，藉靈作我生命！", "What mystery, the Father, Son, and Spirit,\nIn person three, in substance all are one.\nHow glorious, this God our being enters\nTo be our all, thru Spirit in the Son!"],
    ["副", 1, "三一之神今已成我一切！\n何等奇妙！何等榮耀！\n神聖恩賜，我永不能盡說！", "The Triune God has now become our all!\nHow wonderful! How glorious!\nThis Gift divine we never can exhaust!"],
    ["二", 0, "何等豐富，父所有全歸於子，\n豐滿神性具體在子裏面；\n子作一切，今全由聖靈揭示，\n使我嘗到神聖豐富甘甜。", "How rich the source, the Father as the fountain,\nAnd all this wealth He wants man to enjoy!\nO blessed fact, this vast exhaustless portion\nIs now for us forever to employ!"],
    ["三", 0, "何等實際，子今已化為聖靈，\n無所不在，竟然住我靈裏；\n作我生命，並作我一切供應，\n使我享受神聖所有實際。", "How wonderful, the Son is God’s expression\nCome in the flesh to dwell with all mankind!\nRedemption’s work He’s fully, richly finished,\nThat thru His blood God’s life we now may find."]
  ]
};

const fm = FileManager.local();
const statePath = fm.joinPath(fm.documentsDirectory(), STATE_FILE);

function defaultState() {
  return {
    bookId: "da",
    viewMode: "pad", // "pad" | "lyrics"
    code: "447",
    title: SEED_HYMN_447.t,
    meta: SEED_HYMN_447.m,
    url: SEED_HYMN_447.u,
    stanzas: SEED_HYMN_447.s,
    stanzaIdx: 0,
    fontPx: 17,
    showEn: false,
    serverUrl: ""
  };
}

function loadState() {
  try {
    if (fm.fileExists(statePath)) {
      const raw = fm.readString(statePath);
      if (raw) {
        const st = JSON.parse(raw);
        if (st && typeof st === "object") {
          if (!Array.isArray(st.stanzas) || !st.stanzas.length) st.stanzas = SEED_HYMN_447.s;
          if (!st.bookId) st.bookId = "da";
          if (!st.code) st.code = "447";
          if (!st.viewMode) st.viewMode = "pad";
          if (typeof st.stanzaIdx !== "number") st.stanzaIdx = 0;
          return st;
        }
      }
    }
  } catch (e) {}
  return defaultState();
}

function saveState(st) {
  try { fm.writeString(statePath, JSON.stringify(st)); } catch (e) {}
}

function resolveBook(paramStr, fallbackId) {
  const p = String(paramStr || "").trim().toLowerCase();
  if (p) {
    for (const b of BOOKS) {
      if (b.id === p || b.short.toLowerCase() === p || b.full.toLowerCase().indexOf(p) !== -1) {
        return b;
      }
    }
  }
  return BOOKS.find((b) => b.id === fallbackId) || BOOKS[0];
}

function bookCachePath(bookId) {
  return fm.joinPath(fm.documentsDirectory(), "ministry_hymn_book_" + bookId + ".json");
}

function loadCachedBook(bookId) {
  try {
    const p = bookCachePath(bookId);
    if (fm.fileExists(p)) {
      const obj = JSON.parse(fm.readString(p));
      if (obj && typeof obj === "object") return obj;
    }
  } catch (e) {}
  return null;
}

function baseReaderUrl(st) {
  return (st && st.serverUrl && /^https?:\/\//i.test(st.serverUrl))
    ? st.serverUrl.replace(/\/+$/, "") + "/"
    : PWA_BASE_URL;
}

async function ensureBookLyrics(st, bookId) {
  const cached = loadCachedBook(bookId);
  if (cached) return cached;
  try {
    const req = new Request(baseReaderUrl(st) + "static/hymn_lyrics/" + encodeURIComponent(bookId) + ".json");
    req.timeoutInterval = 15;
    const raw = await req.loadString();
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      fm.writeString(bookCachePath(bookId), raw);
      return parsed;
    }
  } catch (e) {}
  if (bookId === "da") return { "447": SEED_HYMN_447 };
  return {};
}

function scriptRunUrl(paramsObj) {
  const pairs = ["scriptName=" + encodeURIComponent(SCRIPT_NAME)];
  for (const k of Object.keys(paramsObj || {})) {
    pairs.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(paramsObj[k])));
  }
  return "scriptable:///run?" + pairs.join("&");
}

function buildOpenHymnDeepLink(st, sgUrl, viewMode, autoPlay) {
  const base = baseReaderUrl(st);
  const qs = ["open=" + encodeURIComponent(sgUrl)];
  if (viewMode) qs.push("hview=" + encodeURIComponent(viewMode));
  if (autoPlay) qs.push("hplay=1");
  return base + "?" + qs.join("&");
}

function formatStanzaTitle(lbl, isChorus) {
  if (isChorus || lbl === "副" || lbl === "副歌") return "（副歌）";
  if (!lbl) return "";
  if (/^\d+$/.test(lbl)) return "Stanza " + lbl;
  return lbl.indexOf("第") === 0 ? lbl : ("第 " + lbl + " 節");
}

function buildWidget(st) {
  const book = resolveBook(args.widgetParameter, st.bookId || "da");
  const fam = config.widgetFamily || "large";
  const inLyrics = st.viewMode === "lyrics" && Array.isArray(st.stanzas) && st.stanzas.length > 0;

  const w = new ListWidget();
  w.backgroundColor = new Color("#FAF6EE");
  w.setPadding(0, 0, 0, 0);

  if (fam === "small") {
    w.url = scriptRunUrl({ action: "open_card", book: book.id });
    const hdr = w.addStack();
    hdr.layoutHorizontally();
    hdr.centerAlignContent();
    hdr.backgroundColor = new Color("#8B2635");
    hdr.setPadding(7, 9, 7, 9);
    const ht = hdr.addText("🎵 " + book.short + (inLyrics ? (" #" + st.code) : ""));
    ht.font = Font.boldSystemFont(11.5);
    ht.textColor = Color.white();

    const body = w.addStack();
    body.layoutVertically();
    body.setPadding(8, 10, 8, 10);
    if (inLyrics) {
      const idx = Math.max(0, Math.min(st.stanzas.length - 1, st.stanzaIdx || 0));
      const curS = st.stanzas[idx];
      const stT = body.addText(curS[2] || st.title || "");
      stT.font = Font.systemFont(11.5);
      stT.textColor = new Color("#1F1D1A");
      stT.lineLimit = 4;
      body.addSpacer();
      const ft = body.addText("點此看全首／換首數");
      ft.font = Font.boldSystemFont(10);
      ft.textColor = new Color("#8B2635");
    } else {
      const numT = body.addText("🔢 點號睇歌詞");
      numT.font = Font.boldSystemFont(14);
      numT.textColor = new Color("#8B2635");
      body.addSpacer(4);
      const subT = body.addText("免開 App 直接喺小工具睇全首詩歌歌詞");
      subT.font = Font.systemFont(10.5);
      subT.textColor = new Color("#5E564C");
      subT.lineLimit = 2;
    }
    return w;
  }

  // Burgundy Header (Medium & Large)
  const header = w.addStack();
  header.layoutHorizontally();
  header.centerAlignContent();
  header.backgroundColor = new Color("#8B2635");
  header.setPadding(7, 10, 7, 9);

  const titleBox = header.addStack();
  titleBox.layoutHorizontally();
  titleBox.centerAlignContent();
  titleBox.url = scriptRunUrl({ action: inLyrics ? "show_pad" : "show_lyrics" });
  const hTitle = titleBox.addText(inLyrics ? "🔢 換首數" : "🎵 詩歌");
  hTitle.font = Font.boldSystemFont(12.5);
  hTitle.textColor = Color.white();

  header.addSpacer();

  const quickBooks = ["da", "bu", "en"];
  for (const qid of quickBooks) {
    const qb = BOOKS.find((x) => x.id === qid);
    const isAct = book.id === qid;
    const pill = header.addStack();
    pill.backgroundColor = isAct ? new Color("#FAE7B8") : new Color("#FFFFFF", 0.2);
    pill.cornerRadius = 7;
    pill.setPadding(3, 7, 3, 7);
    pill.url = scriptRunUrl({ action: "set_book", book: qid });
    const pt = pill.addText(qb.short);
    pt.font = Font.boldSystemFont(10.5);
    pt.textColor = isAct ? new Color("#6E1D29") : Color.white();
    header.addSpacer(4);
  }

  const isOther = quickBooks.indexOf(book.id) === -1;
  const morePill = header.addStack();
  morePill.backgroundColor = isOther ? new Color("#FAE7B8") : new Color("#FFFFFF", 0.2);
  morePill.cornerRadius = 7;
  morePill.setPadding(3, 7, 3, 7);
  morePill.url = scriptRunUrl({ action: "pick_book" });
  const mt = morePill.addText(isOther ? (book.short + "▾") : "11冊▾");
  mt.font = Font.boldSystemFont(10.5);
  mt.textColor = isOther ? new Color("#6E1D29") : Color.white();

  const content = w.addStack();
  content.layoutVertically();
  content.setPadding(7, 10, 8, 10);

  // ==================== IN-WIDGET LYRICS MODE (NO APP LAUNCH!) ====================
  if (inLyrics) {
    const totalS = st.stanzas.length;
    const sIdx = Math.max(0, Math.min(totalS - 1, Number(st.stanzaIdx || 0)));
    const curS = st.stanzas[sIdx];
    const sBadge = formatStanzaTitle(curS[0], curS[1] === 1);
    const activeBookObj = BOOKS.find((x) => x.id === (st.bookId || "da")) || book;

    const topBar = content.addStack();
    topBar.layoutHorizontally();
    topBar.centerAlignContent();
    const hLbl = topBar.addText(activeBookObj.short + " #" + st.code + " · " + (st.title || ""));
    hLbl.font = Font.boldSystemFont(12.5);
    hLbl.textColor = new Color("#8B2635");
    hLbl.lineLimit = 1;
    topBar.addSpacer();
    const pCnt = topBar.addText((sBadge ? (sBadge + " · ") : "") + (sIdx + 1) + "/" + totalS);
    pCnt.font = Font.semiboldSystemFont(10);
    pCnt.textColor = new Color("#7A7064");

    content.addSpacer(4);

    // Lyrics Paper Card (tapping opens full scrollable widget card, NEVER Safari/App!)
    const card = content.addStack();
    card.layoutVertically();
    card.backgroundColor = curS[1] === 1 ? new Color("#FCF4DF") : new Color("#FFFDF8");
    card.borderColor = curS[1] === 1 ? new Color("#DEC07A") : new Color("#E7DEC9");
    card.borderWidth = 1;
    card.cornerRadius = 9;
    card.setPadding(7, 9, 7, 9);
    card.url = scriptRunUrl({ action: "open_card", book: st.bookId || book.id, code: st.code });

    let displayBody = curS[2] || "";
    if (fam === "large" && sIdx + 1 < totalS) {
      const nextS = st.stanzas[sIdx + 1];
      const nextBadge = formatStanzaTitle(nextS[0], nextS[1] === 1);
      displayBody += "\n\n" + (nextBadge ? (nextBadge + "\n") : "") + (nextS[2] || "");
    }
    const lTxt = card.addText(displayBody);
    lTxt.font = Font.systemFont(fam === "large" ? 13.5 : 12);
    lTxt.textColor = new Color("#1F1D1A");
    lTxt.lineLimit = fam === "large" ? 12 : 4;
    lTxt.minimumScaleFactor = 0.85;

    content.addSpacer();

    // Bottom In-Widget Stanza & Pad Controls
    const bar = content.addStack();
    bar.layoutHorizontally();
    bar.centerAlignContent();

    const btns = [
      { lbl: "🔢 換首數", bg: "#FAE7B8", fg: "#6E1D29", url: scriptRunUrl({ action: "show_pad" }) },
      { lbl: "▲ 上節", bg: "#EFE9DD", fg: "#4E4840", url: scriptRunUrl({ action: "prev_stanza" }) },
      { lbl: "下一節 ▼", bg: "#8B2635", fg: "#FFFFFF", url: scriptRunUrl({ action: "next_stanza" }) },
      { lbl: "全首展開", bg: "#EFE9DD", fg: "#4E4840", url: scriptRunUrl({ action: "open_card", book: st.bookId || book.id, code: st.code }) }
    ];
    for (let i = 0; i < btns.length; i++) {
      const b = btns[i];
      const pill = bar.addStack();
      pill.backgroundColor = new Color(b.bg);
      pill.cornerRadius = 7;
      pill.setPadding(4, 7, 4, 7);
      pill.url = b.url;
      const t = pill.addText(b.lbl);
      t.font = Font.boldSystemFont(10.5);
      t.textColor = new Color(b.fg);
      if (i < btns.length - 1) bar.addSpacer(4);
    }
    return w;
  }

  // ==================== NUMBER PAD DIALER MODE ====================
  const screen = content.addStack();
  screen.layoutHorizontally();
  screen.centerAlignContent();
  screen.backgroundColor = new Color("#F3ECE0");
  screen.borderColor = new Color("#DFD1B8");
  screen.borderWidth = 1;
  screen.cornerRadius = 10;
  screen.setPadding(5, 9, 5, 9);
  screen.url = scriptRunUrl({ action: "open_card", book: book.id });

  const scLeft = screen.addStack();
  scLeft.layoutVertically();
  const scTop = scLeft.addText(book.full + " · 免開 App 直接睇歌詞");
  scTop.font = Font.boldSystemFont(10.5);
  scTop.textColor = new Color("#8B2635");
  const curPreview = (st.bookId === book.id && st.code)
    ? ("#" + st.code + " " + (st.title || ""))
    : ("點數字鍵輸入首數（如 #" + book.sampleCode + "）");
  const scSub = scLeft.addText(curPreview);
  scSub.font = Font.systemFont(11);
  scSub.textColor = new Color("#2D2823");
  scSub.lineLimit = 1;

  screen.addSpacer();

  const viewBtn = screen.addStack();
  viewBtn.backgroundColor = new Color("#8B2635");
  viewBtn.cornerRadius = 8;
  viewBtn.setPadding(4, 8, 4, 8);
  viewBtn.url = scriptRunUrl({ action: "show_lyrics" });
  const pbt = viewBtn.addText("📖 睇歌詞");
  pbt.font = Font.boldSystemFont(10.5);
  pbt.textColor = Color.white();

  content.addSpacer(5);

  if (fam === "medium") {
    const rows = [
      ["1", "2", "3", "4", "5"],
      ["6", "7", "8", "9", "附"]
    ];
    for (let ri = 0; ri < rows.length; ri++) {
      const rStack = content.addStack();
      rStack.layoutHorizontally();
      const keys = rows[ri];
      for (let ki = 0; ki < keys.length; ki++) {
        const k = keys[ki];
        const kBox = rStack.addStack();
        kBox.layoutHorizontally();
        kBox.centerAlignContent();
        kBox.backgroundColor = k === "附" ? new Color("#EFE8D8") : Color.white();
        kBox.borderColor = new Color("#DFD6C5");
        kBox.borderWidth = 1;
        kBox.cornerRadius = 7;
        kBox.size = new Size(0, 24);
        kBox.addSpacer();
        kBox.url = scriptRunUrl({ action: "open_card", book: k === "附" ? "da" : book.id, prefill: k });
        const kt = kBox.addText(k);
        kt.font = Font.boldSystemFont(12.5);
        kt.textColor = k === "附" ? new Color("#6E1D29") : new Color("#1F1D1A");
        kBox.addSpacer();
        if (ki < keys.length - 1) rStack.addSpacer(4);
      }
      if (ri === 0) content.addSpacer(4);
    }
    return w;
  }

  // Large widget: Full 4x3 Tactile Number Pad + In-Widget Lyrics action
  const padRows = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["附", "0", "📖 睇歌詞"]
  ];
  for (let r = 0; r < padRows.length; r++) {
    const rowStack = content.addStack();
    rowStack.layoutHorizontally();
    const cols = padRows[r];
    for (let c = 0; c < cols.length; c++) {
      const key = cols[c];
      const isLyricsBtn = key === "📖 睇歌詞";
      const isSub = key === "附";
      const keyBtn = rowStack.addStack();
      keyBtn.layoutHorizontally();
      keyBtn.centerAlignContent();
      keyBtn.backgroundColor = isLyricsBtn ? new Color("#8B2635") : (isSub ? new Color("#EFE8D8") : Color.white());
      keyBtn.borderColor = new Color(isLyricsBtn ? "#8B2635" : "#DFD6C5");
      keyBtn.borderWidth = 1;
      keyBtn.cornerRadius = 9;
      keyBtn.size = new Size(0, 40);
      keyBtn.addSpacer();
      if (isLyricsBtn) {
        keyBtn.url = scriptRunUrl({ action: "show_lyrics" });
      } else {
        keyBtn.url = scriptRunUrl({ action: "open_card", book: key === "附" ? "da" : book.id, prefill: key === "0" ? "" : key });
      }
      const kt = keyBtn.addText(key);
      kt.font = Font.boldSystemFont(isLyricsBtn ? 12 : 16);
      kt.textColor = isLyricsBtn ? Color.white() : (isSub ? new Color("#6E1D29") : new Color("#1F1D1A"));
      keyBtn.addSpacer();
      if (c < cols.length - 1) rowStack.addSpacer(6);
    }
    if (r < padRows.length - 1) content.addSpacer(5);
  }

  return w;
}

function buildMiniCardHtml(st, bookMap, prefillCode) {
  const safeState = JSON.stringify(st).replace(/<\/script/gi, "<\\/script");
  const safeBookMap = JSON.stringify(bookMap || {}).replace(/<\/script/gi, "<\\/script");
  const safeBooks = JSON.stringify(BOOKS).replace(/<\/script/gi, "<\\/script");
  const safePrefill = JSON.stringify(prefillCode || "");
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover" />
<title>詩歌小工具・原位點歌與歌詞</title>
<style>
  :root { --bg:#FAF6EE; --card:#FFFDF8; --ink:#1F1D1A; --muted:#7A7064; --acc:#8B2635; --gold:#FAE7B8; --border:#E5DCCA; }
  * { box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  body { margin:0; font-family:-apple-system,"PingFang TC",sans-serif; background:var(--bg); color:var(--ink); padding:10px 12px 26px; }
  .hdr { background:var(--acc); color:#fff; border-radius:14px; padding:10px 12px; margin-bottom:10px; }
  .books { display:flex; gap:5px; overflow-x:auto; padding-bottom:4px; }
  .bpill { border:none; border-radius:8px; padding:5px 10px; font-size:12px; font-weight:700; background:rgba(255,255,255,.2); color:#fff; white-space:nowrap; }
  .bpill.act { background:var(--gold); color:#6E1D29; }
  .screen { background:#F3ECE0; border:1px solid #DFD1B8; border-radius:12px; padding:8px 11px; margin-bottom:8px; display:flex; align-items:center; justify-content:space-between; gap:8px; }
  .num { font-size:21px; font-weight:800; color:var(--acc); }
  .ti { font-size:14px; font-weight:700; margin-top:2px; }
  .me { font-size:11.5px; color:var(--muted); margin-top:1px; }
  .pad { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; margin-bottom:10px; }
  .kbtn { border:1px solid var(--border); background:#fff; border-radius:10px; height:44px; font-size:18px; font-weight:700; color:var(--ink); }
  .kbtn.sub { background:#EFE8D8; color:#6E1D29; font-size:14px; }
  .kbtn.go { background:var(--acc); color:#fff; border-color:var(--acc); font-size:14px; }
  .toolbar { display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px; }
  .tbtn { border:1px solid var(--border); background:var(--card); border-radius:9px; padding:6px 10px; font-size:12.5px; font-weight:700; color:var(--ink); }
  .tbtn.pri { background:var(--gold); border-color:#DEC07A; color:#6E1D29; }
  .stanza { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:10px 12px; margin-bottom:8px; }
  .stanza.chorus { background:#FCF4DF; border-color:#DEC07A; }
  .slbl { font-size:12.5px; font-weight:800; color:var(--acc); margin-bottom:4px; }
  .stanza.chorus .slbl { color:#8A4B08; }
  .stxt { white-space:pre-line; line-height:1.78; font-family:"Songti TC","PingFang TC",serif; }
  .sen { white-space:pre-line; line-height:1.55; color:#4A5568; margin-top:6px; font-size:0.9em; }
</style>
</head>
<body>
<div class="hdr">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;">
    <strong style="font-size:14px;">🎵 詩歌小工具（原位睇歌詞・免開 App）</strong>
    <button class="bpill act" id="togglePadBtn" onclick="togglePad()">收起鍵盤</button>
  </div>
  <div class="books" id="bookBar"></div>
</div>

<div class="screen" onclick="togglePad(true)">
  <div style="min-width:0;flex:1;">
    <div class="num" id="dispNum">#447</div>
    <div class="ti" id="dispTitle"></div>
    <div class="me" id="dispMeta"></div>
  </div>
  <button class="tbtn" onclick="event.stopPropagation();tapKey('clear')">✕ 清除</button>
</div>

<div id="padWrap">
  <div class="pad">
    <button class="kbtn" onclick="tapKey('1')">1</button>
    <button class="kbtn" onclick="tapKey('2')">2</button>
    <button class="kbtn" onclick="tapKey('3')">3</button>
    <button class="kbtn" onclick="tapKey('4')">4</button>
    <button class="kbtn" onclick="tapKey('5')">5</button>
    <button class="kbtn" onclick="tapKey('6')">6</button>
    <button class="kbtn" onclick="tapKey('7')">7</button>
    <button class="kbtn" onclick="tapKey('8')">8</button>
    <button class="kbtn" onclick="tapKey('9')">9</button>
    <button class="kbtn sub" onclick="tapKey('附')">附</button>
    <button class="kbtn" onclick="tapKey('0')">0</button>
    <button class="kbtn sub" onclick="tapKey('del')">⌫</button>
  </div>
</div>

<div class="toolbar">
  <button class="tbtn pri" onclick="togglePad()">🔢 撳號換詩</button>
  <button class="tbtn" onclick="chgFont(-2)">A-</button>
  <button class="tbtn" onclick="chgFont(2)">A+</button>
  <button class="tbtn" id="enBtn" onclick="toggleEn()">中英對照</button>
  <button class="tbtn" onclick="openAppSheet()" style="margin-left:auto;">🎹 琴譜/伴奏↗</button>
</div>

<div id="lyricsWrap"></div>

<script>
const ST = ${safeState};
let BOOK_MAP = ${safeBookMap};
const BOOKS = ${safeBooks};
let curCode = ${safePrefill} || ST.code || "447";
let padOpen = !!(${safePrefill}) || ST.viewMode !== "lyrics";
let freshStart = !(${safePrefill});

function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function fmtLbl(l,c){
  if(c||l==="副"||l==="副歌") return "（副歌）";
  if(!l) return "";
  if(/^\\d+$/.test(l)) return "Stanza "+l;
  return l.indexOf("第")===0 ? l : ("第 "+l+" 節");
}
function saveToWidget(h) {
  if (h) {
    ST.code = curCode;
    ST.title = h.t || "";
    ST.meta = h.m || "";
    ST.url = h.u || "";
    ST.stanzas = h.s || [];
    ST.stanzaIdx = 0;
    ST.viewMode = "lyrics";
  }
  window.location.href = "ministryhymn://save?data=" + encodeURIComponent(JSON.stringify(ST));
}
function switchBook(bid) {
  window.location.href = "ministryhymn://loadbook?book=" + encodeURIComponent(bid);
}
function tapKey(k) {
  if (k === "clear") { curCode = ""; freshStart = false; }
  else if (k === "del") { curCode = freshStart ? "" : curCode.slice(0, -1); freshStart = false; }
  else if (k === "附") {
    if (freshStart) { curCode = "附"; freshStart = false; }
    else curCode = curCode.indexOf("附") === 0 ? curCode.slice(1) : ("附" + curCode);
  } else {
    if (freshStart) { curCode = ""; freshStart = false; }
    if (!curCode && k === "0") return;
    if (curCode.replace("附","").length < 4) curCode += k;
  }
  render();
}
function togglePad(forceOpen) {
  padOpen = typeof forceOpen === "boolean" ? forceOpen : !padOpen;
  if (padOpen) freshStart = true;
  render();
}
function chgFont(d) {
  ST.fontPx = Math.max(13, Math.min(30, (ST.fontPx || 17) + d));
  saveToWidget(null);
  render();
}
function toggleEn() {
  ST.showEn = !ST.showEn;
  saveToWidget(null);
  render();
}
function openAppSheet() {
  if (ST.url) window.location.href = "ministryhymn://openapp?url=" + encodeURIComponent(ST.url);
}
function render() {
  document.getElementById("bookBar").innerHTML = BOOKS.map(b =>
    '<button class="bpill '+(b.id===ST.bookId?'act':'')+'" onclick="switchBook(\\''+b.id+'\\')">'+esc(b.short)+'</button>'
  ).join("");
  document.getElementById("padWrap").style.display = padOpen ? "block" : "none";
  document.getElementById("togglePadBtn").textContent = padOpen ? "收起鍵盤" : "展開鍵盤";
  document.getElementById("dispNum").textContent = curCode ? ("#" + curCode) : "輸入首數…";

  const hit = curCode ? BOOK_MAP[curCode] : null;
  if (hit) {
    document.getElementById("dispTitle").textContent = hit.t;
    document.getElementById("dispMeta").textContent = hit.m || "已同步顯示於桌面小工具";
    saveToWidget(hit);
    const fz = ST.fontPx || 17;
    document.getElementById("lyricsWrap").innerHTML = (hit.s || []).map(s => {
      const lbl = fmtLbl(s[0], s[1] === 1);
      const enHtml = (ST.showEn && s[3]) ? '<div class="sen">'+esc(s[3])+'</div>' : '';
      return '<div class="stanza '+(s[1]===1?'chorus':'')+'">'
        + (lbl ? '<div class="slbl">'+esc(lbl)+'</div>' : '')
        + '<div class="stxt" style="font-size:'+fz+'px;">'+esc(s[2]||"")+'</div>'
        + enHtml + '</div>';
    }).join("");
  } else {
    const keys = curCode ? Object.keys(BOOK_MAP).filter(k => k.indexOf(curCode) === 0).slice(0, 4) : [];
    document.getElementById("dispTitle").textContent = curCode
      ? (keys.length ? ("繼續輸入… 建議：" + keys.map(k=>"#"+k).join("、")) : ("此冊無 #" + curCode))
      : "點上方數字鍵即時顯示全首歌詞";
    document.getElementById("dispMeta").textContent = "桌面小工具將自動同步顯示此首歌詞（免開主閱讀器）";
    document.getElementById("lyricsWrap").innerHTML = "";
  }
}
render();
</script>
</body>
</html>`;
}

async function runInteractive() {
  let st = loadState();
  const q = args.queryParameters || {};
  const action = q.action || "";

  if (action === "set_book" && q.book) {
    st.bookId = String(q.book);
    st.viewMode = "pad";
    saveState(st);
  } else if (action === "show_pad") {
    st.viewMode = "pad";
    saveState(st);
  } else if (action === "show_lyrics") {
    st.viewMode = "lyrics";
    saveState(st);
    return;
  } else if (action === "next_stanza") {
    if (Array.isArray(st.stanzas) && st.stanzas.length) {
      st.stanzaIdx = ((st.stanzaIdx || 0) + 1) % st.stanzas.length;
      st.viewMode = "lyrics";
      saveState(st);
    }
    return;
  } else if (action === "prev_stanza") {
    if (Array.isArray(st.stanzas) && st.stanzas.length) {
      st.stanzaIdx = ((st.stanzaIdx || 0) - 1 + st.stanzas.length) % st.stanzas.length;
      st.viewMode = "lyrics";
      saveState(st);
    }
    return;
  } else if (action === "pick_book") {
    const al = new Alert();
    al.title = "🎵 選擇桌面點播詩歌本";
    for (const b of BOOKS) {
      al.addAction((b.id === st.bookId ? "✓ " : "") + b.full);
    }
    al.addCancelAction("取消");
    const idx = await al.presentSheet();
    if (idx >= 0 && idx < BOOKS.length) {
      st.bookId = BOOKS[idx].id;
      st.viewMode = "pad";
      saveState(st);
    }
    if (!q.open_after) return;
  }

  if (q.book) st.bookId = String(q.book);
  let bookMap = await ensureBookLyrics(st, st.bookId);

  const wv = new WebView();
  wv.shouldAllowRequest = (req) => {
    const u = req && req.url ? String(req.url) : "";
    if (u.startsWith("ministryhymn://save?data=")) {
      try {
        const nextSt = JSON.parse(decodeURIComponent(u.slice("ministryhymn://save?data=".length)));
        if (nextSt && typeof nextSt === "object") {
          st = nextSt;
          saveState(st);
        }
      } catch (e) {}
      return false;
    }
    if (u.startsWith("ministryhymn://loadbook?book=")) {
      const bid = decodeURIComponent(u.slice("ministryhymn://loadbook?book=".length));
      (async () => {
        st.bookId = bid;
        const bObj = resolveBook(bid, "da");
        st.code = bObj.sampleCode;
        saveState(st);
        bookMap = await ensureBookLyrics(st, bid);
        await wv.loadHTML(buildMiniCardHtml(st, bookMap, ""), "https://ministry-hymn-widget.local");
      })();
      return false;
    }
    if (u.startsWith("ministryhymn://openapp?url=")) {
      const sgUrl = decodeURIComponent(u.slice("ministryhymn://openapp?url=".length));
      Safari.open(buildOpenHymnDeepLink(st, sgUrl, "piano", false));
      return false;
    }
    return true;
  };

  await wv.loadHTML(buildMiniCardHtml(st, bookMap, q.prefill || q.code || ""), "https://ministry-hymn-widget.local");
  await wv.present(false);
}

const st = loadState();
if (config.runsInWidget) {
  Script.setWidget(buildWidget(st));
  Script.complete();
} else {
  await runInteractive();
  Script.complete();
}

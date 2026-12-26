// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-red; icon-glyph: music;

/**
 * 主恢復書報繁體閱讀器 — iPhone / iPad 「詩歌點播數字鍵盤」桌面小工具 (Scriptable)
 * 支援：
 *  1) 桌面大號 (Large) / 中號 (Medium) / 小號 (Small) 詩歌數字點播盤
 *  2) 點擊數字鍵直達離線閱讀器「詩歌點播鍵盤」並自動預填該數字（零中轉延遲）
 *  3) 點擊「⌨️ 輸入首數」彈出原生數字輸入框，一鍵直達「📖 歌詞」、「🎹 五線鋼琴譜」或「▶ 13種樂器伴奏」
 *  4) 支援全 11 本詩歌（5,634 首），並支援長按小工具 → Parameter 填「大本」「補充」「英文」「新歌」鎖定不同詩本
 */

const SCRIPT_NAME = Script.name() || "主恢復書報詩歌小工具";
const STATE_FILE = "ministry_hymn_widget_state.json";
const PWA_BASE_URL = "https://calebcc96.github.io/ministry-reader-pro/";

const BOOKS = [
  { id: "da",  short: "大本", full: "大本詩歌 (786首)",   sampleUrl: "sg/da/da447.htm",     sampleCode: "447",  sampleTitle: "何等奧妙，父、子、靈乃是一神" },
  { id: "bu",  short: "補充", full: "補充本詩歌 (638首)", sampleUrl: "sg/bu/bu25.htm",      sampleCode: "25",   sampleTitle: "神聖三一的神聖分賜" },
  { id: "en",  short: "英文", full: "英文 Hymns (1348首)",sampleUrl: "sg/en/hymns/608.htm", sampleCode: "608",  sampleTitle: "What mystery, the Father, Son, and Spirit" },
  { id: "xin", short: "新歌", full: "新歌頌詠 (166首)",   sampleUrl: "sg/xin/xin1.htm",     sampleCode: "1",    sampleTitle: "新歌頌詠" },
  { id: "er",  short: "兒童", full: "兒童詩歌 (169首)",   sampleUrl: "sg/er/er1.htm",       sampleCode: "1",    sampleTitle: "兒童詩歌" },
  { id: "csr", short: "新詩", full: "新詩歌本 (434首)",   sampleUrl: "sg/csr/csr1.htm",     sampleCode: "1",    sampleTitle: "新詩歌本" },
  { id: "ns",  short: "NS",   full: "New Songs (797首)",  sampleUrl: "sg/ns/ns1.htm",       sampleCode: "1",    sampleTitle: "English New Songs" },
  { id: "nt",  short: "NT",   full: "New Tunes (604首)",  sampleUrl: "sg/nt/nt1.htm",       sampleCode: "1",    sampleTitle: "English New Tunes" },
  { id: "lb",  short: "YP",   full: "Young People (195首)",sampleUrl:"sg/lb/lb1.htm",       sampleCode: "1",    sampleTitle: "Young People Songs" },
  { id: "ec",  short: "Child",full: "Children (149首)",   sampleUrl: "sg/ec/ec1.htm",       sampleCode: "1",    sampleTitle: "Children Songs" },
  { id: "by",  short: "標語", full: "標語詩歌 (348首)",   sampleUrl: "sg/by/by1.htm",       sampleCode: "1",    sampleTitle: "特會標語詩歌" }
];

const fm = FileManager.local();
const statePath = fm.joinPath(fm.documentsDirectory(), STATE_FILE);

function loadState() {
  try {
    if (fm.fileExists(statePath)) {
      const raw = fm.readString(statePath);
      if (raw) {
        const st = JSON.parse(raw);
        if (st && typeof st === "object") return st;
      }
    }
  } catch (e) {}
  return {
    bookId: "da",
    lastCode: "447",
    lastTitle: "何等奧妙，父、子、靈乃是一神",
    lastUrl: "sg/da/da447.htm",
    serverUrl: ""
  };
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

function buildSgUrl(bookId, rawCode) {
  const c = String(rawCode || "").trim();
  if (!c) return "";
  if (bookId === "da") {
    const mApp = c.match(/^(?:附|A)(\d+)$/i);
    if (mApp) return "sg/da/da" + (1000 + parseInt(mApp[1], 10)) + ".htm";
    return "sg/da/da" + c + ".htm";
  }
  if (bookId === "en") return "sg/en/hymns/" + c + ".htm";
  return "sg/" + bookId + "/" + bookId + c + ".htm";
}

function baseReaderUrl(st) {
  const base = (st && st.serverUrl && /^https?:\/\//i.test(st.serverUrl))
    ? st.serverUrl.replace(/\/+$/, "") + "/"
    : PWA_BASE_URL;
  return base;
}

function buildPadDeepLink(st, bookId, prefillNum, subtab) {
  const base = baseReaderUrl(st);
  const qs = ["hymnpad=1", "book=" + encodeURIComponent(bookId || "da")];
  if (prefillNum) qs.push("num=" + encodeURIComponent(prefillNum));
  if (subtab) qs.push("hsub=" + encodeURIComponent(subtab));
  return base + "?" + qs.join("&");
}

function buildOpenHymnDeepLink(st, sgUrl, viewMode, autoPlay) {
  const base = baseReaderUrl(st);
  const qs = ["open=" + encodeURIComponent(sgUrl)];
  if (viewMode) qs.push("hview=" + encodeURIComponent(viewMode));
  if (autoPlay) qs.push("hplay=1");
  return base + "?" + qs.join("&");
}

function scriptRunUrl(paramsObj) {
  const pairs = ["scriptName=" + encodeURIComponent(SCRIPT_NAME)];
  for (const k of Object.keys(paramsObj || {})) {
    pairs.push(encodeURIComponent(k) + "=" + encodeURIComponent(String(paramsObj[k])));
  }
  return "scriptable:///run?" + pairs.join("&");
}

function buildWidget(st) {
  const book = resolveBook(args.widgetParameter, st.bookId || "da");
  const fam = config.widgetFamily || "large";

  const w = new ListWidget();
  w.backgroundColor = new Color("#FAF6EE");
  w.setPadding(0, 0, 0, 0);

  // Small widget: compact 1-tap Hymn Keypad tile
  if (fam === "small") {
    w.url = buildPadDeepLink(st, book.id, "", "dial");
    const hdr = w.addStack();
    hdr.layoutHorizontally();
    hdr.centerAlignContent();
    hdr.backgroundColor = new Color("#8B2635");
    hdr.setPadding(8, 10, 8, 10);
    const ht = hdr.addText("🎵 詩歌點播");
    ht.font = Font.boldSystemFont(12);
    ht.textColor = new Color("#FFFFFF");
    hdr.addSpacer();
    const hb = hdr.addText(book.short);
    hb.font = Font.boldSystemFont(10.5);
    hb.textColor = new Color("#F6DFB0");

    const body = w.addStack();
    body.layoutVertically();
    body.setPadding(10, 11, 10, 11);
    const numT = body.addText("🔢 點號選詩");
    numT.font = Font.boldSystemFont(15);
    numT.textColor = new Color("#8B2635");
    body.addSpacer(4);
    const subT = body.addText("全 11 冊・5,634 首\n歌詞・琴譜・13樂器伴奏");
    subT.font = Font.systemFont(11);
    subT.textColor = new Color("#5E564C");
    subT.lineLimit = 2;
    body.addSpacer();
    const btn = body.addStack();
    btn.backgroundColor = new Color("#8B2635");
    btn.cornerRadius = 8;
    btn.setPadding(5, 9, 5, 9);
    const bt = btn.addText("開啟點播盤 →");
    bt.font = Font.boldSystemFont(11);
    bt.textColor = Color.white();
    return w;
  }

  // Burgundy Header (Medium & Large)
  const header = w.addStack();
  header.layoutHorizontally();
  header.centerAlignContent();
  header.backgroundColor = new Color("#8B2635");
  header.setPadding(8, 11, 8, 10);

  const titleBox = header.addStack();
  titleBox.layoutHorizontally();
  titleBox.centerAlignContent();
  titleBox.url = buildPadDeepLink(st, book.id, "", "dial");
  const hTitle = titleBox.addText("🎵 詩歌點播");
  hTitle.font = Font.boldSystemFont(13);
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
  content.setPadding(8, 10, 8, 10);

  // Display Screen
  const screen = content.addStack();
  screen.layoutHorizontally();
  screen.centerAlignContent();
  screen.backgroundColor = new Color("#F3ECE0");
  screen.borderColor = new Color("#DFD1B8");
  screen.borderWidth = 1;
  screen.cornerRadius = 10;
  screen.setPadding(6, 9, 6, 9);
  screen.url = scriptRunUrl({ action: "prompt_dial", book: book.id });

  const scLeft = screen.addStack();
  scLeft.layoutVertically();
  const scTop = scLeft.addText(book.full + " · 點數字即選詩");
  scTop.font = Font.boldSystemFont(10.5);
  scTop.textColor = new Color("#8B2635");
  const lastLbl = (st.lastBookId === book.id && st.lastCode)
    ? ("上次：#" + st.lastCode + " " + (st.lastTitle || ""))
    : ("範例：#" + book.sampleCode + " " + book.sampleTitle);
  const scSub = scLeft.addText(lastLbl);
  scSub.font = Font.systemFont(11);
  scSub.textColor = new Color("#2D2823");
  scSub.lineLimit = 1;

  screen.addSpacer();

  const promptBtn = screen.addStack();
  promptBtn.backgroundColor = new Color("#FAE7B8");
  promptBtn.borderColor = new Color("#D9AC54");
  promptBtn.borderWidth = 1;
  promptBtn.cornerRadius = 8;
  promptBtn.setPadding(4, 8, 4, 8);
  promptBtn.url = scriptRunUrl({ action: "prompt_dial", book: book.id });
  const pbt = promptBtn.addText("⌨️ 輸入首數");
  pbt.font = Font.boldSystemFont(10.5);
  pbt.textColor = new Color("#6B3D08");

  content.addSpacer(6);

  if (fam === "medium") {
    // Medium widget: 2 compact digit rows (1-5, 6-0+附) + 3 launch actions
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
        kBox.setPadding(4, 0, 4, 0);
        kBox.size = new Size(0, 24);
        kBox.addSpacer();
        kBox.url = buildPadDeepLink(st, k === "附" ? "da" : book.id, k, "dial");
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

  // Large widget: Full 4x3 Tactile Number Pad + 3 Footer Buttons (Lyrics | Piano Sheet | Accompaniment)
  const padRows = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["附", "0", "📂 目錄"]
  ];

  for (let r = 0; r < padRows.length; r++) {
    const rowStack = content.addStack();
    rowStack.layoutHorizontally();
    const cols = padRows[r];
    for (let c = 0; c < cols.length; c++) {
      const key = cols[c];
      const isSub = key === "附" || key === "📂 目錄";
      const keyBtn = rowStack.addStack();
      keyBtn.layoutHorizontally();
      keyBtn.centerAlignContent();
      keyBtn.backgroundColor = isSub ? new Color("#EFE8D8") : Color.white();
      keyBtn.borderColor = new Color("#DFD6C5");
      keyBtn.borderWidth = 1;
      keyBtn.cornerRadius = 9;
      keyBtn.size = new Size(0, 38);
      keyBtn.addSpacer();
      if (key === "📂 目錄") {
        keyBtn.url = buildPadDeepLink(st, book.id, "", "dir");
      } else {
        keyBtn.url = buildPadDeepLink(st, key === "附" ? "da" : book.id, key === "0" ? "" : key, "dial");
      }
      const kt = keyBtn.addText(key);
      kt.font = Font.boldSystemFont(key === "📂 目錄" ? 12 : 16);
      kt.textColor = isSub ? new Color("#6E1D29") : new Color("#1F1D1A");
      keyBtn.addSpacer();
      if (c < cols.length - 1) rowStack.addSpacer(6);
    }
    content.addSpacer(5);
  }

  // Footer Row: Lyrics | Piano Sheet | Accompaniment (for last/sample hymn or dialer)
  const targetSgUrl = (st.lastBookId === book.id && st.lastUrl) ? st.lastUrl : book.sampleUrl;
  const footer = content.addStack();
  footer.layoutHorizontally();

  const fBtns = [
    { lbl: "📖 點播歌詞", bg: "#8B2635", fg: "#FFFFFF", url: buildPadDeepLink(st, book.id, "", "dial") },
    { lbl: "🎹 五線琴譜", bg: "#EFE9DD", fg: "#4E4840", url: buildOpenHymnDeepLink(st, targetSgUrl, "piano", false) },
    { lbl: "▶ 樂器伴奏", bg: "#FAE7B8", fg: "#6B3D08", url: buildOpenHymnDeepLink(st, targetSgUrl, "text", true) }
  ];

  for (let i = 0; i < fBtns.length; i++) {
    const fb = fBtns[i];
    const bStack = footer.addStack();
    bStack.layoutHorizontally();
    bStack.centerAlignContent();
    bStack.backgroundColor = new Color(fb.bg);
    bStack.cornerRadius = 8;
    bStack.size = new Size(0, 30);
    bStack.url = fb.url;
    bStack.addSpacer();
    const bt = bStack.addText(fb.lbl);
    bt.font = Font.boldSystemFont(11);
    bt.textColor = new Color(fb.fg);
    bStack.addSpacer();
    if (i < fBtns.length - 1) footer.addSpacer(5);
  }

  return w;
}

async function runInteractive() {
  const st = loadState();
  const q = args.queryParameters || {};
  const action = q.action || "";

  if (action === "set_book" && q.book) {
    st.bookId = String(q.book);
    saveState(st);
    const b = resolveBook(st.bookId, "da");
    Safari.open(buildPadDeepLink(st, b.id, "", "dial"));
    return;
  }

  if (action === "pick_book") {
    const al = new Alert();
    al.title = "🎵 選擇桌面點播詩歌本";
    al.message = "選取後將更新小工具預設詩本（您亦可長按桌面小工具 → 編輯 → Parameter 填「大本」「補充」「英文」鎖定不同小工具）";
    for (const b of BOOKS) {
      al.addAction((b.id === st.bookId ? "✓ " : "") + b.full);
    }
    al.addCancelAction("取消");
    const idx = await al.presentSheet();
    if (idx >= 0 && idx < BOOKS.length) {
      st.bookId = BOOKS[idx].id;
      saveState(st);
    }
    return;
  }

  // Default interactive dial dialog ("prompt_dial" or tapping script inside Scriptable)
  const book = resolveBook(q.book || args.widgetParameter, st.bookId || "da");
  const dial = new Alert();
  dial.title = "🎵 " + book.full + " — 快速點歌";
  dial.message = "輸入詩歌首數（例如 447、1190、附1），一鍵開啟歌詞、五線鋼琴譜或 13 種離線樂器伴奏：";
  const tf = dial.addTextField("輸入首數（如 447 或 附1）", "");
  if (tf && typeof tf.setNumberPadKeyboard === "function") {
    // Allow numbers; users can also switch or type 附1
  }
  dial.addAction("📖 開啟歌詞／和弦");
  dial.addAction("🎹 開啟五線鋼琴譜");
  dial.addAction("▶ 開啟並自動播放伴奏");
  dial.addAction("🔄 切換其他詩歌本（全 11 冊）");
  dial.addCancelAction("取消");

  const choice = await dial.presentAlert();
  if (choice === -1) return;
  if (choice === 3) {
    q.action = "pick_book";
    await runInteractive();
    return;
  }
  const rawNum = (dial.textFieldValue(0) || "").trim();
  if (!rawNum) {
    Safari.open(buildPadDeepLink(st, book.id, "", "dial"));
    return;
  }
  const sgUrl = buildSgUrl(book.id, rawNum);
  st.bookId = book.id;
  st.lastBookId = book.id;
  st.lastCode = rawNum;
  st.lastTitle = "";
  st.lastUrl = sgUrl;
  saveState(st);

  const viewMode = choice === 1 ? "piano" : "text";
  const autoPlay = choice === 2;
  Safari.open(buildOpenHymnDeepLink(st, sgUrl, viewMode, autoPlay));
}

const st = loadState();
if (config.runsInWidget) {
  Script.setWidget(buildWidget(st));
  Script.complete();
} else {
  await runInteractive();
  Script.complete();
}

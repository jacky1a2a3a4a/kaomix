# Project Spec: KaoPop — Multilingual Kaomoji Remix Studio & Directory (MVP)

- **Brand Name**: KaoPop
- **Domain**: `https://kaopop.app`
- **Core Positioning**: 結合「**探索型打散主牆**（像貼紙牆一樣直覺逛街）」與「**自由混搭工作台**（模板起手＋不對稱游標插入＋隨手剪貼托盤）」，解決老牌站太死板、選擇困難與手機難操作的痛點。
- **Monetization**: Google AdSense（低干擾版位）＋ 高回訪工具體驗（免登入收藏、暫存托盤、一鍵分享）。
- **Technical Principle**: 純前端 / 靜態生成（SSG），**零後端資料庫成本**，部署於 Vercel / Cloudflare Pages。
- **Target Device**: Mobile First（單手拇指操作優先），MVP 階段先以 Tailwind 素顏灰白框完成骨架與手感驗證，再套用視覺風格。

---

## 1. 技術棧
- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **i18n**: 多語系子目錄路由（`en`, `zh-tw`, `ja`, 預留 `es`）
- **State & Storage**: React State + `localStorage`（隨手剪貼托盤、永久收藏、最近使用、語系偏好）
- **URL Sync**: 透過 URL Search Params (`?k=...`) 分享與還原當前畫布上的顏文字

---

## 2. 多語系 SEO 路由與 Meta 配置

```text
src/app/
├── [lang]/                        # en (預設) | zh-tw | ja | es
│   ├── layout.tsx                 # 注入語系、metadata、hreflang、AdSense Script
│   ├── page.tsx                   # 主頁：混合工作台 + 隨手剪貼托盤 + 探索型打散主牆
│   ├── kaomoji/
│   │   └── [category]/page.tsx    # 長尾 SEO 分類專頁 (happy, sad, angry, cat, couple, shrug, love)
│   ├── saved/page.tsx             # 永久收藏夾 & 最近使用紀錄 (讀取 localStorage)
│   └── about/page.tsx             # 關於本站、跨平台字元說明、隱私權政策 (AdSense 必備)
├── sitemap.ts                     # 自動產生全語系 + 全分類 Sitemap
└── robots.ts


首頁 SEO Metadata（補齊 Kaomoji 核心詞）

⚬ EN (/en/ or /)
  ⚬ <title>: KaoPop | Free Kaomoji Maker & Copy Paste
  ⚬ <meta name="description">: Build and remix custom kaomoji in seconds with KaoPop. Start from templates, insert cute eyes, hands, and sparkles anywhere, and copy in one tap.
⚬ ZH-TW (/zh-tw/)
  ⚬ <title>: KaoPop | 顏文字自由拼貼產生器 & 一鍵複製
  ⚬ <meta name="description">: 手機最好點的顏文字自由拼貼與混搭工具！KaoPop 提供基礎模板、單邊自由插字、隨手剪貼托盤與跨平台安全提示，一鍵複製分享。
⚬ JA (/ja/)
  ⚬ <title>: KaoPop | 顔文字メーカー（自由組み合わせ・コピペ）
  ⚬ <meta name="description">: スマホで使いやすい顔文字メーカー。パーツを好きな位置に挿入してオリジナルの可愛い顔文字を作成し、ワンタップでコピー＆共有できます。
⚬ ES (/es/)
  ⚬ <title>: KaoPop | Creador de Kaomoji Gratis y Copiar/Pegar
  ⚬ <meta name="description">: Crea y mezcla tus propios kaomoji insertando ojos, gestos y brillos donde quieras. Diseñado para móvil y listo para copiar en un toque.

hreflang 規範

每頁 <head> 必須輸出 alternates.languages：

⚬ en: https://kaopop.app/en/...
⚬ zh-Hant-TW: https://kaopop.app/zh-tw/...
⚬ ja: https://kaopop.app/ja/...
⚬ es: https://kaopop.app/es/...
⚬ x-default: https://kaopop.app/en/...

3. 核心頁面資訊架構（Mobile First）

區塊 A：雙軌混合工作台（Hybrid Canvas，首屏 Sticky / 焦點區）

1. 快速模板列（Template Strip）
  ⚬ 預設載入一組基礎可愛模板（如 ( • ‿ • )），不讓畫布空白。
  ⚬ 提供 5～6 個熱門骨架縮圖（圓臉、舉手、趴著、翻桌、貓咪、情侶）點擊直接替換起手式。
2. 可編輯畫布與主要動作列
  ⚬ 支援游標定位的超大字級輸入區（自動縮放字級避免爆版）。
  ⚬ 主要按鈕：複製 (Copy)（點擊後短暫顯示 Copied! ✓）。
  ⚬ 次要按鈕：收藏 (♥)、隨機 (Shuffle)、分享連結 (Share URL)、清空。
3. 手機單手微調列（緊貼畫布下方，防呆核心）
  ⚬ ← / → 游標微移鍵：每次精準移動 1 個字元（解決手機手指難點進符號縫隙的問題）。
  ⚬ ⌫ 退格 與 ↶ 復原（Undo，支援至少 20 步）。
  ⚬ [單邊插入 / 對稱包覆] 切換開關：
    ⚬ 單邊模式（預設，支援不對稱創作）：點擊任何元件，直接插入目前游標位置（例如在右邊連點五顆星 ✧✧✧✧✧ 或單換左眼）。
    ⚬ 對稱模式：點擊臉框或雙手元件時，自動包覆在畫布左右兩側（如 ヽ( ... )ﾉ）。
4. 精簡零件抽屜（Parts Drawer）
  ⚬ 5 個分頁：臉框 (Frame) / 眼睛 (Eyes) / 嘴巴 (Mouth) / 手勢 (Arms) / 裝飾 (Decor)。
  ⚬ 同時收錄「單顆眼睛 / 單邊手勢」與「成對包覆元件」。
  ⚬ 跨平台安全度標記：高風險字元（部分系統易變豆腐方塊 □）顯示極小提示點。
  ⚬ 所有按鈕最小點擊熱區：>= 44px × 44px。

區塊 B：隨手剪貼托盤（Staging Tray，位於工作台與探索牆之間）

⚬ 輕量橫向捲動條，資料存於 localStorage（最多保留 8 筆，附「一鍵清空」）。
⚬ 互動方式：點擊托盤內的暫存項目時，跳出極簡雙選按鈕：
  1. 插入游標處（把別人的星芒尾巴或另一隻顏文字接進目前畫布）。
  2. 替換畫布（直接載入編輯）。

區塊 C：探索型打散主牆（Discovery Wall，首屏下方）

⚬ 頂部僅保留 6～8 個輕量情緒膠囊篩選（All / Cute / Happy / Sad / Angry / Cat / Couple / Shrug），避免多層樹狀選單。
⚬ 採用 Flex-wrap 自然流式排版，讓大小不一的顏文字像貼紙般散落，提升探索感。
⚬ 每張顏文字卡片提供三個直覺動作：
  1. 點擊文字本體：一鍵複製並寫入「最近使用」。
  2. + 圖示：加入上方「隨手剪貼托盤」（不中斷逛街動線）。
  3. ✎ 圖示：直接載入上方工作台並平滑捲動至畫布。

廣告版位預留（AdSense 安全區）

⚬ 位置 A：隨手剪貼托盤與探索主牆之間（預留足夠上下 margin 避免誤點）。
⚬ 位置 B：行動版底部固定 Anchor Banner（預留 pb-safe，不遮擋任何操作鍵）。
⚬ 原則：禁用全螢幕蓋版彈窗，複製與微調按鈕周圍 16px 內不放廣告。

4. 資料結構設計（TypeScript）

// src/types/kaomoji.ts
export type Locale = 'en' | 'zh-tw' | 'ja' | 'es';

export type PartCategory = 'frame' | 'eyes' | 'mouth' | 'arms' | 'decor';

export type InsertMode = 'single' | 'symmetric';

export interface KaomojiPart {
  id: string;
  category: PartCategory;
  // 單邊插入用的字串，例如 "✧", "◕", "ﾉ"
  value: string;
  // 可選：當處於「對稱模式」時，用來包覆畫布的左右字元，例如 left: "ヽ(", right: ")ﾉ"
  wrap?: {
    left: string;
    right: string;
  };
  safe: boolean; // true = iOS/Android/Win 顯示穩定
  tags: string[];
}

export interface CanvasState {
  text: string;
  cursorPos: number;
  insertMode: InsertMode;
  history: string[]; // 供 Undo 使用
}

export interface PresetKaomoji {
  id: string;
  text: string;
  category: 'happy' | 'sad' | 'angry' | 'cat' | 'love' | 'shrug' | 'couple';
  safe: boolean;
  isTemplate?: boolean; // true 代表可出現在工作台上方的「快速模板列」
}


5. MVP 開發步驟（Cursor 執行順序）

1. Step 1：建立專案骨架、[lang] 多語系路由、字典檔 (src/i18n/dictionaries/*.json)、src/types/kaomoji.ts、sitemap.ts / robots.ts。
2. Step 2：建立 src/data/parts.ts（含單邊零件與對稱包覆元件，約 80～120 個高相容符號）與 src/data/presets.ts（含 6 個快速模板與約 60～100 組探索牆顏文字）。
3. Step 3：實作雙軌混合工作台（素顏 Mobile First）：快速模板切換、游標定位插入、← / → 微移、⌫ / ↶ Undo、[單邊 / 對稱] 切換、一鍵複製、Shuffle、?k= URL 還原。
4. Step 4：實作隨手剪貼托盤與探索型打散主牆（點文字複製 / + 進托盤 / ✎ 帶入畫布），並接通 localStorage 與 /[lang]/saved 頁面。
5. Step 5：補齊 SEO 分類專頁、About / Privacy Policy 頁面與 AdSense 預留位，部署至 Vercel 驗證手機實機手感。


---

### 進 Cursor 的第一步指令
存好檔案後，直接把這段貼給 Cursor 跑骨架即可：
> *「請閱讀 `@docs/spec.md`，幫我完成 Step 1 的專案目錄結構、四語系字典（en / zh-tw / ja / es）、`src/types/kaomoji.ts` 與 `sitemap.ts` / `robots.ts`，暫時只做素顏骨架、不要刻視覺風格。」*

<FollowUp label="需要我直接幫你把 Step 2 用的 src/data/parts.ts 種子資料（含單邊零件與對稱包覆元件）先寫好嗎？" query="請依照最新版的 docs/spec.md 型別定義，幫我生成 KaoPop MVP 用的 src/data/parts.ts 種子資料，包含臉框、單眼/雙眼、嘴巴、單邊/對稱手勢與裝飾符號，並標記跨平台安全度。"/>

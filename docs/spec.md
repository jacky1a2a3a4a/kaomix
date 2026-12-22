# Project Spec: KaoPop — Multilingual Kaomoji Builder & Directory (MVP)

- **Brand Name**: KaoPop
- **Domain**: `https://kaopop.app`
- **Core Positioning**: 結合「**自由拼貼工作台**（勝過純列表老站）」與「**分類速查列表**（承接 SEO 自然流量）」。
- **Monetization**: Google AdSense（低干擾版位）＋ 高回訪工具體驗（免登入收藏、一鍵分享）。
- **Technical Principle**: 純前端 / 靜態生成（SSG），**零後端資料庫成本**，部署於 Vercel / Cloudflare Pages。
- **Target Device**: Mobile First（單手拇指操作優先），桌機版維持寬敞對稱的視覺留白。

---

## 1. 技術棧
- **Framework**: Next.js (App Router) + TypeScript
- **Styling**: Tailwind CSS（MVP 骨架階段先採素顏灰白框，驗證操作流暢度後再套風格）
- **i18n**: 多語系子目錄路由（`en`, `zh-tw`, `ja`, 預留 `es`）
- **State & Storage**: React State + `localStorage`（收藏、最近使用、語系偏好）
- **URL Sync**: 透過 URL Search Params (`?k=...`) 分享與還原當前拼貼狀態

---

## 2. 多語系 SEO 路由與 Meta 配置

```text
src/app/
├── [lang]/                        # en (預設) | zh-tw | ja | es
│   ├── layout.tsx                 # 注入語系、metadata、hreflang、AdSense Script
│   ├── page.tsx                   # 雙層混合首頁：拼貼工作台 + 分類速查列表
│   ├── kaomoji/
│   │   └── [category]/page.tsx    # 長尾 SEO 分類專頁 (happy, sad, angry, cat, couple, shrug, love)
│   ├── saved/page.tsx             # 收藏夾 & 最近使用紀錄 (讀取 localStorage)
│   └── about/page.tsx             # 關於本站、跨平台字元說明、隱私權政策 (AdSense 必備)
├── sitemap.ts                     # 自動產生全語系 + 全分類 Sitemap
└── robots.ts


首頁 SEO Metadata（補齊 Kaomoji 核心詞）

⚬ EN (/en/ or /)
  ⚬ <title>: KaoPop | Free Kaomoji Maker & Copy Paste
  ⚬ <meta name="description">: Build custom kaomoji in seconds with KaoPop. Mix and match cute eyes, mouths, and arms, check cross-platform compatibility, and copy in one tap.
⚬ ZH-TW (/zh-tw/)
  ⚬ <title>: KaoPop | 顏文字自由拼貼產生器 & 一鍵複製
  ⚬ <meta name="description">: 手機最好點的顏文字自由拼貼工具！KaoPop 提供臉框、眼睛、嘴巴、手勢積木，支援跨平台安全顯示提示、隨機生成與一鍵複製。
⚬ JA (/ja/)
  ⚬ <title>: KaoPop | 顔文字メーカー（自由組み合わせ・コピペ）
  ⚬ <meta name="description">: スマホで使いやすい顔文字メーカー。パーツを組み合わせてオリジナルの可愛い顔文字を作成し、ワンタップでコピー＆共有できます。
⚬ ES (/es/)
  ⚬ <title>: KaoPop | Creador de Kaomoji Gratis y Copiar/Pegar
  ⚬ <meta name="description">: Crea tus propios kaomoji combinando ojos, bocas y gestos. Diseñado para móvil, compatible entre plataformas y listo para copiar en un toque.

hreflang 規範

每頁 <head> 必須輸出 alternates.languages：

⚬ en: https://kaopop.app/en/...
⚬ zh-Hant-TW: https://kaopop.app/zh-tw/...
⚬ ja: https://kaopop.app/ja/...
⚬ es: https://kaopop.app/es/...
⚬ x-default: https://kaopop.app/en/...

3. 雙層混合首頁（Mobile First 資訊架構）

第一層（首屏 Above the Fold）：自由拼貼工作台

1. Sticky 預覽與操作列
  ⚬ 超大字級即時顯示目前拼貼結果（支援自動縮放字級避免長字串爆版）。
  ⚬ 主要按鈕：複製 (Copy)（點擊後文字短暫變為 Copied! ✓）。
  ⚬ 次要按鈕：收藏 (♥)、隨機 (Shuffle)、分享連結 (Share URL)。
2. 零件選擇分頁（Tabs）
  ⚬ 5 個分類：臉框 (Frame) / 眼睛 (Eyes) / 嘴巴 (Mouth) / 手勢 (Arms) / 裝飾 (Decor)。
  ⚬ 跨平台安全度標記：高風險字元（部分系統易變豆腐方塊 □）顯示小提示點。
  ⚬ 按鈕最小點擊熱區：>= 44px × 44px。

第二層（首屏下方）：分類速查列表（SEO + 快速複製）

⚬ 水平可滑動的分類膠囊篩選（All / Cute / Happy / Sad / Angry / Cat / Couple / Shrug）。
⚬ 每張顏文字卡片採「雙重點擊設計」：
  ⚬ 點擊文字主體 → 直接一鍵複製並寫入「最近使用」。
  ⚬ 點擊右側編輯圖示 (Edit / ✎) → 將該組顏文字載入上方拼貼工作台，並平滑捲動至工作台微調。

廣告版位預留（AdSense 安全區）

⚬ 位置 A：拼貼工作台與分類列表之間（保留足夠 margin 避免誤點）。
⚬ 位置 B：行動版底部固定 Anchor Banner（不遮擋底部按鈕與 pb-safe）。
⚬ 原則：禁用全螢幕蓋版彈窗，複製按鈕周圍 16px 內不放廣告。

4. 資料結構設計（TypeScript）

// src/types/kaomoji.ts
export type Locale = 'en' | 'zh-tw' | 'ja' | 'es';

export type PartCategory = 'frame' | 'eyes' | 'mouth' | 'arms' | 'decor';

export interface KaomojiPart {
  id: string;
  category: PartCategory;
  // 若為 frame/arms 需包含占位符 {{face}}，例如 "ヽ({{face}})ﾉ" 或 "({{face}})"
  value: string;
  safe: boolean; // true = iOS/Android/Win 顯示穩定
  tags: string[];
}

export interface BuilderState {
  frameId: string;
  eyesId: string;
  mouthId: string;
  armsId: string;
  decorLeft?: string;
  decorRight?: string;
}

export interface PresetKaomoji {
  id: string;
  text: string;
  category: 'happy' | 'sad' | 'angry' | 'cat' | 'love' | 'shrug' | 'couple';
  safe: boolean;
  parts?: Partial<BuilderState>;
}


5. MVP 開發步驟（Cursor 執行順序）

1. Step 1：建立專案骨架、[lang] 多語系路由、字典檔 (src/i18n/dictionaries/*.json) 與 src/types/kaomoji.ts、sitemap.ts。
2. Step 2：建立 src/data/parts.ts（約 80～120 個高相容安全零件）與 src/data/presets.ts（約 60～100 組熱門分類顏文字）。
3. Step 3：實作自由拼貼工作台（素顏 Mobile First 版）：組裝邏輯、Sticky 預覽列、一鍵複製、Shuffle、?k= URL 分享還原。
4. Step 4：實作分類速查列表（點文字複製 / 點圖示帶入編輯）與 /[lang]/saved 頁面（localStorage）。
5. Step 5：實作 SEO 分類專頁與 About / Privacy Policy 頁面，部署至 Vercel 並提交 Sitemap。


---

### 下一步進 Cursor 的第一句指令
你開好 Next.js 專案並放進 `docs/spec.md` 後，直接丟這句給 Cursor 就好：
> *「請閱讀 `@docs/spec.md`，幫我完成 Step 1 的專案目錄結構、多語系字典（en / zh-tw / ja / es）、`src/types/kaomoji.ts` 與 `sitemap.ts` / `robots.ts`，暫時只做最簡素顏骨架、不要刻視覺風格。」*

<FollowUp label="要我現在順便幫你把 Step 2 需要的首批安全零件清單（parts.ts）生出來備用嗎？" query="請幫我直接生成 KaoPop MVP 用的 src/data/parts.ts 種子資料，包含 frame、eyes、mouth、arms、decor 五類高相容安全 Unicode 符號，讓我在 Cursor 完成 Step 1 後可以直接貼上。"/>
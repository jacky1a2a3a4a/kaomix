// Types
import type { PresetKaomoji } from "@/types/kaomoji";

// 快速模板與探索牆預設顏文字
export const PRESET_KAOMOJI: PresetKaomoji[] = [
  // Templates
  { id: "tpl-round", text: "( • ‿ • )", category: "happy", safe: false, isTemplate: true },
  { id: "tpl-cheer", text: "＼(^o^)／", category: "happy", safe: true, isTemplate: true },
  { id: "tpl-lie", text: "(_ _)。oO", category: "sad", safe: true, isTemplate: true },
  { id: "tpl-flip", text: "(╯°□°)╯︵ ┻━┻", category: "angry", safe: false, isTemplate: true },
  { id: "tpl-cat", text: "(=^・ω・^=)", category: "cat", safe: true, isTemplate: true },
  { id: "tpl-couple", text: "(´▽`)♡(´▽`)", category: "couple", safe: false, isTemplate: true },

  // Happy
  { id: "happy-classic", text: "(^_^)", category: "happy", safe: true },
  { id: "happy-wide", text: "(^o^)", category: "happy", safe: true },
  { id: "happy-grin", text: "(^▽^)", category: "happy", safe: false },
  { id: "happy-jp", text: "(´∀`)", category: "happy", safe: true },
  { id: "happy-soft", text: "(´▽`)", category: "happy", safe: false },
  { id: "happy-star", text: "(★‿★)", category: "happy", safe: false },
  { id: "happy-wave", text: "(^_^)／", category: "happy", safe: true },
  { id: "happy-banzai", text: "ヽ(^o^)ノ", category: "happy", safe: true },
  { id: "happy-dance", text: "♪(^∇^*)", category: "happy", safe: false },
  { id: "happy-sparkle", text: "☆*:.｡.o(^▽^)o.｡.:*☆", category: "happy", safe: false },
  { id: "happy-wink", text: "(^_−)☆", category: "happy", safe: true },
  { id: "happy-blush", text: "(*^_^*)", category: "happy", safe: true },
  { id: "happy-round", text: "(•‿•)", category: "happy", safe: false },
  { id: "happy-cheer", text: "＼(＾▽＾)／", category: "happy", safe: false },

  // Sad
  { id: "sad-classic", text: "(T_T)", category: "sad", safe: true },
  { id: "sad-soft", text: "(;_;)", category: "sad", safe: true },
  { id: "sad-jp", text: "(´；ω；`)", category: "sad", safe: true },
  { id: "sad-down", text: "(._.)", category: "sad", safe: true },
  { id: "sad-sigh", text: "(´-ω-`)", category: "sad", safe: true },
  { id: "sad-cry", text: "(ToT)", category: "sad", safe: true },
  { id: "sad-tears", text: "(つ﹏⊂)", category: "sad", safe: false },
  { id: "sad-gloom", text: "(´･_･`)", category: "sad", safe: true },
  { id: "sad-quiet", text: "(´-`)", category: "sad", safe: true },
  { id: "sad-hug", text: "(つω`｡)", category: "sad", safe: true },
  { id: "sad-rain", text: "(´；д；`)", category: "sad", safe: true },
  { id: "sad-small", text: "(´･ω･`)", category: "sad", safe: true },

  // Angry
  { id: "angry-classic", text: "(｀皿´)", category: "angry", safe: false },
  { id: "angry-sharp", text: "(｀ε´)", category: "angry", safe: true },
  { id: "angry-mad", text: "(╬`益´)", category: "angry", safe: false },
  { id: "angry-stare", text: "(¬_¬)", category: "angry", safe: false },
  { id: "angry-pout", text: "(｀へ´)", category: "angry", safe: true },
  { id: "angry-rage", text: "(ノ｀Д´)ノ", category: "angry", safe: true },
  { id: "angry-table", text: "(ノ｀Д)ノ彡┻━┻", category: "angry", safe: false },
  { id: "angry-fight", text: "(ง •̀_•́)ง", category: "angry", safe: false },
  { id: "angry-side", text: "(｀ー´)", category: "angry", safe: true },
  { id: "angry-grr", text: "(｀Д´)", category: "angry", safe: true },
  { id: "angry-point", text: "(｀⌒´メ)", category: "angry", safe: false },
  { id: "angry-steam", text: "(｀ε´*)", category: "angry", safe: true },

  // Cat
  { id: "cat-classic", text: "(=^・^=)", category: "cat", safe: true },
  { id: "cat-dot", text: "(=^‥^=)", category: "cat", safe: true },
  { id: "cat-smile", text: "(=｀ω´=)", category: "cat", safe: true },
  { id: "cat-happy", text: "(=^▽^=)", category: "cat", safe: false },
  { id: "cat-sleep", text: "(=-ω-=)", category: "cat", safe: true },
  { id: "cat-wink", text: "(=^・ω・^)", category: "cat", safe: true },
  { id: "cat-paw", text: "(=①ω①=)", category: "cat", safe: false },
  { id: "cat-soft", text: "(^・ω・^ )", category: "cat", safe: true },
  { id: "cat-love", text: "(=♡ω♡=)", category: "cat", safe: true },
  { id: "cat-sad", text: "(=；ェ；=)", category: "cat", safe: true },
  { id: "cat-angry", text: "(=｀ェ´=)", category: "cat", safe: true },
  { id: "cat-wave", text: "(=^・^=)ﾉ", category: "cat", safe: true },

  // Love
  { id: "love-classic", text: "(♡˙︶˙♡)", category: "love", safe: false },
  { id: "love-heart-eyes", text: "(♥_♥)", category: "love", safe: false },
  { id: "love-soft", text: "(´♡‿♡`)", category: "love", safe: false },
  { id: "love-kiss", text: "(^ε^)-☆Chu!!", category: "love", safe: true },
  { id: "love-shy", text: "(*/ω＼*)", category: "love", safe: true },
  { id: "love-hug", text: "(つ≧▽≦)つ", category: "love", safe: false },
  { id: "love-star", text: "(♡μ_μ)", category: "love", safe: false },
  { id: "love-jp", text: "(´ε｀ )♡", category: "love", safe: true },
  { id: "love-spark", text: "♡＼(￣▽￣)／♡", category: "love", safe: false },
  { id: "love-plain", text: "(^_^)♡", category: "love", safe: true },

  // Shrug
  { id: "shrug-classic", text: "¯\\_(ツ)_/¯", category: "shrug", safe: true },
  { id: "shrug-round", text: "╮(╯_╰)╭", category: "shrug", safe: false },
  { id: "shrug-plain", text: "┐(´ー`)┌", category: "shrug", safe: false },
  { id: "shrug-bored", text: "┐(￣ヘ￣)┌", category: "shrug", safe: false },
  { id: "shrug-smile", text: "╮(＾▽＾)╭", category: "shrug", safe: false },
  { id: "shrug-why", text: "乁( •_• )ㄏ", category: "shrug", safe: false },
  { id: "shrug-meh", text: "┐(´д`)┌", category: "shrug", safe: false },
  { id: "shrug-easy", text: "¯\\_(⊙_ʖ⊙)_/¯", category: "shrug", safe: false },
  { id: "shrug-jp", text: "┐(´∀｀)┌", category: "shrug", safe: false },
  { id: "shrug-soft", text: "╮(￣ω￣;)╭", category: "shrug", safe: false },

  // Couple
  { id: "couple-pairface", text: "(♡˙︶˙♡)人(♡˙︶˙♡)", category: "couple", safe: false },
  { id: "couple-kiss", text: "( ˘ ³˘)♥(´ε｀ )", category: "couple", safe: false },
  { id: "couple-hold", text: "(•ө•)♡", category: "couple", safe: false },
  { id: "couple-pair", text: "(●´ω｀●)♡", category: "couple", safe: false },
  { id: "couple-happy", text: "(≧◡≦)♡(≧◡≦)", category: "couple", safe: false },
  { id: "couple-hug", text: "(⊃｡•́‿•̀｡)⊃", category: "couple", safe: false },
  { id: "couple-walk", text: "(´｡• ᵕ •｡`) ♡", category: "couple", safe: false },
  { id: "couple-plain", text: "(^_^)♡(^_^)", category: "couple", safe: true },
  { id: "couple-soft", text: "(´∀`)♡(´∀`)", category: "couple", safe: true },
  { id: "couple-star", text: "♡(ӦｖӦ｡)", category: "couple", safe: false },
];

// 取出工作台快速模板
export const getTemplatePresets = () =>
  PRESET_KAOMOJI.filter((preset) => preset.isTemplate);

// 依分類取出預設顏文字
export const getPresetsByCategory = (category: PresetKaomoji["category"]) =>
  PRESET_KAOMOJI.filter((preset) => preset.category === category);

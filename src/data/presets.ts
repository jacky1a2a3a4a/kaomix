// Types
import type { PresetKaomoji } from "@/types/kaomoji";

// Utils & Configs
import { PRESET_KAOMOJI_EXTRA } from "@/data/presets-extra";
import { PRESET_KAOMOJI_EXTRA_FILL } from "@/data/presets-extra-fill";

// 快速模板、圖鑑與探索牆預設顏文字
const PRESET_KAOMOJI_BASE: PresetKaomoji[] = [
  // Templates
  { id: "tpl-round", text: "( • ‿ • )", category: "happy", tags: ["happy", "cute"], addedAt: "2026-10-15", safe: false, isTemplate: true },
  { id: "tpl-cheer", text: "＼(^o^)／", category: "happy", tags: ["happy", "打招呼", "揮手"], addedAt: "2026-10-15", safe: true, isTemplate: true },
  { id: "tpl-lie", text: "(_ _)。oO", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true, isTemplate: true },
  { id: "tpl-flip", text: "(╯°□°)╯︵ ┻━┻", category: "angry", tags: ["angry", "翻桌"], addedAt: "2026-10-15", safe: false, isTemplate: true },
  { id: "tpl-cat", text: "(=^・ω・^=)", category: "cat", tags: ["cat", "animal"], addedAt: "2026-10-15", safe: true, isTemplate: true },
  { id: "tpl-couple", text: "(´▽`)♡(´▽`)", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: false, isTemplate: true },

  // Happy
  { id: "happy-classic", text: "(^_^)", category: "happy", tags: ["happy"], addedAt: "2026-10-15", safe: true },
  { id: "happy-wide", text: "(^o^)", category: "happy", tags: ["happy"], addedAt: "2026-10-15", safe: true },
  { id: "happy-grin", text: "(^▽^)", category: "happy", tags: ["happy"], addedAt: "2026-10-15", safe: false },
  { id: "happy-jp", text: "(´∀`)", category: "happy", tags: ["happy"], addedAt: "2026-10-15", safe: true },
  { id: "happy-soft", text: "(´▽`)", category: "happy", tags: ["happy", "cute"], addedAt: "2026-10-15", safe: false },
  { id: "happy-star", text: "(★‿★)", category: "happy", tags: ["happy", "cute", "星星"], addedAt: "2026-10-15", safe: false },
  { id: "happy-wave", text: "(^_^)／", category: "happy", tags: ["happy", "打招呼", "揮手"], addedAt: "2026-10-15", safe: true },
  { id: "happy-banzai", text: "ヽ(^o^)ノ", category: "happy", tags: ["happy", "打招呼", "揮手"], addedAt: "2026-10-15", safe: true },
  { id: "happy-dance", text: "♪(^∇^*)", category: "happy", tags: ["happy", "揮手"], addedAt: "2026-10-15", safe: false },
  { id: "happy-sparkle", text: "☆*:.｡.o(^▽^)o.｡.:*☆", category: "happy", tags: ["happy", "cute", "festival", "慶祝", "星星"], addedAt: "2026-10-15", safe: false },
  { id: "happy-wink", text: "(^_−)☆", category: "happy", tags: ["happy", "星星"], addedAt: "2026-10-15", safe: true },
  { id: "happy-blush", text: "(*^_^*)", category: "happy", tags: ["happy", "cute", "害羞", "shy"], addedAt: "2026-10-15", safe: true },
  { id: "happy-round", text: "(•‿•)", category: "happy", tags: ["happy", "cute"], addedAt: "2026-10-15", safe: false },
  { id: "happy-cheer", text: "＼(＾▽＾)／", category: "happy", tags: ["happy"], addedAt: "2026-10-15", safe: false },

  // Sad
  { id: "sad-classic", text: "(T_T)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-soft", text: "(;_;)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-jp", text: "(´；ω；`)", category: "sad", tags: ["sad", "害羞", "shy"], addedAt: "2026-10-15", safe: true },
  { id: "sad-down", text: "(._.)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-sigh", text: "(´-ω-`)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-cry", text: "(ToT)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-tears", text: "(つ﹏⊂)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: false },
  { id: "sad-gloom", text: "(´･_･`)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-quiet", text: "(´-`)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-hug", text: "(つω`｡)", category: "sad", tags: ["sad", "擁抱", "hug"], addedAt: "2026-10-15", safe: true },
  { id: "sad-rain", text: "(´；д；`)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },
  { id: "sad-small", text: "(´･ω･`)", category: "sad", tags: ["sad"], addedAt: "2026-10-15", safe: true },

  // Angry
  { id: "angry-classic", text: "(｀皿´)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: false },
  { id: "angry-sharp", text: "(｀ε´)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: true },
  { id: "angry-mad", text: "(╬`益´)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: false },
  { id: "angry-stare", text: "(¬_¬)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: false },
  { id: "angry-pout", text: "(｀へ´)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: true },
  { id: "angry-rage", text: "(ノ｀Д´)ノ", category: "angry", tags: ["angry", "揮手"], addedAt: "2026-10-15", safe: true },
  { id: "angry-table", text: "(ノ｀Д)ノ彡┻━┻", category: "angry", tags: ["angry", "翻桌"], addedAt: "2026-10-15", safe: false },
  { id: "angry-fight", text: "(ง •̀_•́)ง", category: "angry", tags: ["angry", "揮手"], addedAt: "2026-10-15", safe: false },
  { id: "angry-side", text: "(｀ー´)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: true },
  { id: "angry-grr", text: "(｀Д´)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: true },
  { id: "angry-point", text: "(｀⌒´メ)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: false },
  { id: "angry-steam", text: "(｀ε´*)", category: "angry", tags: ["angry"], addedAt: "2026-10-15", safe: true },

  // Cat
  { id: "cat-classic", text: "(=^・^=)", category: "cat", tags: ["cat", "animal"], addedAt: "2026-10-15", safe: true },
  { id: "cat-dot", text: "(=^‥^=)", category: "cat", tags: ["cat", "animal"], addedAt: "2026-10-15", safe: true },
  { id: "cat-smile", text: "(=｀ω´=)", category: "cat", tags: ["cat", "animal"], addedAt: "2026-10-15", safe: true },
  { id: "cat-happy", text: "(=^▽^=)", category: "cat", tags: ["cat", "animal", "happy"], addedAt: "2026-10-15", safe: false },
  { id: "cat-sleep", text: "(=-ω-=)", category: "cat", tags: ["cat", "animal", "想睡", "sleepy"], addedAt: "2026-10-15", safe: true },
  { id: "cat-wink", text: "(=^・ω・^)", category: "cat", tags: ["cat", "animal"], addedAt: "2026-10-15", safe: true },
  { id: "cat-paw", text: "(=①ω①=)", category: "cat", tags: ["cat", "animal"], addedAt: "2026-10-15", safe: false },
  { id: "cat-soft", text: "(^・ω・^ )", category: "cat", tags: ["cat", "animal", "cute"], addedAt: "2026-10-15", safe: true },
  { id: "cat-love", text: "(=♡ω♡=)", category: "cat", tags: ["cat", "animal", "love", "愛心"], addedAt: "2026-10-15", safe: true },
  { id: "cat-sad", text: "(=；ェ；=)", category: "cat", tags: ["cat", "animal", "sad"], addedAt: "2026-10-15", safe: true },
  { id: "cat-angry", text: "(=｀ェ´=)", category: "cat", tags: ["cat", "animal", "angry"], addedAt: "2026-10-15", safe: true },
  { id: "cat-wave", text: "(=^・^=)ﾉ", category: "cat", tags: ["cat", "animal", "打招呼", "揮手"], addedAt: "2026-10-15", safe: true },

  // Love
  { id: "love-classic", text: "(♡˙︶˙♡)", category: "love", tags: ["love", "cute", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "love-heart-eyes", text: "(♥_♥)", category: "love", tags: ["love", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "love-soft", text: "(´♡‿♡`)", category: "love", tags: ["love", "cute", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "love-kiss", text: "(^ε^)-☆Chu!!", category: "love", tags: ["love", "愛心", "星星"], addedAt: "2026-10-15", safe: true },
  { id: "love-shy", text: "(*/ω＼*)", category: "love", tags: ["love", "cute", "害羞", "shy"], addedAt: "2026-10-15", safe: true },
  { id: "love-hug", text: "(つ≧▽≦)つ", category: "love", tags: ["love", "擁抱", "hug"], addedAt: "2026-10-15", safe: false },
  { id: "love-star", text: "(♡μ_μ)", category: "love", tags: ["love", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "love-jp", text: "(´ε｀ )♡", category: "love", tags: ["love", "愛心"], addedAt: "2026-10-15", safe: true },
  { id: "love-spark", text: "♡＼(￣▽￣)／♡", category: "love", tags: ["love", "happy", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "love-plain", text: "(^_^)♡", category: "love", tags: ["love", "happy", "愛心"], addedAt: "2026-10-15", safe: true },

  // Shrug
  { id: "shrug-classic", text: "¯\\_(ツ)_/¯", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: true },
  { id: "shrug-round", text: "╮(╯_╰)╭", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-plain", text: "┐(´ー`)┌", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-bored", text: "┐(￣ヘ￣)┌", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-smile", text: "╮(＾▽＾)╭", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-why", text: "乁( •_• )ㄏ", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-meh", text: "┐(´д`)┌", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-easy", text: "¯\\_(⊙_ʖ⊙)_/¯", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-jp", text: "┐(´∀｀)┌", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },
  { id: "shrug-soft", text: "╮(￣ω￣;)╭", category: "shrug", tags: ["shrug"], addedAt: "2026-10-15", safe: false },

  // Couple
  { id: "couple-pairface", text: "(♡˙︶˙♡)人(♡˙︶˙♡)", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "couple-kiss", text: "( ˘ ³˘)♥(´ε｀ )", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "couple-hold", text: "(•ө•)♡", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "couple-pair", text: "(●´ω｀●)♡", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "couple-happy", text: "(≧◡≦)♡(≧◡≦)", category: "couple", tags: ["couple", "love", "happy", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "couple-hug", text: "(⊃｡•́‿•̀｡)⊃", category: "couple", tags: ["couple", "love", "擁抱", "hug"], addedAt: "2026-10-15", safe: false },
  { id: "couple-walk", text: "(´｡• ᵕ •｡`) ♡", category: "couple", tags: ["couple", "love", "cute", "愛心"], addedAt: "2026-10-15", safe: false },
  { id: "couple-plain", text: "(^_^)♡(^_^)", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: true },
  { id: "couple-soft", text: "(´∀`)♡(´∀`)", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: true },
  { id: "couple-star", text: "♡(ӦｖӦ｡)", category: "couple", tags: ["couple", "love", "愛心"], addedAt: "2026-10-15", safe: false },

  // Animal
  { id: "animal-bear", text: "ʕ•ᴥ•ʔ", category: "animal", tags: ["animal", "熊", "bear"], addedAt: "2026-12-20", safe: false },
  { id: "animal-bear-happy", text: "ʕ≧ᴥ≦ʔ", category: "animal", tags: ["animal", "happy", "熊"], addedAt: "2026-12-20", safe: false },
  { id: "animal-bear-wave", text: "ʕ•ᴥ•ʔﾉ", category: "animal", tags: ["animal", "熊", "打招呼", "揮手"], addedAt: "2026-12-20", safe: false },
  { id: "animal-bear-hug", text: "ʕっ•ᴥ•ʔっ", category: "animal", tags: ["animal", "love", "熊", "擁抱", "hug"], addedAt: "2026-12-20", safe: false },
  { id: "animal-rabbit", text: "∪･ω･∪", category: "animal", tags: ["animal", "兔", "rabbit", "cute"], addedAt: "2026-12-20", safe: false },
  { id: "animal-rabbit-happy", text: "U^ｪ^U", category: "animal", tags: ["animal", "兔", "happy"], addedAt: "2026-12-20", safe: true },
  { id: "animal-dog", text: "U・ᴥ・U", category: "animal", tags: ["animal", "狗", "dog"], addedAt: "2026-12-20", safe: false },
  { id: "animal-dog-wave", text: "U^ｪ^Uﾉ", category: "animal", tags: ["animal", "狗", "打招呼", "揮手"], addedAt: "2026-12-20", safe: true },
  { id: "animal-pig", text: "(｀(エ)´)ﾉ", category: "animal", tags: ["animal"], addedAt: "2026-12-20", safe: true },
  { id: "animal-bear-love", text: "ʕ•ᴥ•ʔ♡", category: "animal", tags: ["animal", "love", "熊", "愛心"], addedAt: "2026-12-20", safe: false },

  // Cute
  { id: "cute-sparkle", text: "✧(•‿•)✧", category: "cute", tags: ["cute", "happy", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "cute-flower", text: "(◕‿◕✿)", category: "cute", tags: ["cute", "happy", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "cute-soft", text: "(´｡• ᵕ •｡`)", category: "cute", tags: ["cute"], addedAt: "2026-12-20", safe: false },
  { id: "cute-blush", text: "(｡•́‿•̀｡)", category: "cute", tags: ["cute", "害羞", "shy"], addedAt: "2026-12-20", safe: false },
  { id: "cute-star-eyes", text: "(★ω★)", category: "cute", tags: ["cute", "happy", "星星"], addedAt: "2026-12-20", safe: true },
  { id: "cute-music", text: "♪(´▽｀)", category: "cute", tags: ["cute", "happy"], addedAt: "2026-12-20", safe: false },
  { id: "cute-hearts", text: "(´♡ω♡`)", category: "cute", tags: ["cute", "love", "愛心"], addedAt: "2026-12-20", safe: false },
  { id: "cute-wink", text: "(^_~)☆", category: "cute", tags: ["cute", "happy", "星星"], addedAt: "2026-12-20", safe: true },
  { id: "cute-small", text: "(•ө•)", category: "cute", tags: ["cute"], addedAt: "2026-12-20", safe: false },
  { id: "cute-hands", text: "ヽ(・∀・)ﾉ", category: "cute", tags: ["cute", "happy", "打招呼", "揮手"], addedAt: "2026-12-20", safe: true },
  { id: "cute-spark", text: "(*≧ω≦)", category: "cute", tags: ["cute", "happy"], addedAt: "2026-12-20", safe: false },
  { id: "cute-moon", text: "(☾‿☾)", category: "cute", tags: ["cute"], addedAt: "2026-12-20", safe: false },

  // Jirai
  { id: "jirai-cross", text: "✞(´；ω；｀)✞", category: "jirai", tags: ["jirai", "sad", "地雷", "地雷系"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-tear", text: "(╥﹏╥)✞", category: "jirai", tags: ["jirai", "sad", "地雷系"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-ribbon", text: "୨୧(´；ω；｀)୨୧", category: "jirai", tags: ["jirai", "sad", "地雷系", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-heart", text: "♡̶(´；ω；｀)♡̶", category: "jirai", tags: ["jirai", "sad", "地雷系", "愛心"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-wing", text: "ʚ(´；ω；｀)ɞ", category: "jirai", tags: ["jirai", "sad", "地雷系", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-cross-happy", text: "✞(´；▽；｀)✞", category: "jirai", tags: ["jirai", "地雷系"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-small", text: "(´；︵；｀)✝︎", category: "jirai", tags: ["jirai", "sad", "地雷系"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-frame", text: "꒰ঌ(´；ω；｀)໒꒱", category: "jirai", tags: ["jirai", "sad", "地雷系", "frame"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-dot", text: "·̩͙(´；ω；｀)·̩͙", category: "jirai", tags: ["jirai", "sad", "地雷系"], addedAt: "2026-12-20", safe: false },
  { id: "jirai-double", text: "✟(╥﹏╥)✞", category: "jirai", tags: ["jirai", "sad", "地雷系"], addedAt: "2026-12-20", safe: false },

  // Ryousan
  { id: "ryousan-star", text: "☆彡(★ω★)彡☆", category: "ryousan", tags: ["ryousan", "cute", "happy", "量產", "量產型", "星星"], addedAt: "2026-12-20", safe: true },
  { id: "ryousan-wing", text: "꒰ঌ(^▽^)໒꒱", category: "ryousan", tags: ["ryousan", "cute", "happy", "量產型"], addedAt: "2026-12-20", safe: false },
  { id: "ryousan-ribbon", text: "୨୧(≧▽≦)୨୧", category: "ryousan", tags: ["ryousan", "cute", "happy", "量產型", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "ryousan-spark", text: "✧･ﾟ(★▽★)･ﾟ✧", category: "ryousan", tags: ["ryousan", "cute", "量產型", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "ryousan-heart", text: "♡⃛(★ω★)♡⃛", category: "ryousan", tags: ["ryousan", "love", "量產型", "愛心", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "ryousan-frame", text: "⋆｡˚꒰ঌ(´▽`)໒꒱˚｡⋆", category: "ryousan", tags: ["ryousan", "cute", "量產型", "frame"], addedAt: "2026-12-20", safe: false },
  { id: "ryousan-wink", text: "☆彡(^_−)☆彡☆", category: "ryousan", tags: ["ryousan", "happy", "量產型", "星星"], addedAt: "2026-12-20", safe: true },
  { id: "ryousan-cheer", text: "୨୧＼(^o^)／୨୧", category: "ryousan", tags: ["ryousan", "happy", "量產型", "打招呼", "揮手", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "ryousan-bow", text: "⋆｡°✩(★‿★)✩°｡⋆", category: "ryousan", tags: ["ryousan", "cute", "量產型", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "ryousan-double", text: "☆彡☆彡(≧▽≦)☆彡☆彡", category: "ryousan", tags: ["ryousan", "happy", "量產型", "星星"], addedAt: "2026-12-20", safe: true },

  // Festival
  { id: "festival-birthday", text: "☆彡(^o^)🎂", category: "festival", tags: ["festival", "happy", "生日", "birthday", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "festival-cake", text: "(´▽`)ﾉ🎂", category: "festival", tags: ["festival", "happy", "生日", "birthday", "蛋糕"], addedAt: "2026-12-20", safe: false },
  { id: "festival-gift", text: "🎁(^▽^)🎁", category: "festival", tags: ["festival", "happy", "生日", "禮物"], addedAt: "2026-12-20", safe: false },
  { id: "festival-party", text: "ヽ(´▽｀)ノ🎉", category: "festival", tags: ["festival", "happy", "慶祝"], addedAt: "2026-12-20", safe: false },
  { id: "festival-xmas", text: "☆ﾟ.*･｡ﾟ🎄(^▽^)🎄", category: "festival", tags: ["festival", "happy", "聖誕", "christmas", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "festival-xmas-tree", text: "★彡(^o^)彡★", category: "festival", tags: ["festival", "happy", "聖誕", "星星"], addedAt: "2026-12-20", safe: true },
  { id: "festival-newyear", text: "🎍(^_^)🎍", category: "festival", tags: ["festival", "happy", "新年", "newyear"], addedAt: "2026-12-20", safe: false },
  { id: "festival-year-end", text: "✩°｡⋆⸜(ू˙꒳​˙ )", category: "festival", tags: ["festival", "年末", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "festival-spark", text: "☆*:.｡.o(≧▽≦)o.｡.:*☆", category: "festival", tags: ["festival", "happy", "慶祝", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "festival-heart", text: "(ノ´▽`)ノ♡🎂", category: "festival", tags: ["festival", "love", "生日", "愛心"], addedAt: "2026-12-20", safe: false },
  { id: "festival-snow", text: "☃︎(^_^)☃︎", category: "festival", tags: ["festival", "聖誕", "冬天"], addedAt: "2026-12-20", safe: false },
  { id: "festival-lantern", text: "☆彡(´∀`)ノ", category: "festival", tags: ["festival", "happy", "新年", "星星"], addedAt: "2026-12-20", safe: true },

  // Frame
  { id: "frame-star", text: "✧˖° ___ °˖✧", category: "frame", tags: ["frame", "姓名", "裝飾", "框", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "frame-wing", text: "꒰ঌ ___ ໒꒱", category: "frame", tags: ["frame", "姓名", "裝飾", "框"], addedAt: "2026-12-20", safe: false },
  { id: "frame-heart", text: "♡ ___ ♡", category: "frame", tags: ["frame", "love", "姓名", "框", "愛心"], addedAt: "2026-12-20", safe: true },
  { id: "frame-moon", text: "⋆｡˚ ☾ ___ ☽ ˚｡⋆", category: "frame", tags: ["frame", "姓名", "裝飾", "框"], addedAt: "2026-12-20", safe: false },
  { id: "frame-soft", text: "ʚ ___ ɞ", category: "frame", tags: ["frame", "姓名", "框", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "frame-ribbon", text: "୨୧ ___ ୨୧", category: "frame", tags: ["frame", "姓名", "裝飾", "框", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "frame-flower", text: "✿ ___ ✿", category: "frame", tags: ["frame", "cute", "姓名", "框", "coquette"], addedAt: "2026-12-20", safe: false },
  { id: "frame-spark", text: "⋆｡°✩ ___ ✩°｡⋆", category: "frame", tags: ["frame", "姓名", "裝飾", "框", "星星"], addedAt: "2026-12-20", safe: false },
  { id: "frame-plain", text: "【 ___ 】", category: "frame", tags: ["frame", "姓名", "框"], addedAt: "2026-12-20", safe: true },
  { id: "frame-dot", text: "・:*:・ ___ ・:*:・", category: "frame", tags: ["frame", "姓名", "框"], addedAt: "2026-12-20", safe: true },

  // Happy extras
  { id: "happy-laugh", text: "(≧▽≦)", category: "happy", tags: ["happy"], addedAt: "2026-12-26", safe: false },
  { id: "happy-wide-jp", text: "(＾▽＾)", category: "happy", tags: ["happy"], addedAt: "2026-12-26", safe: false },
  { id: "happy-omega", text: "(*^ω^*)", category: "happy", tags: ["happy", "cute"], addedAt: "2026-12-26", safe: true },
  { id: "happy-open", text: "o(^▽^)o", category: "happy", tags: ["happy", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "happy-beam", text: "(◕‿◕)", category: "happy", tags: ["happy", "cute"], addedAt: "2026-12-26", safe: false },
  { id: "happy-jump", text: "ヾ(≧▽≦*)o", category: "happy", tags: ["happy", "打招呼", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "happy-hello", text: "(^-^)ノ", category: "happy", tags: ["happy", "打招呼", "揮手"], addedAt: "2026-12-26", safe: true },
  { id: "happy-surprise", text: "(゜o゜)", category: "happy", tags: ["happy", "驚訝", "surprised"], addedAt: "2026-12-26", safe: true },

  // Sad extras
  { id: "sad-cry-loud", text: "｡ﾟ(ﾟ´Д｀ﾟ)ﾟ｡", category: "sad", tags: ["sad"], addedAt: "2026-12-26", safe: true },
  { id: "sad-wave", text: "(´；ω；｀)ノ", category: "sad", tags: ["sad", "打招呼", "揮手"], addedAt: "2026-12-26", safe: true },
  { id: "sad-hug-ask", text: "(つд⊂)", category: "sad", tags: ["sad", "擁抱", "hug"], addedAt: "2026-12-26", safe: false },
  { id: "sad-sleepy", text: "(´-ι_-｀)", category: "sad", tags: ["sad", "想睡", "sleepy"], addedAt: "2026-12-26", safe: true },
  { id: "sad-shock", text: "(´。＿。｀)", category: "sad", tags: ["sad"], addedAt: "2026-12-26", safe: true },
  { id: "sad-down-look", text: "(ノ_<。)", category: "sad", tags: ["sad"], addedAt: "2026-12-26", safe: true },
  { id: "sad-blank", text: "(个_个)", category: "sad", tags: ["sad"], addedAt: "2026-12-26", safe: true },
  { id: "sad-pout", text: "(´；︵；`)", category: "sad", tags: ["sad"], addedAt: "2026-12-26", safe: true },
  { id: "sad-shy", text: "(´；д；｀)", category: "sad", tags: ["sad", "害羞", "shy"], addedAt: "2026-12-26", safe: true },

  // Angry extras
  { id: "angry-hash", text: "(#｀皿´)", category: "angry", tags: ["angry"], addedAt: "2026-12-26", safe: false },
  { id: "angry-yell", text: "(＃`Д´)", category: "angry", tags: ["angry"], addedAt: "2026-12-26", safe: true },
  { id: "angry-flip-two", text: "(ノ｀⌒´)ノ", category: "angry", tags: ["angry", "揮手"], addedAt: "2026-12-26", safe: true },
  { id: "angry-sweat", text: "(；｀ヘ´)", category: "angry", tags: ["angry"], addedAt: "2026-12-26", safe: true },
  { id: "angry-flat", text: "(｀⌒´)", category: "angry", tags: ["angry"], addedAt: "2026-12-26", safe: true },
  { id: "angry-blank", text: "(＃￣0￣)", category: "angry", tags: ["angry"], addedAt: "2026-12-26", safe: true },
  { id: "angry-table-two", text: "(ノ｀Д´)ノ彡┻━┻", category: "angry", tags: ["angry", "翻桌"], addedAt: "2026-12-26", safe: false },
  { id: "angry-stare-jp", text: "(｀ε´*)ﾉ", category: "angry", tags: ["angry", "揮手"], addedAt: "2026-12-26", safe: true },
  { id: "angry-mad-box", text: "(╬▔皿▔)", category: "angry", tags: ["angry"], addedAt: "2026-12-26", safe: false },

  // Love extras
  { id: "love-hug-soft", text: "(つ≧▽≦)つ♡", category: "love", tags: ["love", "擁抱", "愛心", "hug"], addedAt: "2026-12-26", safe: false },
  { id: "love-shy-blush", text: "(⁄ ⁄•⁄ω⁄•⁄ ⁄)", category: "love", tags: ["love", "害羞", "shy"], addedAt: "2026-12-26", safe: false },
  { id: "love-heart-face", text: "(♡˙︶˙♡)ノ", category: "love", tags: ["love", "cute", "愛心", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "love-kiss-heart", text: "(´ε｀)♡", category: "love", tags: ["love", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "love-star-heart", text: "(♡μ_μ)☆", category: "love", tags: ["love", "愛心", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "love-sparkle", text: "♡(*´▽｀*)♡", category: "love", tags: ["love", "happy", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "love-wink", text: "(^_~)♡", category: "love", tags: ["love", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "love-small", text: "(´♡‿♡`)ノ", category: "love", tags: ["love", "cute", "愛心", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "love-bear", text: "ʕ•ᴥ•ʔ♡ノ", category: "love", tags: ["love", "animal", "熊", "愛心", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "love-shy-hand", text: "(*/ω＼*)♡", category: "love", tags: ["love", "害羞", "愛心", "shy"], addedAt: "2026-12-26", safe: true },
  { id: "love-valentine", text: "♡＼(￣▽￣)／♡♡", category: "love", tags: ["love", "happy", "情人節", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "love-hold", text: "(つ´∀｀)つ♡", category: "love", tags: ["love", "擁抱", "愛心", "hug"], addedAt: "2026-12-26", safe: true },

  // Shrug extras
  { id: "shrug-happy", text: "╮(＾▽＾)╭♪", category: "shrug", tags: ["shrug", "happy"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-sad", text: "╮(╯︵╰)╭", category: "shrug", tags: ["shrug", "sad"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-angry", text: "╮(｀ε´)╭", category: "shrug", tags: ["shrug", "angry"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-plain-jp", text: "┐(￣ヘ￣;)┌", category: "shrug", tags: ["shrug"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-cute", text: "乁( • ω • )ㄏ", category: "shrug", tags: ["shrug", "cute"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-star", text: "¯\\_(ツ)_/¯☆", category: "shrug", tags: ["shrug", "星星"], addedAt: "2026-12-26", safe: true },
  { id: "shrug-why-soft", text: "乁( •_• )ㄏ？", category: "shrug", tags: ["shrug", "驚訝", "surprised"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-bored-jp", text: "┐(´д`；)┌", category: "shrug", tags: ["shrug"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-love", text: "╮(╯_╰)╭♡", category: "shrug", tags: ["shrug", "love", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "shrug-night", text: "┐(￣ー￣)┌zzZ", category: "shrug", tags: ["shrug", "想睡", "sleepy"], addedAt: "2026-12-26", safe: false },

  // Cat extras
  { id: "cat-hello", text: "(=^･^=)ノ", category: "cat", tags: ["cat", "animal", "打招呼", "揮手"], addedAt: "2026-12-26", safe: true },
  { id: "cat-night", text: "(=-ω-=)zzZ", category: "cat", tags: ["cat", "animal", "想睡", "sleepy"], addedAt: "2026-12-26", safe: true },
  { id: "cat-shy", text: "(=｀ェ´=；)", category: "cat", tags: ["cat", "animal", "害羞", "shy"], addedAt: "2026-12-26", safe: true },
  { id: "cat-surprise", text: "(=ﾟωﾟ=)", category: "cat", tags: ["cat", "animal", "驚訝", "surprised"], addedAt: "2026-12-26", safe: true },
  { id: "cat-hug", text: "(=^・^=)つ", category: "cat", tags: ["cat", "animal", "擁抱", "hug"], addedAt: "2026-12-26", safe: true },
  { id: "cat-star", text: "(=★ω★=)", category: "cat", tags: ["cat", "animal", "星星"], addedAt: "2026-12-26", safe: true },
  { id: "cat-heart", text: "(=♡ェ♡=)", category: "cat", tags: ["cat", "animal", "love", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "cat-dance", text: "♪(=^・^=)ノ", category: "cat", tags: ["cat", "animal", "揮手"], addedAt: "2026-12-26", safe: true },
  { id: "cat-soft-love", text: "(^・ω・^)♡", category: "cat", tags: ["cat", "animal", "cute", "愛心"], addedAt: "2026-12-26", safe: true },

  // Animal extras
  { id: "animal-bear-sleep", text: "ʕ•ᴥ•ʔzzZ", category: "animal", tags: ["animal", "熊", "想睡", "sleepy"], addedAt: "2026-12-26", safe: false },
  { id: "animal-bear-shy", text: "ʕ•ᴥ•ʔ；", category: "animal", tags: ["animal", "熊", "害羞", "shy"], addedAt: "2026-12-26", safe: false },
  { id: "animal-rabbit-love", text: "∪･ω･∪♡", category: "animal", tags: ["animal", "兔", "love", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "animal-rabbit-wave", text: "∪･ω･∪ﾉ", category: "animal", tags: ["animal", "兔", "打招呼", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "animal-dog-love", text: "U・ᴥ・U♡", category: "animal", tags: ["animal", "狗", "love", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "animal-dog-sleep", text: "U・ᴥ・UzzZ", category: "animal", tags: ["animal", "狗", "想睡", "sleepy"], addedAt: "2026-12-26", safe: false },
  { id: "animal-fox", text: "(^・ω・^ฅ)", category: "animal", tags: ["animal", "cute"], addedAt: "2026-12-26", safe: false },
  { id: "animal-panda", text: "(・(ｪ)・)", category: "animal", tags: ["animal"], addedAt: "2026-12-26", safe: true },
  { id: "animal-bird", text: "(・⊝・)", category: "animal", tags: ["animal"], addedAt: "2026-12-26", safe: false },
  { id: "animal-bear-star", text: "ʕ•ᴥ•ʔ☆", category: "animal", tags: ["animal", "熊", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "animal-rabbit-star", text: "U^ｪ^U☆", category: "animal", tags: ["animal", "兔", "星星"], addedAt: "2026-12-26", safe: true },
  { id: "animal-pig-love", text: "(｀(エ)´)♡", category: "animal", tags: ["animal", "love", "愛心"], addedAt: "2026-12-26", safe: true },

  // Cute extras
  { id: "cute-hello", text: "(◕‿◕)ノ", category: "cute", tags: ["cute", "打招呼", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "cute-shy", text: "(⁄ ⁄>⁄ ▽ ⁄<⁄ ⁄)", category: "cute", tags: ["cute", "害羞", "shy"], addedAt: "2026-12-26", safe: false },
  { id: "cute-sleep", text: "(˘ω˘)zzZ", category: "cute", tags: ["cute", "想睡", "sleepy"], addedAt: "2026-12-26", safe: false },
  { id: "cute-surprise", text: "(°o°)", category: "cute", tags: ["cute", "驚訝", "surprised"], addedAt: "2026-12-26", safe: true },
  { id: "cute-hug", text: "(つ•‿•)つ", category: "cute", tags: ["cute", "擁抱", "hug"], addedAt: "2026-12-26", safe: false },
  { id: "cute-star-hands", text: "☆*：(⌒▽⌒*)", category: "cute", tags: ["cute", "happy", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "cute-flower-love", text: "(◕‿◕✿)♡", category: "cute", tags: ["cute", "love", "愛心", "coquette"], addedAt: "2026-12-26", safe: false },
  { id: "cute-soft-wave", text: "(´｡• ᵕ •｡`)ノ", category: "cute", tags: ["cute", "打招呼", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "cute-moon-star", text: "(☾‿☾)☆", category: "cute", tags: ["cute", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "cute-small-love", text: "(•ө•)♡ノ", category: "cute", tags: ["cute", "love", "愛心", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "cute-spark-heart", text: "✧(•‿•)✧♡", category: "cute", tags: ["cute", "love", "星星", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "cute-blush-star", text: "(｡•́‿•̀｡)☆", category: "cute", tags: ["cute", "害羞", "星星", "shy"], addedAt: "2026-12-26", safe: false },

  // Jirai extras
  { id: "jirai-hello", text: "✞(´；ω；｀)ノ", category: "jirai", tags: ["jirai", "sad", "地雷系", "打招呼", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-hug", text: "✞(つ；ω；)つ", category: "jirai", tags: ["jirai", "sad", "地雷系", "擁抱", "hug"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-sleep", text: "✞(´-ω-`)zzZ", category: "jirai", tags: ["jirai", "地雷系", "想睡", "sleepy"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-shy", text: "♡̶(⁄ ⁄•⁄ω⁄•⁄ ⁄)♡̶", category: "jirai", tags: ["jirai", "地雷系", "害羞", "愛心", "shy"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-star", text: "✞(╥﹏╥)☆", category: "jirai", tags: ["jirai", "sad", "地雷系", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-ribbon-cross", text: "୨୧✞(´；ω；｀)✞୨୧", category: "jirai", tags: ["jirai", "sad", "地雷系", "coquette"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-wing-cross", text: "ʚ✞(´；ω；｀)✞ɞ", category: "jirai", tags: ["jirai", "sad", "地雷系", "coquette"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-frame-heart", text: "꒰ঌ♡̶(´；ω；｀)♡̶໒꒱", category: "jirai", tags: ["jirai", "sad", "地雷系", "frame", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-dot-cross", text: "·̩͙✞(╥﹏╥)✞·̩͙", category: "jirai", tags: ["jirai", "sad", "地雷系"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-small-cross", text: "✝︎(´；︵；｀)✝︎", category: "jirai", tags: ["jirai", "sad", "地雷系"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-love", text: "✞(´；▽；｀)♡", category: "jirai", tags: ["jirai", "地雷系", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "jirai-quiet", text: "✞(´-`)✞", category: "jirai", tags: ["jirai", "sad", "地雷系"], addedAt: "2026-12-26", safe: false },

  // Ryousan extras
  { id: "ryousan-hello", text: "☆彡(^o^)ノ彡☆", category: "ryousan", tags: ["ryousan", "happy", "量產型", "打招呼", "揮手", "星星"], addedAt: "2026-12-26", safe: true },
  { id: "ryousan-hug", text: "꒰ঌ(つ≧▽≦)つ໒꒱", category: "ryousan", tags: ["ryousan", "love", "量產型", "擁抱", "hug"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-shy", text: "୨୧(⁄ ⁄•⁄ω⁄•⁄ ⁄)୨୧", category: "ryousan", tags: ["ryousan", "量產型", "害羞", "shy", "coquette"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-sleep", text: "☆彡(˘ω˘)zzZ彡☆", category: "ryousan", tags: ["ryousan", "量產型", "想睡", "星星", "sleepy"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-surprise", text: "✧･ﾟ(゜o゜)･ﾟ✧", category: "ryousan", tags: ["ryousan", "量產型", "驚訝", "星星", "surprised"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-love", text: "♡⃛(≧▽≦)♡⃛", category: "ryousan", tags: ["ryousan", "love", "量產型", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-cat", text: "☆彡(=^・^=)彡☆", category: "ryousan", tags: ["ryousan", "cat", "量產型", "星星"], addedAt: "2026-12-26", safe: true },
  { id: "ryousan-bear", text: "꒰ঌʕ•ᴥ•ʔ໒꒱", category: "ryousan", tags: ["ryousan", "animal", "熊", "量產型"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-frame-star", text: "⋆｡˚꒰ঌ(★ω★)໒꒱˚｡⋆", category: "ryousan", tags: ["ryousan", "cute", "量產型", "frame", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-ribbon-heart", text: "୨୧♡(´▽`)♡୨୧", category: "ryousan", tags: ["ryousan", "love", "量產型", "愛心", "coquette"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-bow-heart", text: "⋆｡°✩(♡˙︶˙♡)✩°｡⋆", category: "ryousan", tags: ["ryousan", "love", "量產型", "星星", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "ryousan-double-heart", text: "☆彡☆彡(♡μ_μ)☆彡☆彡", category: "ryousan", tags: ["ryousan", "love", "量產型", "星星", "愛心"], addedAt: "2026-12-26", safe: false },

  // Couple extras
  { id: "couple-hello", text: "(^_^)ノ♡(^_^)ノ", category: "couple", tags: ["couple", "love", "打招呼", "揮手", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "couple-shy", text: "(*/ω＼*)人(*/ω＼*)", category: "couple", tags: ["couple", "love", "害羞", "shy"], addedAt: "2026-12-26", safe: true },
  { id: "couple-sleep", text: "(´-ω-`)♡(´-ω-`)", category: "couple", tags: ["couple", "love", "想睡", "愛心", "sleepy"], addedAt: "2026-12-26", safe: true },
  { id: "couple-star-two", text: "(★‿★)♡(★‿★)", category: "couple", tags: ["couple", "love", "星星", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "couple-hug-two", text: "(つ≧▽≦)つ♡(つ≧▽≦)つ", category: "couple", tags: ["couple", "love", "擁抱", "愛心", "hug"], addedAt: "2026-12-26", safe: false },
  { id: "couple-cat", text: "(=^・^=)♡(=^・^=)", category: "couple", tags: ["couple", "cat", "love", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "couple-bear", text: "ʕ•ᴥ•ʔ♡ʕ•ᴥ•ʔ", category: "couple", tags: ["couple", "animal", "熊", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "couple-valentine", text: "♡(´∀`)♡(´∀`)♡", category: "couple", tags: ["couple", "love", "情人節", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "couple-spark", text: "☆(´▽`)♡(´▽`)☆", category: "couple", tags: ["couple", "love", "星星", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "couple-walk-two", text: "(´｡• ᵕ •｡`)♡(´｡• ᵕ •｡`)", category: "couple", tags: ["couple", "love", "cute", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "couple-plain-wave", text: "(^_^)♡(^_^)ノ", category: "couple", tags: ["couple", "love", "揮手", "愛心"], addedAt: "2026-12-26", safe: true },

  // Festival extras
  { id: "festival-birthday-two", text: "🎂ヽ(^o^)ノ🎂", category: "festival", tags: ["festival", "happy", "生日", "birthday", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "festival-cake-heart", text: "♡(´▽`)🎂♡", category: "festival", tags: ["festival", "love", "生日", "蛋糕", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "festival-gift-two", text: "🎁ヽ(´▽｀)ノ🎁", category: "festival", tags: ["festival", "happy", "生日", "禮物", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "festival-xmas-heart", text: "🎄(´♡‿♡`)🎄", category: "festival", tags: ["festival", "love", "聖誕", "christmas", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "festival-xmas-bear", text: "🎄ʕ•ᴥ•ʔ🎄", category: "festival", tags: ["festival", "animal", "熊", "聖誕"], addedAt: "2026-12-26", safe: false },
  { id: "festival-newyear-wave", text: "🎍(^_^)ノ🎍", category: "festival", tags: ["festival", "happy", "新年", "打招呼", "揮手"], addedAt: "2026-12-26", safe: false },
  { id: "festival-valentine", text: "♡(^ε^)♡", category: "festival", tags: ["festival", "love", "情人節", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "festival-valentine-two", text: "(´ε｀)♡(´ε｀)", category: "festival", tags: ["festival", "couple", "love", "情人節", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "festival-year-end-wave", text: "✩°｡⋆(´▽`)ノ", category: "festival", tags: ["festival", "happy", "年末", "揮手", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "festival-snow-bear", text: "☃︎ʕ•ᴥ•ʔ☃︎", category: "festival", tags: ["festival", "animal", "熊", "聖誕", "冬天"], addedAt: "2026-12-26", safe: false },
  { id: "festival-party-star", text: "🎉☆彡(^o^)彡☆🎉", category: "festival", tags: ["festival", "happy", "慶祝", "星星"], addedAt: "2026-12-26", safe: false },
  { id: "festival-spark-heart", text: "☆*:.｡.o(≧▽≦)o.｡.:*☆♡", category: "festival", tags: ["festival", "happy", "慶祝", "星星", "愛心"], addedAt: "2026-12-26", safe: false },

  // Frame extras
  { id: "frame-cross", text: "✞ ___ ✞", category: "frame", tags: ["frame", "jirai", "姓名", "框"], addedAt: "2026-12-26", safe: false },
  { id: "frame-bear", text: "ʕ ___ ʔ", category: "frame", tags: ["frame", "animal", "熊", "姓名", "框"], addedAt: "2026-12-26", safe: false },
  { id: "frame-cat", text: "=^ ___ ^=", category: "frame", tags: ["frame", "cat", "姓名", "框"], addedAt: "2026-12-26", safe: true },
  { id: "frame-double", text: "꒰ ___ ꒱", category: "frame", tags: ["frame", "姓名", "框"], addedAt: "2026-12-26", safe: false },
  { id: "frame-angle", text: "《 ___ 》", category: "frame", tags: ["frame", "姓名", "框"], addedAt: "2026-12-26", safe: true },
  { id: "frame-corner", text: "「 ___ 」", category: "frame", tags: ["frame", "姓名", "框"], addedAt: "2026-12-26", safe: true },
  { id: "frame-heart-two", text: "♡⃛ ___ ♡⃛", category: "frame", tags: ["frame", "love", "姓名", "框", "愛心"], addedAt: "2026-12-26", safe: false },
  { id: "frame-star-two", text: "☆彡 ___ 彡☆", category: "frame", tags: ["frame", "姓名", "裝飾", "框", "星星"], addedAt: "2026-12-26", safe: true },
  { id: "frame-music", text: "♪ ___ ♪", category: "frame", tags: ["frame", "姓名", "框"], addedAt: "2026-12-26", safe: true },
  { id: "frame-wave", text: "～ ___ ～", category: "frame", tags: ["frame", "姓名", "框"], addedAt: "2026-12-26", safe: true },
  { id: "frame-dot-heart", text: "・:*:・♡ ___ ♡・:*:・", category: "frame", tags: ["frame", "love", "姓名", "框", "愛心"], addedAt: "2026-12-26", safe: true },
  { id: "frame-soft-star", text: "ʚ ✧ ___ ✧ ɞ", category: "frame", tags: ["frame", "姓名", "裝飾", "框", "星星", "coquette"], addedAt: "2026-12-26", safe: false },
];

// 合併原始收錄與第一階段擴充
export const PRESET_KAOMOJI: PresetKaomoji[] = [
  ...PRESET_KAOMOJI_BASE,
  ...PRESET_KAOMOJI_EXTRA,
  ...PRESET_KAOMOJI_EXTRA_FILL,
];

// 探索牆混排順序：定番、特殊組合、節慶、風格與姓名框交錯出現
export const EXPLORE_PRESET_IDS = [
  "happy-classic",
  "cat-classic",
  "sad-classic",
  "festival-xmas",
  "jirai-cross",
  "shrug-classic",
  "ryousan-star",
  "couple-plain",
  "animal-bear",
  "angry-table",
  "frame-star",
  "love-plain",
  "cute-sparkle",
  "happy-sparkle",
  "festival-birthday",
  "cat-love",
  "sad-jp",
  "animal-rabbit",
  "tpl-flip",
  "jirai-tear",
  "happy-banzai",
  "festival-newyear",
  "ryousan-wing",
  "shrug-round",
  "frame-wing",
  "love-hug",
  "cute-flower",
  "angry-fight",
  "animal-dog",
  "couple-hug",
  "sad-hug",
  "festival-cake",
  "cat-wave",
  "jirai-ribbon",
  "happy-wink",
  "ryousan-ribbon",
  "frame-heart",
  "love-kiss",
  "cute-soft",
  "shrug-why",
  "animal-bear-hug",
  "angry-classic",
  "festival-gift",
  "couple-soft",
  "tpl-cheer",
  "jirai-frame",
  "happy-dance",
  "frame-moon",
  "festival-spark",
  "ryousan-frame",
  "animal-bear-love",
  "cute-hands",
  "happy-soft-modern",
  "cute-modern",
  "cat-modern",
  "animal-bunny-soft",
  "coquette-soft",
  "love-soft-modern",
  "sad-cry-soft",
  "ryousan-fill-soft",
] as const;

// 取出工作台快速模板
export const getTemplatePresets = () =>
  PRESET_KAOMOJI.filter((preset) => preset.isTemplate);

// 依分類取出預設顏文字，主分類或標籤符合都列入
export const getPresetsByCategory = (category: PresetKaomoji["category"]) =>
  PRESET_KAOMOJI.filter(
    (preset) => preset.category === category || preset.tags.includes(category),
  );

const LATEST_LIMIT = 16;

// 依指定 id 順序取出顏文字
const getPresetsByIds = (ids: readonly string[]) => {
  const presetById = new Map(PRESET_KAOMOJI.map((preset) => [preset.id, preset]));

  return ids.flatMap((id) => {
    const preset = presetById.get(id);
    return preset ? [preset] : [];
  });
};

// 依探索牆混排順序取出精選顏文字
export const getExplorePresets = () => getPresetsByIds(EXPLORE_PRESET_IDS);

// 依收錄日期取出最新顏文字，同日則較晚加入的排前面
export const getLatestPresets = (limit = LATEST_LIMIT) =>
  PRESET_KAOMOJI.map((preset, index) => ({ preset, index }))
    .filter((item) => !item.preset.isTemplate)
    .sort(
      (left, right) =>
        right.preset.addedAt.localeCompare(left.preset.addedAt) ||
        right.index - left.index,
    )
    .slice(0, limit)
    .map((item) => item.preset);

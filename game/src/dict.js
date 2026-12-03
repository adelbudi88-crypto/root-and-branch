// Root & Branch dictionary.
//
// Each family is [root, meaning, [word, parent, affix, type], ...].
// type 'p' = prefix (word = affix + parent), 's' = suffix (word = parent + affix).
// RULE: every word is the EXACT concatenation of parent + affix — no spelling
// changes (no dropped E, no Y->I, no doubled consonants). The checker
// (check-dict.mjs) verifies parent existence, exact concatenation, uniqueness
// and depth for every word, so a typo is caught, not shipped.

export const FAMILIES = [
  ['ACT', 'to do', [
    ['ACTOR', 'ACT', 'OR', 's'], ['ACTION', 'ACT', 'ION', 's'],
    ['ACTIVE', 'ACT', 'IVE', 's'], ['REACT', 'ACT', 'RE', 'p'],
    ['REACTION', 'REACT', 'ION', 's'], ['ACTIVELY', 'ACTIVE', 'LY', 's'],
    ['REACTIVE', 'REACT', 'IVE', 's'], ['REACTOR', 'REACT', 'OR', 's'],
    ['ACTIVATE', 'ACT', 'IVATE', 's'], ['ACTIVATION', 'ACT', 'IVATION', 's'],
    ['REACTIVATE', 'ACTIVATE', 'RE', 'p'], ['INACTIVE', 'ACTIVE', 'IN', 'p'],
    ['PROACTIVE', 'ACTIVE', 'PRO', 'p'], ['OVERACTIVE', 'ACTIVE', 'OVER', 'p'],
  ]],
  ['PLAY', 'to have fun', [
    ['PLAYER', 'PLAY', 'ER', 's'], ['PLAYFUL', 'PLAY', 'FUL', 's'],
    ['PLAYING', 'PLAY', 'ING', 's'], ['REPLAY', 'PLAY', 'RE', 'p'],
    ['DISPLAY', 'PLAY', 'DIS', 'p'], ['PLAYED', 'PLAY', 'ED', 's'],
    ['PLAYABLE', 'PLAY', 'ABLE', 's'], ['REPLAYABLE', 'REPLAY', 'ABLE', 's'],
    ['UNPLAYABLE', 'PLAYABLE', 'UN', 'p'], ['DISPLAYED', 'DISPLAY', 'ED', 's'],
    ['PLAYFULNESS', 'PLAYFUL', 'NESS', 's'],
  ]],
  ['WORK', 'to labour', [
    ['WORKER', 'WORK', 'ER', 's'], ['WORKING', 'WORK', 'ING', 's'],
    ['REWORK', 'WORK', 'RE', 'p'], ['WORKABLE', 'WORK', 'ABLE', 's'],
    ['WORKED', 'WORK', 'ED', 's'], ['OVERWORK', 'WORK', 'OVER', 'p'],
    ['REWORKED', 'REWORK', 'ED', 's'], ['UNWORKABLE', 'WORKABLE', 'UN', 'p'],
    ['WORKERS', 'WORKER', 'S', 's'],
  ]],
  ['LIGHT', 'brightness', [
    ['LIGHTER', 'LIGHT', 'ER', 's'], ['LIGHTLY', 'LIGHT', 'LY', 's'],
    ['LIGHTING', 'LIGHT', 'ING', 's'], ['DELIGHT', 'LIGHT', 'DE', 'p'],
    ['LIGHTNESS', 'LIGHT', 'NESS', 's'], ['LIGHTEN', 'LIGHT', 'EN', 's'],
    ['ENLIGHTEN', 'LIGHTEN', 'EN', 'p'], ['ENLIGHTENED', 'ENLIGHTEN', 'ED', 's'],
    ['DELIGHTFUL', 'DELIGHT', 'FUL', 's'], ['DELIGHTED', 'DELIGHT', 'ED', 's'],
  ]],
  ['FORM', 'shape', [
    ['FORMAT', 'FORM', 'AT', 's'], ['FORMER', 'FORM', 'ER', 's'],
    ['FORMAL', 'FORM', 'AL', 's'], ['INFORM', 'FORM', 'IN', 'p'],
    ['REFORM', 'FORM', 'RE', 'p'], ['FORMATION', 'FORM', 'ATION', 's'],
    ['INFORMAL', 'FORMAL', 'IN', 'p'], ['INFORMANT', 'INFORM', 'ANT', 's'],
    ['REFORMATION', 'REFORM', 'ATION', 's'], ['TRANSFORM', 'FORM', 'TRANS', 'p'],
    ['TRANSFORMER', 'TRANSFORM', 'ER', 's'], ['INFORMATIVE', 'INFORM', 'ATIVE', 's'],
    ['FORMLESS', 'FORM', 'LESS', 's'], ['FORMALLY', 'FORMAL', 'LY', 's'],
  ]],
  ['PORT', 'to carry', [
    ['PORTABLE', 'PORT', 'ABLE', 's'], ['IMPORT', 'PORT', 'IM', 'p'],
    ['EXPORT', 'PORT', 'EX', 'p'], ['REPORT', 'PORT', 'RE', 'p'],
    ['SUPPORT', 'PORT', 'SUP', 'p'], ['TRANSPORT', 'PORT', 'TRANS', 'p'],
    ['PORTAL', 'PORT', 'AL', 's'], ['PORTER', 'PORT', 'ER', 's'],
    ['IMPORTED', 'IMPORT', 'ED', 's'], ['EXPORTER', 'EXPORT', 'ER', 's'],
    ['REPORTER', 'REPORT', 'ER', 's'], ['SUPPORTIVE', 'SUPPORT', 'IVE', 's'],
    ['TRANSPORTATION', 'TRANSPORT', 'ATION', 's'], ['IMPORTANCE', 'IMPORT', 'ANCE', 's'],
  ]],
  ['STRUCT', 'to build', [
    ['STRUCTURE', 'STRUCT', 'URE', 's'], ['CONSTRUCT', 'STRUCT', 'CON', 'p'],
    ['INSTRUCT', 'STRUCT', 'IN', 'p'], ['DESTRUCT', 'STRUCT', 'DE', 'p'],
    ['STRUCTURED', 'STRUCTURE', 'D', 's'], ['CONSTRUCTION', 'CONSTRUCT', 'ION', 's'],
    ['INSTRUCTION', 'INSTRUCT', 'ION', 's'], ['DESTRUCTION', 'DESTRUCT', 'ION', 's'],
    ['INSTRUCTOR', 'INSTRUCT', 'OR', 's'], ['CONSTRUCTIVE', 'CONSTRUCT', 'IVE', 's'],
    ['STRUCTURAL', 'STRUCT', 'URAL', 's'], ['RECONSTRUCT', 'CONSTRUCT', 'RE', 'p'],
    ['RECONSTRUCTION', 'RECONSTRUCT', 'ION', 's'],
  ]],
  ['PRINT', 'to press ink', [
    ['PRINTER', 'PRINT', 'ER', 's'], ['PRINTING', 'PRINT', 'ING', 's'],
    ['PRINTED', 'PRINT', 'ED', 's'], ['REPRINT', 'PRINT', 'RE', 'p'],
    ['PRINTABLE', 'PRINT', 'ABLE', 's'], ['UNPRINTABLE', 'PRINTABLE', 'UN', 'p'],
    ['PRINTERS', 'PRINTER', 'S', 's'], ['PRINTS', 'PRINT', 'S', 's'],
    ['MISPRINT', 'PRINT', 'MIS', 'p'],
  ]],
  ['READ', 'to look at words', [
    ['READER', 'READ', 'ER', 's'], ['READING', 'READ', 'ING', 's'],
    ['REREAD', 'READ', 'RE', 'p'], ['READABLE', 'READ', 'ABLE', 's'],
    ['UNREADABLE', 'READABLE', 'UN', 'p'], ['READERSHIP', 'READER', 'SHIP', 's'],
    ['MISREAD', 'READ', 'MIS', 'p'], ['REREADING', 'REREAD', 'ING', 's'],
    ['UNREAD', 'READ', 'UN', 'p'],
  ]],
  ['TEACH', 'to show how', [
    ['TEACHER', 'TEACH', 'ER', 's'], ['TEACHING', 'TEACH', 'ING', 's'],
    ['TEACHABLE', 'TEACH', 'ABLE', 's'], ['UNTEACHABLE', 'TEACHABLE', 'UN', 'p'],
    ['TEACHERS', 'TEACHER', 'S', 's'], ['RETEACH', 'TEACH', 'RE', 'p'],
    ['TEACHINGS', 'TEACHING', 'S', 's'],
  ]],
  ['LEARN', 'to gain knowledge', [
    ['LEARNER', 'LEARN', 'ER', 's'], ['LEARNING', 'LEARN', 'ING', 's'],
    ['RELEARN', 'LEARN', 'RE', 'p'], ['UNLEARN', 'LEARN', 'UN', 'p'],
    ['LEARNED', 'LEARN', 'ED', 's'], ['LEARNERS', 'LEARNER', 'S', 's'],
    ['UNLEARNED', 'UNLEARN', 'ED', 's'], ['RELEARNED', 'RELEARN', 'ED', 's'],
  ]],
  ['HELP', 'to aid', [
    ['HELPER', 'HELP', 'ER', 's'], ['HELPFUL', 'HELP', 'FUL', 's'],
    ['HELPING', 'HELP', 'ING', 's'], ['HELPLESS', 'HELP', 'LESS', 's'],
    ['UNHELPFUL', 'HELPFUL', 'UN', 'p'], ['HELPFULLY', 'HELPFUL', 'LY', 's'],
    ['HELPLESSNESS', 'HELPLESS', 'NESS', 's'],
  ]],
  ['CARE', 'to mind', [
    ['CAREFUL', 'CARE', 'FUL', 's'], ['CARELESS', 'CARE', 'LESS', 's'],
    ['CARED', 'CARE', 'D', 's'], ['CAREFULLY', 'CAREFUL', 'LY', 's'],
    ['CARELESSLY', 'CARELESS', 'LY', 's'], ['CARELESSNESS', 'CARELESS', 'NESS', 's'],
    ['CAREFULNESS', 'CAREFUL', 'NESS', 's'], ['CARES', 'CARE', 'S', 's'],
    ['CARETAKER', 'CARE', 'TAKER', 's'],
  ]],
  ['HOPE', 'to wish', [
    ['HOPEFUL', 'HOPE', 'FUL', 's'], ['HOPELESS', 'HOPE', 'LESS', 's'],
    ['HOPED', 'HOPE', 'D', 's'], ['HOPEFULLY', 'HOPEFUL', 'LY', 's'],
    ['HOPELESSLY', 'HOPELESS', 'LY', 's'], ['HOPELESSNESS', 'HOPELESS', 'NESS', 's'],
    ['HOPES', 'HOPE', 'S', 's'], ['HOPEFULNESS', 'HOPEFUL', 'NESS', 's'],
  ]],
  ['USE', 'to employ', [
    ['USER', 'USE', 'R', 's'], ['USEFUL', 'USE', 'FUL', 's'],
    ['USELESS', 'USE', 'LESS', 's'], ['REUSE', 'USE', 'RE', 'p'],
    ['MISUSE', 'USE', 'MIS', 'p'], ['USEFULLY', 'USEFUL', 'LY', 's'],
    ['USELESSNESS', 'USELESS', 'NESS', 's'], ['REUSES', 'REUSE', 'S', 's'],
    ['REUSED', 'REUSE', 'D', 's'], ['MISUSED', 'MISUSE', 'D', 's'],
    ['DISUSE', 'USE', 'DIS', 'p'],
  ]],
  ['MOVE', 'to go', [
    ['MOVER', 'MOVE', 'R', 's'], ['MOVED', 'MOVE', 'D', 's'],
    ['MOVEMENT', 'MOVE', 'MENT', 's'], ['REMOVE', 'MOVE', 'RE', 'p'],
    ['REMOVED', 'REMOVE', 'D', 's'], ['REMOVES', 'REMOVE', 'S', 's'],
    ['MOVES', 'MOVE', 'S', 's'], ['MOVERS', 'MOVER', 'S', 's'],
    ['OUTMOVE', 'MOVE', 'OUT', 'p'],
  ]],
  ['COOK', 'to heat food', [
    ['COOKER', 'COOK', 'ER', 's'], ['COOKING', 'COOK', 'ING', 's'],
    ['COOKED', 'COOK', 'ED', 's'], ['OVERCOOK', 'COOK', 'OVER', 'p'],
    ['OVERCOOKED', 'OVERCOOK', 'ED', 's'], ['COOKS', 'COOK', 'S', 's'],
    ['UNCOOKED', 'COOKED', 'UN', 'p'],
  ]],
  ['GROW', 'to get bigger', [
    ['GROWER', 'GROW', 'ER', 's'], ['GROWING', 'GROW', 'ING', 's'],
    ['REGROW', 'GROW', 'RE', 'p'], ['GROWTH', 'GROW', 'TH', 's'],
    ['GROWERS', 'GROWER', 'S', 's'], ['OUTGROW', 'GROW', 'OUT', 'p'],
  ]],
  ['PLANT', 'to sow', [
    ['PLANTER', 'PLANT', 'ER', 's'], ['PLANTING', 'PLANT', 'ING', 's'],
    ['PLANTED', 'PLANT', 'ED', 's'], ['TRANSPLANT', 'PLANT', 'TRANS', 'p'],
    ['TRANSPLANTED', 'TRANSPLANT', 'ED', 's'], ['REPLANT', 'PLANT', 'RE', 'p'],
    ['PLANTS', 'PLANT', 'S', 's'],
  ]],
  ['POWER', 'strength', [
    ['POWERFUL', 'POWER', 'FUL', 's'], ['POWERLESS', 'POWER', 'LESS', 's'],
    ['POWERING', 'POWER', 'ING', 's'], ['POWERED', 'POWER', 'ED', 's'],
    ['EMPOWER', 'POWER', 'EM', 'p'], ['EMPOWERED', 'EMPOWER', 'ED', 's'],
    ['OVERPOWER', 'POWER', 'OVER', 'p'], ['OVERPOWERED', 'OVERPOWER', 'ED', 's'],
    ['POWERFULLY', 'POWERFUL', 'LY', 's'], ['POWERLESSNESS', 'POWERLESS', 'NESS', 's'],
  ]],
  ['FAITH', 'belief', [
    ['FAITHFUL', 'FAITH', 'FUL', 's'], ['FAITHLESS', 'FAITH', 'LESS', 's'],
    ['FAITHFULLY', 'FAITHFUL', 'LY', 's'], ['FAITHLESSLY', 'FAITHLESS', 'LY', 's'],
    ['FAITHFULNESS', 'FAITHFUL', 'NESS', 's'], ['UNFAITHFUL', 'FAITHFUL', 'UN', 'p'],
    ['UNFAITHFULLY', 'UNFAITHFUL', 'LY', 's'], ['FAITHS', 'FAITH', 'S', 's'],
  ]],
  ['TRUST', 'belief in someone', [
    ['TRUSTY', 'TRUST', 'Y', 's'], ['TRUSTED', 'TRUST', 'ED', 's'],
    ['TRUSTING', 'TRUST', 'ING', 's'], ['DISTRUST', 'TRUST', 'DIS', 'p'],
    ['TRUSTFUL', 'TRUST', 'FUL', 's'], ['MISTRUST', 'TRUST', 'MIS', 'p'],
    ['TRUSTLESS', 'TRUST', 'LESS', 's'], ['DISTRUSTFUL', 'DISTRUST', 'FUL', 's'],
  ]],
  ['TASTE', 'flavour', [
    ['TASTED', 'TASTE', 'D', 's'], ['TASTEFUL', 'TASTE', 'FUL', 's'],
    ['TASTEFULLY', 'TASTEFUL', 'LY', 's'], ['TASTELESS', 'TASTE', 'LESS', 's'],
    ['DISTASTE', 'TASTE', 'DIS', 'p'], ['DISTASTEFUL', 'DISTASTE', 'FUL', 's'],
    ['TASTES', 'TASTE', 'S', 's'],
  ]],
  ['THINK', 'to use the mind', [
    ['THINKER', 'THINK', 'ER', 's'], ['THINKING', 'THINK', 'ING', 's'],
    ['RETHINK', 'THINK', 'RE', 'p'], ['THINKABLE', 'THINK', 'ABLE', 's'],
    ['UNTHINKABLE', 'THINKABLE', 'UN', 'p'],
    ['RETHINKING', 'RETHINK', 'ING', 's'],
    ['THINKERS', 'THINKER', 'S', 's'],
  ]],
  ['SPEAK', 'to talk', [
    ['SPEAKER', 'SPEAK', 'ER', 's'], ['SPEAKING', 'SPEAK', 'ING', 's'],
    ['SPEAKABLE', 'SPEAK', 'ABLE', 's'], ['UNSPEAKABLE', 'SPEAKABLE', 'UN', 'p'],
    ['SPEAKERS', 'SPEAKER', 'S', 's'], ['MISSPEAK', 'SPEAK', 'MIS', 'p'],
  ]],
  ['COVER', 'to hide', [
    ['COVERED', 'COVER', 'ED', 's'], ['COVERING', 'COVER', 'ING', 's'],
    ['RECOVER', 'COVER', 'RE', 'p'], ['UNCOVER', 'COVER', 'UN', 'p'],
    ['DISCOVER', 'COVER', 'DIS', 'p'], ['DISCOVERY', 'DISCOVER', 'Y', 's'],
    ['RECOVERY', 'RECOVER', 'Y', 's'], ['UNCOVERED', 'UNCOVER', 'ED', 's'],
    ['DISCOVERED', 'DISCOVER', 'ED', 's'], ['DISCOVERER', 'DISCOVER', 'ER', 's'],
  ]],
  ['COUNT', 'to number', [
    ['COUNTER', 'COUNT', 'ER', 's'], ['COUNTING', 'COUNT', 'ING', 's'],
    ['COUNTED', 'COUNT', 'ED', 's'], ['RECOUNT', 'COUNT', 'RE', 'p'],
    ['DISCOUNT', 'COUNT', 'DIS', 'p'], ['ACCOUNT', 'COUNT', 'AC', 'p'],
    ['ACCOUNTANT', 'ACCOUNT', 'ANT', 's'], ['COUNTABLE', 'COUNT', 'ABLE', 's'],
    ['UNCOUNTABLE', 'COUNTABLE', 'UN', 'p'], ['RECOUNTED', 'RECOUNT', 'ED', 's'],
  ]],
  ['ORDER', 'arrangement', [
    ['ORDERLY', 'ORDER', 'LY', 's'], ['ORDERING', 'ORDER', 'ING', 's'],
    ['ORDERED', 'ORDER', 'ED', 's'], ['DISORDER', 'ORDER', 'DIS', 'p'],
    ['REORDER', 'ORDER', 'RE', 'p'], ['DISORDERLY', 'DISORDER', 'LY', 's'],
    ['REORDERED', 'REORDER', 'ED', 's'], ['ORDERS', 'ORDER', 'S', 's'],
  ]],
  ['SLEEP', 'to rest', [
    ['SLEEPER', 'SLEEP', 'ER', 's'], ['SLEEPING', 'SLEEP', 'ING', 's'],
    ['SLEEPS', 'SLEEP', 'S', 's'], ['SLEEPY', 'SLEEP', 'Y', 's'],
    ['ASLEEP', 'SLEEP', 'A', 'p'], ['SLEEPLESS', 'SLEEP', 'LESS', 's'],
    ['SLEEPLESSNESS', 'SLEEPLESS', 'NESS', 's'],
  ]],
  ['TAKE', 'to get', [
    ['TAKER', 'TAKE', 'R', 's'], ['RETAKE', 'TAKE', 'RE', 'p'],
    ['MISTAKE', 'TAKE', 'MIS', 'p'], ['MISTAKEN', 'MISTAKE', 'N', 's'],
    ['OVERTAKE', 'TAKE', 'OVER', 'p'], ['RETAKES', 'RETAKE', 'S', 's'],
    ['MISTAKES', 'MISTAKE', 'S', 's'],
  ]],
  ['STAND', 'to be upright', [
    ['STANDS', 'STAND', 'S', 's'], ['STANDING', 'STAND', 'ING', 's'],
    ['UNDERSTAND', 'STAND', 'UNDER', 'p'], ['UNDERSTANDING', 'UNDERSTAND', 'ING', 's'],
    ['WITHSTAND', 'STAND', 'WITH', 'p'], ['OUTSTANDING', 'STANDING', 'OUT', 'p'],
    ['STANDER', 'STAND', 'ER', 's'],
  ]],
  ['BREAK', 'to snap', [
    ['BREAKER', 'BREAK', 'ER', 's'], ['BREAKING', 'BREAK', 'ING', 's'],
    ['BREAKABLE', 'BREAK', 'ABLE', 's'], ['UNBREAKABLE', 'BREAKABLE', 'UN', 'p'],
    ['OUTBREAK', 'BREAK', 'OUT', 'p'], ['BREAKERS', 'BREAKER', 'S', 's'],
  ]],
  ['HAND', 'the palm', [
    ['HANDS', 'HAND', 'S', 's'], ['HANDED', 'HAND', 'ED', 's'],
    ['HANDING', 'HAND', 'ING', 's'], ['HANDY', 'HAND', 'Y', 's'],
    ['HANDYMAN', 'HANDY', 'MAN', 's'], ['HANDWORK', 'HAND', 'WORK', 's'],
    ['UNDERHAND', 'HAND', 'UNDER', 'p'], ['UNDERHANDED', 'UNDERHAND', 'ED', 's'],
  ]],
  ['HEAD', 'the top', [
    ['HEADS', 'HEAD', 'S', 's'], ['HEADED', 'HEAD', 'ED', 's'],
    ['HEADING', 'HEAD', 'ING', 's'], ['HEADER', 'HEAD', 'ER', 's'],
    ['HEADLESS', 'HEAD', 'LESS', 's'], ['OVERHEAD', 'HEAD', 'OVER', 'p'],
    ['AHEAD', 'HEAD', 'A', 'p'],
  ]],
  ['TIME', 'the hours', [
    ['TIMES', 'TIME', 'S', 's'], ['TIMED', 'TIME', 'D', 's'],
    ['TIMELESS', 'TIME', 'LESS', 's'], ['TIMELESSNESS', 'TIMELESS', 'NESS', 's'],
    ['OVERTIME', 'TIME', 'OVER', 'p'], ['TIMELY', 'TIME', 'LY', 's'],
  ]],
  ['EARTH', 'the ground', [
    ['EARTHS', 'EARTH', 'S', 's'], ['EARTHLY', 'EARTH', 'LY', 's'],
    ['EARTHY', 'EARTH', 'Y', 's'], ['UNEARTH', 'EARTH', 'UN', 'p'],
    ['UNEARTHED', 'UNEARTH', 'ED', 's'], ['EARTHLING', 'EARTH', 'LING', 's'],
  ]],
  ['WIND', 'moving air', [
    ['WINDS', 'WIND', 'S', 's'], ['WINDY', 'WIND', 'Y', 's'],
    ['WINDING', 'WIND', 'ING', 's'], ['WINDED', 'WIND', 'ED', 's'],
    ['UNWIND', 'WIND', 'UN', 'p'], ['REWIND', 'WIND', 'RE', 'p'],
  ]],
  ['FISH', 'a swimmer', [
    ['FISHES', 'FISH', 'ES', 's'], ['FISHING', 'FISH', 'ING', 's'],
    ['FISHED', 'FISH', 'ED', 's'], ['FISHER', 'FISH', 'ER', 's'],
    ['FISHERY', 'FISH', 'ERY', 's'], ['FISHY', 'FISH', 'Y', 's'],
  ]],
  ['MAN', 'a person', [
    ['MANLY', 'MAN', 'LY', 's'], ['MANHOOD', 'MAN', 'HOOD', 's'],
    ['MANAGE', 'MAN', 'AGE', 's'], ['MANAGER', 'MANAGE', 'R', 's'],
    ['MANAGEMENT', 'MANAGE', 'MENT', 's'], ['MANAGEABLE', 'MANAGE', 'ABLE', 's'],
    ['UNMANAGEABLE', 'MANAGEABLE', 'UN', 'p'],
  ]],
  ['HEART', 'the feeling centre', [
    ['HEARTY', 'HEART', 'Y', 's'], ['HEARTS', 'HEART', 'S', 's'],
    ['HEARTED', 'HEART', 'ED', 's'], ['HEARTEN', 'HEART', 'EN', 's'],
    ['HEARTENED', 'HEARTEN', 'ED', 's'], ['DISHEARTEN', 'HEARTEN', 'DIS', 'p'],
    ['DISHEARTENED', 'DISHEARTEN', 'ED', 's'], ['HEARTLESS', 'HEART', 'LESS', 's'],
    ['HEARTLESSLY', 'HEARTLESS', 'LY', 's'], ['HEARTLESSNESS', 'HEARTLESS', 'NESS', 's'],
    ['HEARTFELT', 'HEART', 'FELT', 's'],
  ]],
  ['DO', 'to act', [
    ['DOING', 'DO', 'ING', 's'], ['REDO', 'DO', 'RE', 'p'],
    ['UNDO', 'DO', 'UN', 'p'], ['OUTDO', 'DO', 'OUT', 'p'],
    ['DOER', 'DO', 'ER', 's'], ['OVERDO', 'DO', 'OVER', 'p'],
  ]],
  ['BOOK', 'pages to read', [
    ['BOOKS', 'BOOK', 'S', 's'], ['BOOKED', 'BOOK', 'ED', 's'],
    ['BOOKING', 'BOOK', 'ING', 's'], ['BOOKLET', 'BOOK', 'LET', 's'],
    ['BOOKISH', 'BOOK', 'ISH', 's'], ['BOOKMARK', 'BOOK', 'MARK', 's'],
  ]],
  ['CLEAN', 'not dirty', [
    ['CLEANLY', 'CLEAN', 'LY', 's'], ['CLEANER', 'CLEAN', 'ER', 's'],
    ['CLEANING', 'CLEAN', 'ING', 's'], ['CLEANED', 'CLEAN', 'ED', 's'],
    ['UNCLEAN', 'CLEAN', 'UN', 'p'], ['CLEANEST', 'CLEAN', 'EST', 's'],
    ['CLEANERS', 'CLEANER', 'S', 's'],
  ]],
  ['SAFE', 'not in danger', [
    ['SAFELY', 'SAFE', 'LY', 's'], ['SAFETY', 'SAFE', 'TY', 's'],
    ['SAFER', 'SAFE', 'R', 's'], ['SAFENESS', 'SAFE', 'NESS', 's'], ['SAFES', 'SAFE', 'S', 's'],
    ['UNSAFE', 'SAFE', 'UN', 'p'], ['UNSAFELY', 'UNSAFE', 'LY', 's'],
  ]],
  ['HARD', 'not soft', [
    ['HARDLY', 'HARD', 'LY', 's'], ['HARDNESS', 'HARD', 'NESS', 's'],
    ['HARDEN', 'HARD', 'EN', 's'], ['HARDENED', 'HARDEN', 'ED', 's'],
    ['HARDENING', 'HARDEN', 'ING', 's'], ['HARDER', 'HARD', 'ER', 's'],
    ['HARDEST', 'HARD', 'EST', 's'],
  ]],
  ['SOFT', 'not hard', [
    ['SOFTLY', 'SOFT', 'LY', 's'], ['SOFTNESS', 'SOFT', 'NESS', 's'],
    ['SOFTEN', 'SOFT', 'EN', 's'], ['SOFTENED', 'SOFTEN', 'ED', 's'],
    ['SOFTENING', 'SOFTEN', 'ING', 's'], ['SOFTER', 'SOFT', 'ER', 's'],
    ['SOFTEST', 'SOFT', 'EST', 's'],
  ]],
  ['DARK', 'no light', [
    ['DARKLY', 'DARK', 'LY', 's'], ['DARKNESS', 'DARK', 'NESS', 's'],
    ['DARKEN', 'DARK', 'EN', 's'], ['DARKENED', 'DARKEN', 'ED', 's'],
    ['DARKENING', 'DARKEN', 'ING', 's'], ['DARKER', 'DARK', 'ER', 's'],
    ['DARKEST', 'DARK', 'EST', 's'],
  ]],
  ['BRIGHT', 'full of light', [
    ['BRIGHTLY', 'BRIGHT', 'LY', 's'], ['BRIGHTNESS', 'BRIGHT', 'NESS', 's'],
    ['BRIGHTEN', 'BRIGHT', 'EN', 's'], ['BRIGHTENED', 'BRIGHTEN', 'ED', 's'],
    ['BRIGHTENING', 'BRIGHTEN', 'ING', 's'], ['BRIGHTER', 'BRIGHT', 'ER', 's'],
    ['BRIGHTEST', 'BRIGHT', 'EST', 's'],
  ]],
  ['QUICK', 'fast', [
    ['QUICKLY', 'QUICK', 'LY', 's'], ['QUICKNESS', 'QUICK', 'NESS', 's'],
    ['QUICKEN', 'QUICK', 'EN', 's'], ['QUICKENED', 'QUICKEN', 'ED', 's'],
    ['QUICKENING', 'QUICKEN', 'ING', 's'], ['QUICKER', 'QUICK', 'ER', 's'],
    ['QUICKEST', 'QUICK', 'EST', 's'],
  ]],
  ['PRESS', 'to push', [
    ['PRESSURE', 'PRESS', 'URE', 's'], ['PRESSURED', 'PRESSURE', 'D', 's'],
    ['PRESSING', 'PRESS', 'ING', 's'], ['PRESSED', 'PRESS', 'ED', 's'],
    ['EXPRESS', 'PRESS', 'EX', 'p'], ['EXPRESSED', 'EXPRESS', 'ED', 's'],
    ['EXPRESSION', 'EXPRESS', 'ION', 's'], ['IMPRESS', 'PRESS', 'IM', 'p'],
    ['IMPRESSED', 'IMPRESS', 'ED', 's'], ['IMPRESSION', 'IMPRESS', 'ION', 's'],
    ['IMPRESSIVE', 'IMPRESS', 'IVE', 's'], ['SUPPRESS', 'PRESS', 'SUP', 'p'],
    ['SUPPRESSED', 'SUPPRESS', 'ED', 's'], ['SUPPRESSION', 'SUPPRESS', 'ION', 's'],
    ['DEPRESS', 'PRESS', 'DE', 'p'], ['DEPRESSED', 'DEPRESS', 'ED', 's'],
    ['DEPRESSION', 'DEPRESS', 'ION', 's'], ['COMPRESS', 'PRESS', 'COM', 'p'],
    ['COMPRESSED', 'COMPRESS', 'ED', 's'], ['COMPRESSION', 'COMPRESS', 'ION', 's'],
    ['OPPRESS', 'PRESS', 'OP', 'p'], ['OPPRESSED', 'OPPRESS', 'ED', 's'],
    ['OPPRESSION', 'OPPRESS', 'ION', 's'], ['REPRESS', 'PRESS', 'RE', 'p'],
    ['REPRESSED', 'REPRESS', 'ED', 's'], ['REPRESSION', 'REPRESS', 'ION', 's'],
  ]],
  ['SURE', 'certain', [
    ['SURELY', 'SURE', 'LY', 's'], ['UNSURE', 'SURE', 'UN', 'p'],
    ['ASSURE', 'SURE', 'AS', 'p'], ['ASSURED', 'ASSURE', 'D', 's'],
    ['ASSURES', 'ASSURE', 'S', 's'], ['REASSURE', 'ASSURE', 'RE', 'p'],
    ['REASSURED', 'REASSURE', 'D', 's'], ['REASSURES', 'REASSURE', 'S', 's'],
    ['INSURE', 'SURE', 'IN', 'p'], ['INSURED', 'INSURE', 'D', 's'],
    ['INSURES', 'INSURE', 'S', 's'], ['ENSURE', 'SURE', 'EN', 'p'],
    ['ENSURED', 'ENSURE', 'D', 's'],
  ]],
  ['SIGN', 'a mark', [
    ['SIGNAL', 'SIGN', 'AL', 's'], ['SIGNALS', 'SIGNAL', 'S', 's'],
    ['SIGNED', 'SIGN', 'ED', 's'], ['SIGNING', 'SIGN', 'ING', 's'],
    ['DESIGN', 'SIGN', 'DE', 'p'], ['DESIGNED', 'DESIGN', 'ED', 's'],
    ['DESIGNER', 'DESIGN', 'ER', 's'], ['DESIGNATE', 'DESIGN', 'ATE', 's'],
    ['DESIGNATED', 'DESIGNATE', 'D', 's'], ['DESIGNERS', 'DESIGNER', 'S', 's'],
    ['RESIGN', 'SIGN', 'RE', 'p'], ['RESIGNED', 'RESIGN', 'ED', 's'],
    ['RESIGNATION', 'RESIGN', 'ATION', 's'], ['ASSIGN', 'SIGN', 'AS', 'p'],
    ['ASSIGNED', 'ASSIGN', 'ED', 's'], ['ASSIGNMENT', 'ASSIGN', 'MENT', 's'],
    ['SIGNIFICANT', 'SIGN', 'IFICANT', 's'], ['SIGNIFICANTLY', 'SIGNIFICANT', 'LY', 's'],
  ]],
  ['POINT', 'a dot', [
    ['POINTED', 'POINT', 'ED', 's'], ['POINTING', 'POINT', 'ING', 's'],
    ['POINTS', 'POINT', 'S', 's'], ['POINTLESS', 'POINT', 'LESS', 's'],
    ['POINTLESSNESS', 'POINTLESS', 'NESS', 's'], ['APPOINT', 'POINT', 'AP', 'p'],
    ['APPOINTED', 'APPOINT', 'ED', 's'], ['APPOINTMENT', 'APPOINT', 'MENT', 's'],
    ['DISAPPOINT', 'APPOINT', 'DIS', 'p'], ['DISAPPOINTED', 'DISAPPOINT', 'ED', 's'],
    ['DISAPPOINTMENT', 'DISAPPOINT', 'MENT', 's'],
  ]],
  ['LOCK', 'to fasten', [
    ['LOCKER', 'LOCK', 'ER', 's'], ['LOCKING', 'LOCK', 'ING', 's'],
    ['LOCKED', 'LOCK', 'ED', 's'], ['UNLOCK', 'LOCK', 'UN', 'p'],
    ['UNLOCKED', 'UNLOCK', 'ED', 's'], ['BLOCK', 'LOCK', 'B', 'p'],
    ['BLOCKED', 'BLOCK', 'ED', 's'], ['BLOCKING', 'BLOCK', 'ING', 's'],
    ['BLOCKER', 'BLOCK', 'ER', 's'], ['UNBLOCK', 'BLOCK', 'UN', 'p'],
    ['UNBLOCKED', 'UNBLOCK', 'ED', 's'], ['LOCKS', 'LOCK', 'S', 's'],
  ]],
  ['TEND', 'to care for', [
    ['TENDER', 'TEND', 'ER', 's'], ['TENDED', 'TEND', 'ED', 's'],
    ['TENDING', 'TEND', 'ING', 's'], ['ATTEND', 'TEND', 'AT', 'p'],
    ['ATTENDED', 'ATTEND', 'ED', 's'], ['ATTENDS', 'ATTEND', 'S', 's'],
    ['ATTENDANCE', 'ATTEND', 'ANCE', 's'], ['INTEND', 'TEND', 'IN', 'p'],
    ['INTENDED', 'INTEND', 'ED', 's'], ['EXTEND', 'TEND', 'EX', 'p'],
    ['EXTENDED', 'EXTEND', 'ED', 's'], ['EXTENDS', 'EXTEND', 'S', 's'],
    ['EXTENDABLE', 'EXTEND', 'ABLE', 's'], ['PRETEND', 'TEND', 'PRE', 'p'],
    ['PRETENDED', 'PRETEND', 'ED', 's'],
  ]],
  ['SERVE', 'to wait on', [
    ['SERVER', 'SERVE', 'R', 's'], ['SERVED', 'SERVE', 'D', 's'],
    ['DESERVE', 'SERVE', 'DE', 'p'], ['DESERVED', 'DESERVE', 'D', 's'],
    ['RESERVE', 'SERVE', 'RE', 'p'], ['RESERVED', 'RESERVE', 'D', 's'],
    ['RESERVES', 'RESERVE', 'S', 's'], ['OBSERVE', 'SERVE', 'OB', 'p'],
    ['OBSERVED', 'OBSERVE', 'D', 's'], ['OBSERVER', 'OBSERVE', 'R', 's'],
    ['OBSERVES', 'OBSERVE', 'S', 's'], ['PRESERVE', 'SERVE', 'PRE', 'p'],
    ['PRESERVED', 'PRESERVE', 'D', 's'], ['PRESERVES', 'PRESERVE', 'S', 's'],
  ]],
  ['TEST', 'a trial', [
    ['TESTER', 'TEST', 'ER', 's'], ['TESTING', 'TEST', 'ING', 's'],
    ['TESTED', 'TEST', 'ED', 's'], ['TESTS', 'TEST', 'S', 's'],
    ['ATTEST', 'TEST', 'AT', 'p'], ['ATTESTED', 'ATTEST', 'ED', 's'],
    ['CONTEST', 'TEST', 'CON', 'p'], ['CONTESTED', 'CONTEST', 'ED', 's'],
    ['CONTESTANT', 'CONTEST', 'ANT', 's'], ['PROTEST', 'TEST', 'PRO', 'p'],
    ['PROTESTED', 'PROTEST', 'ED', 's'], ['PROTESTER', 'PROTEST', 'ER', 's'],
  ]],
  ['STATE', 'a condition', [
    ['STATED', 'STATE', 'D', 's'], ['STATES', 'STATE', 'S', 's'],
    ['STATEMENT', 'STATE', 'MENT', 's'], ['STATEMENTS', 'STATEMENT', 'S', 's'],
    ['UNDERSTATE', 'STATE', 'UNDER', 'p'], ['UNDERSTATED', 'UNDERSTATE', 'D', 's'],
    ['OVERSTATE', 'STATE', 'OVER', 'p'], ['OVERSTATED', 'OVERSTATE', 'D', 's'],
    ['RESTATE', 'STATE', 'RE', 'p'], ['RESTATED', 'RESTATE', 'D', 's'],
    ['MISSTATE', 'STATE', 'MIS', 'p'], ['MISSTATED', 'MISSTATE', 'D', 's'],
  ]],
];

// Word lookup: word -> { word, parent, affix, type, depth, root }.
export const WORDS = new Map();
for (const [root, , entries] of FAMILIES) {
  WORDS.set(root, { word: root, parent: null, affix: null, type: null, depth: 0, root });
  for (const [word, parent, affix, type] of entries) {
    const parentEntry = WORDS.get(parent);
    const depth = parentEntry ? parentEntry.depth + 1 : -1;
    WORDS.set(word, { word, parent, affix, type, depth, root });
  }
}

/** Roots whose family reaches depth 3 — the only roots a round can start from. */
export const DEPTH3_ROOTS = FAMILIES.filter(([root]) => {
  let max = 0;
  for (const entry of WORDS.values()) if (entry.root === root) max = Math.max(max, entry.depth);
  return max >= 3;
}).map(([root]) => root);

/** All distinct affixes of one root family, as {affix, type}. */
export function familyAffixes(root) {
  const seen = new Set();
  const out = [];
  for (const entry of WORDS.values()) {
    if (entry.root !== root || !entry.affix) continue;
    const key = `${entry.type}:${entry.affix}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ affix: entry.affix, type: entry.type });
  }
  return out;
}

/** Valid children of a word (entries whose parent is exactly this word). */
export function childrenOf(word) {
  const out = [];
  for (const entry of WORDS.values()) if (entry.parent === word) out.push(entry);
  return out;
}

export const ROOT_COUNT = FAMILIES.length;
export const WORD_COUNT = WORDS.size;

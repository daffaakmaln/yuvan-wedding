// Tambahkan atau hapus kata terlarang di array ini (huruf kecil semua).
export const BAD_WORDS: string[] = [
  // Bahasa Indonesia
  "anjing",
  "anjir",
  "anjay",
  "babi",
  "bangsat",
  "bego",
  "brengsek",
  "bajingan",
  "goblok",
  "idiot",
  "kampret",
  "kontol",
  "memek",
  "ngentot",
  "pantek",
  "pepek",
  "perek",
  "setan",
  "sialan",
  "tai",
  "taik",
  "tolol",
  "jancok",
  "jancuk",
  "cuk",
  "asu",
  "kimak",
  "pukimak",
  "lonte",
  "pelacur",
  "sundal",
  "puki",
  "gay",
  "rendah",
  "linglung",
  "mesum",
  "monyet",
  "terkutuk",
  "mampus",
  "tolol",
  "anjai",
  "kirek",
  "jembod",
  "jembut",
  "anjing lu",
  "anjing lu anjing",
  "jemboed",
  "manuk",
  "pantek",
  "mati",
  "matio",
  "celeng",
  "memek lu",
  "lol",
  "jancuk",
  "jancok",
  "jancokkk",
  "dancok",
  "dancuk",
  "peler",
  "tolo",
  "poke",
  "keparat",
  "wedhus",
  "wedus",
  "wewe",
  "ngewe",
  "ngentot",
  "ngentod",
  "ngentottt",
  "ora payu",
  "payu",
  "tapok",
  "modar",
  "modar o",
  "modaro",
  "sok sugih",
  "turu wae",
  "ngacot",
  "mokong",
  "bokong",
  "crot",
  "crt",
  "njing",
  "puki",
  "biadab",
  "biadap",
  "raimu",
  "mukamu",
  "matamu",
  "goblog",
  "mampui",
  "njirr",
  "mampua",
  "matane",
  "cangkemu",
  "cangkeman",
  "mancang",
  "matane ndasmu",
  "kakekmu",
  "nenekmu",
  "jangkrik",
  "jangkrek",
  "monyed",
  "mnyet",
  "teler",
  "bacot",
  "jmbutkuda",
  "bijikuda",
  "kuda",
  "asoe",
  "kwontol",
  "kntl",
  "aasu",
  "tempek",
  "tempik",
  "bgsd",
  "tempoek",
  "tuempek",
  "dasmu",
  "ndasmu",
  "njinglu",
  "telek",
  "lonte",
  "lwonte",
  "jembud",
  "itel",
  "ngaceng",
  "ngacengan",
  "ndangak",
  "wuancok",
  "ancok",
  "itil",  // Bahasa Inggris
  "fuck",
  "fucking",
  "shit",
  "bitch",
  "asshole",
  "bastard",
  "dick",
  "pussy",
  "whore",
  "slut",
  "jump boat"
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/4/g, "a")
    .replace(/1/g, "i")
    .replace(/3/g, "e")
    .replace(/0/g, "o")
    .replace(/5/g, "s")
    .replace(/7/g, "t")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collapseRepeated(text: string): string {
  return text.replace(/(.)\1+/g, "$1");
}

function escapeRegex(word: string): string {
  return word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function containsBadWord(text: string): boolean {
  const normalized = normalizeText(text);
  if (!normalized) return false;

  const collapsed = collapseRepeated(normalized);
  const collapsedNoSpace = collapsed.replace(/\s+/g, "");

  return BAD_WORDS.some((rawWord) => {
    const word = rawWord.toLowerCase();
    const collapsedWord = collapseRepeated(word);

    // Kata pendek (<= 4 huruf) dicek per kata utuh agar tidak memblokir kata sopan (misal "asu" di "masuk")
    if (word.length <= 4) {
      const pattern = new RegExp(`\\b${escapeRegex(word)}\\b`, "i");
      const collapsedPattern = new RegExp(`\\b${escapeRegex(collapsedWord)}\\b`, "i");
      return pattern.test(normalized) || collapsedPattern.test(collapsed);
    }

    // Kata panjang (> 4 huruf) dicek sebagai substring + kompresi huruf berulang
    return (
      normalized.includes(word) ||
      collapsed.includes(collapsedWord) ||
      collapsedNoSpace.includes(collapsedWord)
    );
  });
}

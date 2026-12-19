// Groups similar products next to each other within every sport.
// Runs automatically at the start of every build (node tools/build-pages.mjs),
// so newly added products are always slotted in with their own kind.
// Order inside a sport: product type -> brand -> model -> size (largest first).

// Matching order: first rule that fits wins (specific before general).
const MATCH = [
  ["ebike", /\be-?bikes?\b/],
  ["machine", /turbo trainer|smart trainer|\bskier\b|treadmill|rower\b|rowing machine|cross ?trainer|elliptical|exercise bike|spin bike|indoor bike|air bike|ski ?erg|vibration plate|power rack|smith machine|multi ?gym|cable machine|walking pad/],
  ["helmet", /helmet|headguard|head guard|headgear|scrum ?cap|facemask/],
  ["bag", /bootbag|\bbelt\b(?! (&|and) mat)|armband|flipbelt|kitbag|stickbag|caddy|wheelie|\bbags?\b|holdall|backpack|rucksack|duffle|pannier|wallet|pouch|\bcase\b|\bcover\b|\bsack\b|quiver|frame[- ]?pack|saddle pack|toptube|top tube bag|bottle carrier/],
  ["electronics", /\blights?\b|headlight|twinpack|blinder|computer|\bwatch\b|\bgps\b|tracker|heart rate|speaker|camera|headphone|earbud/],
  ["nutrition", /pre ?-?workout|\bpowder\b|chews|jellies|protein|\bbars?\b(?! (tape|end))|\bgels?\b(?! saddle)|electrolyte|vitamin|supplement|\bsnack|tablets|creatine|pre-workout|shake\b/],
  ["parts", /saddle|\bseat\b|\btyres?\b|inner tubes?|\bpedals?\b|\bwheels?\b|bearings|\bpegs\b|\bchain\b|cassette|brake|\bstuds?\b|\blaces\b|adaptors?|end plug|extension|\btrucks\b|grip ?tape/],
  ["tools", /compressor|tune up kit|\bpumps?\b|inflator|repair|wrench|multi[- ]?tool|\btools?\b|\blube\b|cleaner|\blocks?\b|\balarm\b|bat oil|mallet|gauge|applicator/],
  ["target", /score ?board|scorebook|tri-fold|smartboard|eclipse|tri-?stand|dart stand|\bstriker\b|on tour\b|dartboard|dart board|surround|oche|scoreboard|cabinet/],
  ["board", /skimboard|inline skates?|roller skates?|\bskates?\b|surfboard|paddle ?board|\bsup\b|snowboard|bodyboard|kayak|canoe|wakeboard|kiteboard|skateboard|longboard|scooter/],
  ["ski", /\bskis?\b|ski poles?|snowshoe|ski bindings?|snowboard bindings?/],
  ["gear", /weighted vest|weight vest|suspension trainer|fingerboard|\bpfd\b|harness|belay|carabiner|quickdraw|\bropes?\b|crash ?pad|hangboard|buoyancy aid|life ?jacket/],
  ["bike", /\bbmx\b(?! (pegs|pedals|tyre))|\bbikes?\b|bicycle|\bmtb\b|balance bike/],
  ["set", /package|\bsets?\b(?! of)|starter pack|player pack/],
  ["nets", /rollaway|space saver|octet|europa|centrefold|playground outdoor|stump base|stumps|bails|simulator|enclosure|netting|l-screen|crease|\bnets?\b|\bposts?\b|\bgoals?\b|\bhoops?\b|backboard|\btables?\b|court lines|umpire|rebounder|ball return|returner/],
  ["shoe", /\bshoes?\b|\bboots?\b|trainers?\b(?! (turbo|smart))|sneaker|cleats|spikes|footwear|sandals|slides|insoles?/],
  ["ball", /shuttlecock|racketball balls|molten maestro|kick stick/],
  ["racket", /\bdxm\b|maestro|polyflite|flightmate|astrox|nanoflare|arcsaber|muscle power|mm rubber|ultrafly|rackets?|racquets?|\bpaddles?\b|\bbats?\b|\bsticks?\b|golf clubs?|\bclub set|\bdrivers?\b|(?<!cast )\birons\b|iron set|putters?|wedges?|\bwoods?\b|\bcues?\b|\bdarts\b|tungsten|\bpoles?\b|\bblades?\b|\bshafts?\b|flights?\b/],
  ["ball", /\belevate\b|matchball|futsal|baseballs?|softballs?|\(sizes? \d|\bballs?\b|football|basketball|netball|volleyball|rugby ball|shuttle|\bpucks?\b|frisbee|\bdiscs?\b|pickleball/],
  ["socks", /\bsocks?\b/],
  ["gloves", /\binners?\b|gloves?|\bmitts?\b|mittens/],
  ["protect", /kneepads?|kickers|throat|contact suit|wrist saver|protective|sleeves?\b|\bpads?\b|guards?\b|shin|protector|mouthguard|gumshield|\bknee\b|elbow|brace|support|armour|chest|\bbox\b|abdo/],
  ["eyewear", /eyewear|goggles|sunglasses|glasses/],
  ["headwear", /neckwear|\bcaps?\b|\bhats?\b|beanie|headband|visor|snood|neck warmer/],
  ["jacket", /changing robe|\brobe\b|jacket|coat|gilet|\bcape\b|parka|windbreaker|anorak|smock/],
  ["bottom", /long jane|aquashort|legsuit|trouser|salopette|long john|sweatpants|\btight\b|\bshort\b|\bpant\b|dress|romper|shorts|leggings|tights|trousers|\bpants\b|joggers|skort|skirt|\bbibs?\b|salopettes|briefs|boxers|underwear|swimsuit|costume|jammers?|trunks|wetsuit|drysuit/],
  ["top", /\bgis?\b|dobok|kimono|zip ?up|half ?zip|quarter ?zip|jersey|shirt|\btee\b|\btops?\b|\bvest\b|\bbra\b|hoodie|sweatshirt|base ?layer|\bpolo\b|singlet|long ?sleeve|fleece|rash ?guard|crop/],
  ["grip", /leash|wondertape|dampener|\bgrips?\b|overgrip|\btape\b|\bwraps?\b|strings?|\btips?\b|chalk|\bwax\b|towel/],
  ["recovery", /body spray|epsom|bath salt|magnesium|massage|compression|duoball|foam roller|percussion|ice pack|recovery/],
  ["training", /robot|master drive|loops|gymnastics rings|dip station|sandbags?|collars|lifting straps|door gym|hit shield|rebound|heading station|catching|\brest\b|rest head|reformer|tower|zafu|cushion|kickboard|pull ?buoy|\bfins\b|snorkel|nose clip|earplugs|mannequin|dummy|\btarget|speed chute|sled|agility|marking|tag (rugby )?belts?|tag belt|lifter|tackle|ramp|kicker\b|soft toss|pitcher|block|brick|\bstrap\b|yoga wheel|bundle|pilates ring|\bring\b|bolster|brush|triangle|napping|cups|\biron\b|tactic|cones?|ladders?|hurdles?|machine|feeder|\bbands?\b|kettlebell|dumbbell|weights?|\bplates?\b|barbell|bench|\bracks?\b|\bmats?\b|rollers?|skipping|jump rope|medicine|slam|bosu|\bstep\b|trainer|tactics|coach|whistle|markers?|stopwatch/],
  ["kit", /headlamp|head ?torch|compass|filter|first aid|stove|\btent\b|sleeping|umbrella|\btees\b|range ?finder|trolley|linseed|extratec|fibreglass|fibretec|tactics/],
  ["bottle", /bottles?|flask|hydration|\bcages?\b/],
];
// Display order of the groups on a sport page.
const ORDER = ["machine","ebike","bike","board","ski","racket","ball","shoe","top","jacket","bottom","socks","headwear","gloves","helmet","protect","eyewear","gear","set","nets","target","training","recovery","kit","bag","grip","electronics","bottle","parts","tools","nutrition","other"];

const typeOf = name => {
  const n = name.toLowerCase();
  for (const [t, rx] of MATCH) if (rx.test(n)) return t;
  return "other";
};
const brandOf = p => (p.brand || p.name.split(/\s+/)[0] || "").toLowerCase();
// Same product in different sizes/colours/packs collapses to one model key
const modelOf = name => name.toLowerCase()
  .replace(/\([^)]*\)/g, " ")
  .replace(/\b\d+(\.\d+)?\s*("|inch|in\b|cm|mm|m\b|kg|g\b|l\b|ml|pcs|pack)/g, " ")
  .replace(/\bsize \w+|\b(xs|s|m|l|xl|xxl|junior|senior|adult|youth|kids?|men'?s|women'?s|mini|midi|maxi|small|medium|large)\b/g, " ")
  .replace(/\s+-\s+[a-z ]+$/, m => m) // keep model names after a dash
  .replace(/\b(black|white|red|blue|navy|green|yellow|orange|pink|purple|grey|gray|silver|gold|teal|lilac|burgundy|khaki|charcoal|maroon|sage|lemon|multi|multicolour)\b/g, " ")
  .replace(/[^a-z0-9]+/g, " ").trim();
const sizeOf = name => { const m = name.match(/(\d+(\.\d+)?)\s*(?:"|inch)/i); return m ? -parseFloat(m[1]) : 0; };

export function groupProducts(products) {
  const byCat = new Map();
  products.forEach((p, i) => { if (!byCat.has(p.category)) byCat.set(p.category, []); byCat.get(p.category).push(i); });
  const out = products.slice();
  for (const idx of byCat.values()) {
    const items = idx.map(i => products[i]);
    const firstSeen = new Map(); // keeps each brand/model where it first appeared
    items.forEach((p, k) => { const key = typeOf(p.name) + "|" + brandOf(p); if (!firstSeen.has(key)) firstSeen.set(key, k);
                              const mk = key + "|" + modelOf(p.name); if (!firstSeen.has(mk)) firstSeen.set(mk, k); });
    const keyed = items.map((p, k) => { const t = typeOf(p.name), b = brandOf(p), m = modelOf(p.name);
      return { p, k, t: ORDER.indexOf(t), b: firstSeen.get(t + "|" + b), m: firstSeen.get(t + "|" + b + "|" + m), s: sizeOf(p.name) }; });
    keyed.sort((a, b) => a.t - b.t || a.b - b.b || a.m - b.m || a.s - b.s || a.k - b.k);
    idx.forEach((i, j) => { out[i] = keyed[j].p; });
  }
  return out;
}
export { typeOf };

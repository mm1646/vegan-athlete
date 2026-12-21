// Groups similar products next to each other within every sport.
// Runs automatically at the start of every build (node tools/build-pages.mjs),
// so newly added products are always slotted in with their own kind.
// Order inside a sport: product type -> brand -> model -> size (largest first).

// Matching order: first rule that fits wins (specific before general).
const MATCH = [
  ["ebike", /\be-?bikes?\b/],
  ["machine", /turbo trainer|smart trainer|\bskier\b|treadmill|rower\b|rowing machine|cross ?trainer|elliptical|exercise bike|spin bike|indoor bike|air bike|ski ?erg|vibration plate|power rack|smith machine|multi ?gym|cable machine|walking pad/],
  ["socks", /\bsocks?\b/],
  ["helmet", /helmet|headguard|head guard|headgear|scrum ?cap|facemask/],
  ["bag", /hydration vest|hydra vest|skin \d+|\d+l (unisex )?running vest|bootbag|\bbelt\b(?! (&|and) mat)|armband|flipbelt|kitbag|stickbag|caddy|wheelie|\bbags?\b|holdall|backpack|rucksack|duffle|pannier|wallet|pouch|\bcase\b|\bcover\b|\bsack\b|quiver|frame[- ]?pack|saddle pack|toptube|top tube bag|bottle carrier/],
  ["electronics", /\blights?\b(?! (cushion|tab))|headlight|twinpack|blinder|computer|\bwatch\b|\bgps\b|tracker|heart rate|speaker|camera|headphone|earbud/],
  ["nutrition", /pre ?-?workout|\bpowder\b|chews|jellies|protein|\bbars?\b(?! (tape|end))|energy gels?|isotonic gels?|\bgels\b(?! saddle)|electrolyte|vitamin|supplement|\bsnack|tablets|creatine|pre-workout|shake\b/],
  ["parts", /saddle|\bseat\b|\btyres?\b|inner tubes?|\bpedals?\b|\bwheels?\b|bearings|\bpegs\b|\bchain\b|cassette|brake|\bstuds?\b|\blaces\b|adaptors?|end plug|extension|\btrucks\b|grip ?tape/],
  ["tools", /compressor|tune up kit|\bpumps?\b|inflator|repair|wrench|multi[- ]?tool|\btools?\b|\blube\b|cleaner|\blocks?\b|\balarm\b|bat oil|mallet|gauge|applicator/],
  ["target", /score ?board|scorebook|tri-fold|smartboard|eclipse|tri-?stand|dart stand|\bstriker\b|on tour\b|dartboard|dart board|surround|oche|scoreboard|cabinet/],
  ["board", /skimboard|inline skates?|roller skates?|\bskates?\b|surfboard|paddle ?board|\bsup\b|snowboard|bodyboard|kayak|canoe|wakeboard|kiteboard|skateboard|longboard|scooter/],
  ["ski", /\bskis?\b|ski poles?|snowshoe|ski bindings?|snowboard bindings?/],
  ["gear", /weighted vest|weight vest|suspension trainer|fingerboard|\bpfd\b|harness|belay|carabiner|quickdraw|\bropes?\b|crash ?pad|hangboard|buoyancy aid|life ?jacket/],
  ["bike", /\bbmx\b(?! (pegs|pedals|tyre))|\bbikes?\b|bicycle|\bmtb\b|balance bike/],
  ["set", /package|\bsets?\b(?! of)|starter pack|player pack/],
  ["nets", /rollaway|space saver|octet|europa|centrefold|playground outdoor|stump base|stumps|bails|simulator|enclosure|netting|l-screen|crease|\bnets?\b|\bposts?\b|\bgoals?\b|\bhoops?\b|backboard|\btables?\b|court lines|umpire|rebounder|ball return|returner/],
  ["shoe", /\bshoes?\b|\bboots?\b|trainers\b|sneaker|cleats|spikes|footwear|sandals|slides|insoles?/],
  ["ball", /shuttlecock|racketball balls|molten maestro|kick stick/],
  ["racket", /\bdxm\b|maestro|polyflite|flightmate|astrox|nanoflare|arcsaber|muscle power|mm rubber|ultrafly|rackets?|racquets?|\bpaddles?\b|\bbats?\b|\bsticks?\b|golf clubs?|\bclub set|\bdrivers?\b|(?<!cast )\birons\b|iron set|putters?|wedges?|\bwoods?\b|\bcues?\b|\bdarts\b|tungsten|\bblades?\b|\bshafts?\b|flights?\b/],
  ["ball", /\belevate\b|matchball|futsal|baseballs?|softballs?|\(sizes? \d|\bballs?\b|football|basketball|netball|volleyball|rugby ball|shuttle|\bpucks?\b|frisbee|\bdiscs?\b|pickleball/],
  ["socks", /\bsocks?\b/],
  ["gloves", /\binners?\b|gloves?|\bmitts?\b|mittens/],
  ["protect", /kneepads?|kickers|throat|contact suit|wrist saver|protective|(arm|calf|leg|knee|elbow|compression|shooting) sleeves?|\bpads?\b|guards?\b|shin|protector|mouthguard|gumshield|\bknee\b|elbow|brace|support|armour|chest|abdo/],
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

// 1) Special phrases that would be misread by their last word
const SPECIAL = [
  ["machine", /turbo trainer|smart trainer|cross ?trainer|treadmill|walking ?pad|\browers?\b|rowing machine|exercise bike|spin bike|indoor bike|air bike|ski ?erg|\bskier\b|elliptical|vibration plate|power rack|multi ?gym/],
  ["ebike", /\be-?bikes?\b/],
  ["gear", /suspension trainer|weighted vest|weight vest|life ?jacket|buoyancy aid|\bpfd\b|fingerboard|hangboard/],
  ["grip", /grip powder|grip box/],
  ["training", /trap bar|curl bar|gym bar|doorway|plyo box|pull ?-?up bars?|push ?-?up bars?|chin ?-?up bars?|dip bars?|strategy board|number board|rebound|reactor|notepad|folder|planner|clipboard|skills trainer|kick trainer|passing trainer|kick skills|kicking tee|batting tee|tactics? board|rebound board|kickboard|pilates reformer|reformer board|pull ?buoy|heading station|batting cage|pitching target/],
  ["other", /brxlz|stadium/],
  ["electronics", /light twinpack|twinpack lights|blinder/],
  ["tools", /repair kit/],
  ["parts", /mudguard|\bflights?\b|\bshafts?\b|\bstems?\b|\bpoints?\b|o-?rings/],
  ["nets", /easifold|rollaway|compact (in|out)door|table tennis table|\boctet\b|europa 25|space saver/],
  ["ski", /ski poles?/],
  ["racket", /trekking poles?|walking poles?|nordic walking/],
  ["target", /dartboard|dart board|score ?board|scorebook|smartboard/],
  ["board", /inline skates?|roller skates?|\bskates?$/],
  ["protect", /protective pack/],
  ["jacket", /changing robe/],
  ["nets", /netball ring/],
  ["bottom", /wetsuit/],
  ["bag", /delivery box|rear rack|saddle pack|punch bag(?! mitts)|hydration vest|hydra vest|skin \d+|\d+l (unisex )?running vest|bike with water bottle/],
];
const SPECIAL_BIKE = /bike with water bottle/;
// 2) The product's own noun - usually the last word(s) of its name
const HEAD = [
  ["socks", /socks?$/],
  ["shoe", /(?:^|[\s-])(shoes?|boots?|trainers|sneakers?|spikes|cleats|sandals|slides|insoles?|footwear)$/],
  ["helmet", /(?:^|[\s-])(helmet|headgear|headguard|facemask|scrum cap)$/],
  ["eyewear", /(?:^|[\s-])(goggles|sunglasses|glasses|eyewear)$/],
  ["headwear", /(?:^|[\s-])(caps?|hats?|beanie|headband|visor|neckwear|snood|neck warmer|neck gaiter|buff)$/],
  ["gloves", /(?:^|[\s-])(gloves?|mitts?|mittens|inners?|hand wraps)$/],
  ["jacket", /(?:^|[\s-])(jacket|coat|gilet|cape|smock|anorak|parka|robe|windbreaker|shell)$/],
  ["bottom", /(?:^|[\s-])(shorts?|leggings?|tights?|trousers?|pants?|joggers?|skort|skirt|salopettes?|briefs?|boxers?|trunks?|jammers?|legsuit|swimsuit|aquashort|wetsuit|long john|long jane|dress|romper|thong|hipster|boyshorts?|capri|underwear|bib tights|bibshorts)$/],
  ["top", /(?:^|[\s-])(tee|t-shirt|tshirt|shirt|top|jersey|hoodie|hoody|tank|singlet|vest|bra|polo|layer|sweatshirt|crew|zip|zip up|pullover|fleece|bibs?|gi|dobok|kimono|rash ?guard|crop)$/],
  ["bag", /(?:^|[\s-])(bags?|backpack|rucksack|holdall|wallet|case|pouch|belt|armband|pannier|cover|stickbag|kitbag|sack|thermobag|duffle|caddy|quiver)$/],
  ["bottle", /(?:^|[\s-])(bottles?|flasks?|cages?)$/],
  ["ball", /(?:^|[\s-])(\d+ panel rubber|balls?|football|basketball|netball|volleyball|shuttlecocks?|shuttles?|pucks?|softballs?|baseballs?|pickleballs?|futsal|matchball)$/],
  ["racket", /(?:^|[\s-])(rackets?|racquets?|bats?|sticks?|paddles?|cues?|darts?|clubs?|driver|putter|wedges?|irons|woods?|blades|rubber)$/],
  ["nets", /(?:^|[\s-])(nets?|posts?|goals?|hoops?|tables?|stumps|bails|backboard|rebounder|screen|enclosure|netting|crease)$/],
  ["board", /(?:^|[\s-])(skateboard|surfboard|snowboard|skimboard|paddleboard|paddle board|longboard|scooter|kayak|canoe|deck|sup board|board)$/],
  ["ski", /(?:^|[\s-])(skis|ski|bindings?)$/],
  ["bike", /(?:^|[\s-])(bikes?|bicycle|bmx|mtb)$/],
  ["protect", /(?:^|[\s-])(pads?|guards?|protectors?|mouthguard|gumshield|braces?|supports?|sleeves?|kneepads?|shields?|armour|abdo guard|groin guard)$/],
  ["gear", /(?:^|[\s-])(harness|belay device|belay package|carabiner|quickdraw|ropes?|crash pad)$/],
  ["grip", /(?:^|[\s-])(grips?|overgrips?|tape|strings?|tips?|chalk|wax|towel|dampeners?|leash|reel)$/],
  ["electronics", /(?:^|[\s-])(lights?|headlight|headlamp|computer|watch|gps|tracker|headphones|earbuds?)$/],
  ["recovery", /(?:^|[\s-])(massage gun|sprays?|salts|duoball)$/],
  ["nutrition", /(?:^|[\s-])(gels?|chews|jellies|tablets|capsules|drink|shake|protein)$/],
  ["target", /(?:^|[\s-])(dartboard|cabinet|surround|oche|stand|tri-stand|bracket)$/],
  ["set", /(?:^|[\s-])(set|sets|kit|package|bundle|pack)$/],
  ["tools", /(?:^|[\s-])(pumps?|inflator|tool|tools|wrench|lock|alarm|mallet|gauge|applicator|compressor|oil|lube|cleaner)$/],
  ["training", /(?:^|[\s-])(cones?|ladders?|hurdles?|mannequins?|dummy|bands?|loops?|kettlebells?|dumbbells?|weights?|plates?|barbells?|bench|racks?|mats?|rollers?|skipping rope|jump rope|blocks?|bricks?|straps?|wheel|rings?|bolster|cushion|feeder|robot|machine|target|sled|chute|markers?|whistle|stopwatch|tee|cups?|triangle|brush|rest|rest head|bridge|station|sandbags?|poles?|board|surrounds?|carrier|barrier)$/],
];
const cleanName = n => n.toLowerCase()
  .replace(/\([^)]*\)/g, " ").replace(/\[[^\]]*\]/g, " ")
  .replace(/\s[-–]\s.*$/, " ")
  .replace(/\s(with|including|incl\.?)\s.*$/, " ")
  .replace(/\s&\s.*$/, m => m) 
  .replace(/\b\d+(\.\d+)?\s*(ml|l|kg|g|mm|cm|m|pcs|pack|ft|in)\b/g, " ")
  .replace(/[^a-z0-9 \-\/]/g, " ").replace(/\s+/g, " ").trim()
  .replace(/(\s(assorted|colours?|blister|single|pair|unisex|adult|adults|junior|senior|youth|kids|mens|womens|new|pro|plus|v\d+|\d+(\.\d+)?|ii|iii|iv|back zip))+$/, "");

// Display order of the groups on a sport page.
const ORDER = ["machine","ebike","bike","board","ski","racket","ball","shoe","bra","top","jacket","bottom","socks","headwear","gloves","helmet","protect","eyewear","gear","set","nets","target","w-dumbbell","w-kettlebell","w-bar","w-plate","w-collar","rack","bench","pullup","bands","rope","boxstep","balance","mat","sandbag","training","recovery","kit","bag","grip","electronics","bottle","parts","tools","nutrition","other"];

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

const BRANDS = ["under armour","sweaty betty","runderwear","new balance","the north face","black diamond","troy lee designs","park tool","gore wear","gorewear"];
const stripBrand = p => { let n = p.name.toLowerCase(); const b = (p.brand || "").toLowerCase();
  if (b && n.startsWith(b + " ")) n = n.slice(b.length + 1);
  for (const x of BRANDS) if (n.startsWith(x + " ")) { n = n.slice(x.length + 1); break; }
  return n; };
const BOARD_SPORTS = new Set(["snowsports","watersports","skate-bmx","swimming"]);
const headType = (c, cat) => {
  for (const [t, rx] of HEAD) if (rx.test(c)) {
    if (t === "board" && !BOARD_SPORTS.has(cat)) return "training";
    if (t === "target" && cat !== "darts") return "training";
    if (t === "set") { // "hurdle set", "net and post set" -> judge by the word before
      const rest = c.replace(/\s*(set|sets|kit|package|bundle|pack)$/, "");
      if (rest && rest !== c) { const r = headType(rest, cat); if (r && r !== "set") return r; }
    }
    return t;
  }
  return null;
};
const typeOfP0 = p => {
  const full = stripBrand(p);
  for (const [t, rx] of SPECIAL) if (rx.test(full)) return SPECIAL_BIKE.test(full) ? "bike" : t;
  let c = cleanName(full);
  const amp = c.split(" & ");
  if (amp.length > 1 && !/(baseball|softball|football|basketball|netball|volleyball|rugby|tennis|cricket)$/.test(amp[0])) c = amp[0];
  const cat = p.category;
  let h = headType(c, cat) || typeOf(full);
  if (/\(sizes? \d/.test(full) && ["basketball","football","netball","volleyball","rugby"].includes(cat) && !/shoe|boot|glove|short|shirt/.test(full)) h = "ball";
  if (cat === "nutrition" && h !== "bottle") h = "nutrition";
  if (h === "nutrition" && cat !== "nutrition" && /glue/.test(c)) h = "tools";
  if (cat === "gym") {
    if (/stopwatch|timer/.test(c)) h = "electronics";
    else if (/balance|plyometric|jump box|slider|glider|hula hoop/.test(c)) h = "training";
    else if (h === "nutrition" || h === "nets") h = "training";
  }
  if (cat === "recovery" && (h === "training" || h === "ball")) h = "recovery";
  if (cat === "yoga-pilates" && (h === "ball" || h === "tools")) h = "training";
  const f = h;
  if (f === "board" && !BOARD_SPORTS.has(p.category)) return "training";
  if (f === "target" && p.category !== "darts") return "training";
  return f;
};

export function groupProducts(products) {
  const byCat = new Map();
  products.forEach((p, i) => { if (!byCat.has(p.category)) byCat.set(p.category, []); byCat.get(p.category).push(i); });
  const out = products.slice();
  for (const idx of byCat.values()) {
    const items = idx.map(i => products[i]);
    const firstSeen = new Map(); // keeps each brand/model where it first appeared
    items.forEach((p, k) => { const key = typeOfP(p) + "|" + brandOf(p); if (!firstSeen.has(key)) firstSeen.set(key, k);
                              const mk = key + "|" + modelOf(p.name); if (!firstSeen.has(mk)) firstSeen.set(mk, k); });
    const keyed = items.map((p, k) => { const t = typeOfP(p), b = brandOf(p), m = modelOf(p.name);
      return { p, k, t: ORDER.indexOf(t), b: firstSeen.get(t + "|" + b), m: firstSeen.get(t + "|" + b + "|" + m), s: sizeOf(p.name) }; });
    keyed.sort((a, b) => a.t - b.t || a.b - b.b || a.m - b.m || a.s - b.s || a.k - b.k);
    idx.forEach((i, j) => { out[i] = keyed[j].p; });
  }
  return out;
}
const GYM = [["machine",/machine|rower|rowing|air bike|treadmill|cross trainer|exercise bike/],["w-collar",/collar/],["rack",/\brack|\btree\b|\bcage\b|\bstand\b|storage/],["bench",/bench/],["pullup",/doorway|pull ?-?up|chin ?-?up|\bdip\b|\brings?\b|parallette|push ?-?up|handstand|power tower/],["w-dumbbell",/dumbbell/],["w-kettlebell",/kettlebell/],["w-plate",/plate|bumper/],["w-bar",/barbell|\bbar\b|curl bar|body ?bar/],["bands",/\bbands?\b|tube|suspension|strap|loop/],["rope",/rope|skipping/],["boxstep",/plyo|jump box|\bstep\b|stepper|deck|platform/],["balance",/balance|wobble|bosu|slider|glider/],["mat",/\bmat\b|\bmats\b|floor|tile|track|connector/],["sandbag",/sandbag|power bag|bulgarian|weight bag|filler/]];
const typeOfP = p => {
  const h = typeOfP0(p);
  if ((h === "top" || h === "other" || h === "protect") && /\bbras?\b|bralette/i.test(p.name) && !/hydration|vest/i.test(p.name)) return "bra";
  if (p.category === "gym" && (h === "training" || h === "other")) {
    const c = cleanName(stripBrand(p));
    for (const [t, rx] of GYM) if (rx.test(c)) return t;
  }
  return h;
};
export { typeOf, typeOfP };

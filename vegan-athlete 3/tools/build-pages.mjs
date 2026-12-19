// Builds a static page for every sport (e.g. /running/index.html) so Google
// can read the products without running JavaScript, and writes static sport
// links into the homepage. Run after changing products.json:
//   node tools/build-pages.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const data = JSON.parse(read("products.json"));
// Keep similar products together in every sport (runs on every build)
import { groupProducts } from "./group-products.mjs";
data.products = groupProducts(data.products);
fs.writeFileSync(path.join(root, "products.json"), JSON.stringify(data, null, 1) + "\n");

// Reuse the card markup from app.js (everything before the page script runs)
const app = read("app.js");
const lib = app.slice(0, app.indexOf("(async () => {"));
const ctx = { Intl, encodeURIComponent, String, Object, URLSearchParams, console };
vm.createContext(ctx);
vm.runInContext(lib + "\nREGION = 'uk'; this.productCard = productCard; this.esc = esc;", ctx);
const { productCard, esc } = ctx;

const SITE = "https://vgnathlete.com";
const count = s => data.products.filter(p => p.category === s).length;
const absolutise = html => html
  .replace(/(href|src)="(?!https?:|\/|#|data:|mailto:)([^"]+)"/g, '$1="/$2"')
  .replace(/href="\/index\.html"/g, 'href="/"');

const tpl = absolutise(read("category.html"));
const listing = [];
for (const c of data.categories) {
  const items = data.products.filter(p => p.category === c.slug);
  const brands = [...new Set(items.map(p => p.brand || p.retailer).filter(Boolean))];
  const n = items.length;
  const title = `Vegan ${c.name} Gear${n ? ` – ${n} Animal-Free Products` : ""} | Vegan Athlete`;
  const desc = n
    ? `Shop ${n} vegan ${c.name.toLowerCase()} products: ${c.blurb.toLowerCase()}. No leather, wool, silk or down${brands.length ? `, from brands including ${brands.slice(0, 4).join(", ")}` : ""}.`
    : `Vegan ${c.name.toLowerCase()} gear: ${c.blurb.toLowerCase()}. Coming soon to Vegan Athlete.`;
  const intro = n
    ? `<p class="cat-intro">${n} ${c.name.toLowerCase()} product${n === 1 ? "" : "s"} checked to be free of leather, wool, silk, down and other animal materials${brands.length ? `. Brands include ${esc(brands.slice(0, 8).join(", "))}` : ""}.</p>`
    : "";
  const cards = n ? items.map(productCard).join("")
    : `<p>Vegan products for this sport are coming soon. <a href="/">Browse other sports</a></p>`;
  const others = data.categories.filter(o => o.slug !== c.slug && count(o.slug))
    .map(o => `<a class="pill" href="/${o.slug}/">${esc(o.name)}</a>`).join("");
  let html = tpl
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}/${c.slug}/">`)
    .replace("<body>", `<body data-cat="${c.slug}">`)
    .replace('<h1 id="cat-title"></h1><p id="cat-blurb"></p>', `<h1 id="cat-title">${esc(c.name)}</h1><p id="cat-blurb">${esc(c.blurb)}</p>${intro}`)
    .replace('<div class="grid" id="products"></div>', `<div class="grid" id="products">${cards}</div><nav class="pills other-sports" aria-label="Other sports"><h2>More vegan sports gear</h2>${others}</nav>`);
  fs.mkdirSync(path.join(root, c.slug), { recursive: true });
  fs.writeFileSync(path.join(root, c.slug, "index.html"), html);
  listing.push(c.slug);
}

// Homepage: static sport buttons and tiles (app.js re-renders the same links)
let home = read("index.html");
const pills = data.categories.map(c => `<a class="pill" href="/${c.slug}/">${esc(c.name)}</a>`).join("");
home = home.replace(/<nav class="pills" id="sport-buttons"([^>]*)>[\s\S]*?<\/nav>/, `<nav class="pills" id="sport-buttons"$1>${pills}</nav>`);
const ordered = [...data.categories.filter(c => count(c.slug)), ...data.categories.filter(c => !count(c.slug))];
const tiles = ordered.map(c => { const n = count(c.slug); return `<a class="tile" href="/${c.slug}/"><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><span>${n ? `${n} product${n === 1 ? "" : "s"}` : "Coming soon"}</span></a>`; }).join("");
home = home.replace(/<div class="grid" id="categories">[\s\S]*?<\/div>(?=<section class="merch-promo"|<\/main>)/, `<div class="grid" id="categories">${tiles}</div>`);
fs.writeFileSync(path.join(root, "index.html"), home);

// Sitemap: sport pages instead of category.html?c=
const today = new Date().toISOString().slice(0, 10);
let sm = read("sitemap.xml").replace(/\s*<url><loc>https:\/\/vgnathlete\.com\/category\.html\?c=[^<]*<\/loc>[^\n]*<\/url>/g, "");
// Drop existing sport-page entries so re-running the build doesn't duplicate them
for (const s of listing) sm = sm.split(`\n  <url><loc>${SITE}/${s}/</loc>`).map((part, i) => i ? part.replace(/^[^\n]*<\/url>/, "") : part).join("");
const add = listing.map(s => `  <url><loc>${SITE}/${s}/</loc><lastmod>${today}</lastmod></url>`).join("\n");
sm = sm.replace(/(<url><loc>https:\/\/vgnathlete\.com\/<\/loc>[^\n]*<\/url>)/, `$1\n${add}`);
fs.writeFileSync(path.join(root, "sitemap.xml"), sm);
console.log(`Built ${listing.length} sport pages, ${data.products.length} products`);

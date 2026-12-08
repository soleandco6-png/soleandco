/* SOLÈ & CO. — one script for every page */
const WA = "923302522526"; // WhatsApp order number (country code, no + or 0)
const CATS = [["rings","Rings","ring.jpg"],["bracelets","Bracelets","bracelet.jpg"],["necklaces","Necklaces","necklaces.jpg"],["earrings","Earrings","earrings.jpg"],["studs","Studs","dune-studs.png"],["cuffs","Cuffs","cuff.jpg"],["sets","Sets","sets.jpg"]];
const P = [
{id:"aura-bracelet",name:"Aura Bracelet",cat:"bracelets",price:700,imgs:["bracelet.jpg","bracelet-2.jpg"],desc:"A slim gold bangle with a pearl-white inlay. Quiet, polished, effortless."},
{id:"emerald-pendant",name:"Emerald Pendant",cat:"necklaces",price:500,imgs:["emerald.jpg"],desc:"A gold chain with an emerald-green stone pendant. Rich, timeless and easy to layer."},
{id:"clover-necklace",name:"Clover Necklace",cat:"necklaces",price:850,imgs:["clover1.jpg"],desc:"A fine gold chain with four-leaf clover charms and sparkling crystals. Delicate, lucky and made for everyday wear."},
 {id:"muse-earrings",name:"Muse Earrings",cat:"earrings",price:220,imgs:["earrings.jpg"],desc:"Gold drops finished with a lustrous pearl. Light, graceful, ready for every moment."},
 {id:"dune-studs",name:"Dune Studs",cat:"studs",price:270,imgs:["dune-studs.png"],desc:"Gold studs set with sparkling crystals. Small, bright and easy to wear every day."},
 {id:"dahlia-cuff",name:"Dahlia Cuff",cat:"cuffs",price:850,imgs:["cuff.jpg"],desc:"A sculpted gold cuff with petal-like detailing. A statement for your wrist."},
{id:"lumi-solitaire",name:"Lumi Solitaire",cat:"necklaces",price:275,imgs:["lumi-solitaire.jpg"],desc:"A delicate gold chain with a single sparkling stone. Simple, timeless and made for everyday wear."},
{id:"elara-halo",name:"Elara Halo",cat:"necklaces",price:320,imgs:["elara-halo.jpg","elara-halo-2.jpg"],desc:"A fine gold chain finished with a polished open ring pendant. Minimal and effortless."},
{id:"oval-glow",name:"Oval Glow",cat:"necklaces",price:440,imgs:["oval-glow.jpg"],desc:"A gold chain with an oval pendant set with shimmering crystals. A soft statement for any outfit."},
{id:"soleil-studs",name:"Soleil Studs",cat:"studs",price:270,imgs:["soleil-studs.jpg"],desc:"Round gold studs framed with sparkling crystals. Bright, polished and easy to wear every day."},
{id:"vela-studs",name:"Vela Studs",cat:"studs",price:320,imgs:["vela-studs.jpg"],desc:"Sleek gold studs with a bold V shape. Clean, modern and effortless."},
{id:"aria-drops",name:"Aria Drops",cat:"earrings",price:320,imgs:["aria-drops.jpg"],desc:"Gold drop earrings with sculpted link detailing. Light, graceful and made to stand out."},
{id:"lumen-studs",name:"Lumen Studs",cat:"studs",price:300,imgs:["lumen-studs.jpg"],desc:"Gold studs covered in shimmering crystals. A little sparkle for every outfit."},
{id:"amour-bracelet",name:"Amour Bracelet",cat:"bracelets",price:550,imgs:["amour-bracelet.jpg"],desc:"A fine gold chain dotted with tiny polished hearts. Sweet, delicate and made for everyday wear."},
{id:"selene-moon",name:"Selene Moon",cat:"bracelets",price:700,imgs:["selene-moon.jpg"],desc:"A gold bracelet with a pearl-white moon, star and soft pearls. Dreamy, light and easy to love."},
{id:"marea-shell",name:"Marea Shell",cat:"bracelets",price:550,imgs:["marea-shell.jpg"],desc:"A delicate gold chain with soft shell-white stones and tiny gold beads. Quiet, pretty and effortless."},
{id:"fortuna-clover",name:"Clover Bracelet",cat:"bracelets",price:550,imgs:["clover.jpg"],desc:"A fine gold chain with four-leaf clover charms and sparkling crystals. Delicate, lucky and made for everyday wear."},
{id:"perla-pearl",name:"Perla Bracelet",cat:"bracelets",price:350,imgs:["perla.jpg","perla-2.jpg"],desc:"A slim gold chain with a single lustrous pearl. Simple, classic and polished."},
{id:"cherie-set",name:"Cherie Set",cat:"sets",price:550,imgs:["cherie.jpg","cherie-2.jpg","cherie-3.jpg"],colors:["White","Red","Black"],desc:"A dainty gold heart necklace with matching stud earrings, in white, red and black crystal. Stainless steel, sweet and polished."},
{id:"margot-set",name:"Margot Set",cat:"sets",price:620,imgs:["margot.jpg","margot-2.jpg"],desc:"A square pearl pendant necklace with matching stud earrings, framed in gold. Stainless steel, elegant and polished."},
{id:"solene-set",name:"Solene Set",cat:"sets",price:450,imgs:["solene.jpg"],desc:"A round gold pendant necklace with matching stud earrings, finished with an interlocking curve design. Stainless steel, bold and polished."},
{id:"coeur-set",name:"Coeur Set",cat:"sets",price:450,imgs:["coeur.jpg"],desc:"A dainty gold heart pendant necklace with matching heart stud earrings. Stainless steel, sweet and minimal."},
{id:"clover-set",name:"Clover Set",cat:"sets",price:450,imgs:["clover-set.jpg","clover-set-2.jpg"],colors:["White","Black"],desc:"A four-leaf clover pendant necklace with matching stud earrings, in white and black. Stainless steel, delicate and polished."},
{id:"fleur-ring", name:"Fleur Ring", cat:"rings", price:400, imgs:["fleur-ring.jpg"], sizes:["6","7","8"], desc:"Golden flower ring with a pearl centre."},
{id:"bella-ring", name:"Bella Ring", cat:"rings", price:300, imgs:["bella-ring.jpg"], free:true, desc:"Delicate bow ring with sparkling stone sides."},
{id:"roma-ring", name:"Roma Ring", cat:"rings", price:400, imgs:["roma-ring.jpg"], sizes:["6","7","8"], desc:"Roman numeral ring with a black centre and stone-set band."},
{id:"isla-ring", name:"Isla Ring", cat:"rings", price:400, imgs:["isla-ring.jpg"], sizes:["6","7","8","9"], desc:"Sleek gold band with three floating stones."},
{id:"sofia-ring", name:"Sofia Ring", cat:"rings", price:400, imgs:["sofia-ring.jpg"], sizes:["6","7","8"], desc:"Stacked look ring with a solitaire and a stone-set line."},
{id:"nova-ring", name:"Nova Ring", cat:"rings", price:400, imgs:["nova-ring.jpg"], sizes:["6","7"], desc:"Modern wrap ring with a stone-set line and a bold gold detail."},
{id:"honey-ring", name:"Honey Ring", cat:"rings", price:400, imgs:["honey-ring.jpg"], sizes:["6","7","8"], desc:"Hexagon gold band set with sparkling stones."},
{id:"nola-ring", name:"Nola Ring", cat:"rings", price:400, imgs:["nola-ring.jpg"], sizes:["6","7"], desc:"Ribbed gold band with small sparkling stones."},
{id:"rouge-necklace", name:"Rouge Necklace", cat:"necklaces", price:250, imgs:["rouge-necklace.jpg"], desc:"Gold chain necklace with a deep red clover pendant."},
{id:"mono-necklace", name:"Mono Necklace", cat:"necklaces", price:250, imgs:["mono-necklace.jpg"], desc:"Reversible clover necklace, black on one side and white on the other."},
{id:"lia-necklace",name:"Lia Necklace",cat:"necklaces",price:800,imgs:["lia-necklace.jpg","lia-necklace-2.jpg"],colors:["White","Black"],desc:"Delicate butterfly necklace with a dainty drop chain."},
{id:"mia-bracelet-white",name:"Mia Bracelet White",cat:"bracelets",price:650,imgs:["mia-bracelet-white.jpg","mia-bracelet-white-2.jpg"],desc:"Gold mesh bracelet with sparkling white stones."},
{id:"mia-bracelet-green",name:"Mia Bracelet Green",cat:"bracelets",price:650,imgs:["mia-bracelet-green.jpg","mia-bracelet-green-2.jpg"],desc:"Gold mesh bracelet with emerald green stones."},
{id:"nia-bracelet",name:"Nia Bracelet",cat:"bracelets",price:430 ,imgs:["nia-bracelet.jpg"],desc:"Dainty double chain bracelet with a sparkling stone."},
{id:"evie-bracelet",name:"Evie Bracelet",cat:"bracelets",price:260,imgs:["evie-bracelet.jpg"],desc:"Delicate gold chain bracelet with a tiny heart."},
{id:"cleo-bracelet",name:"Cleo Bracelet",cat:"bracelets",price:600,imgs:["cleo-bracelet.jpg"],desc:"Gold chain bracelet with a white clover charm."},
{id:"rosa-bracelet",name:"Rosa Bracelet",cat:"bracelets",price:430,imgs:["rosa-bracelet.jpg"],desc:"Gold chain bracelet with a bold heart charm."},
{id:"eclat-ring",name:"Eclat Ring",cat:"rings",price:650,imgs:["eclat-ring.jpg","eclat-ring-2.jpg"],sizes:["6","7","8"],desc:"Elegant gold ring with a timeless sparkle."},
{ id:"verra-bracelet", name:"Verra Bracelet", cat:"bracelets", price:390, imgs:["verra-bracelet.jpg","verra-bracelet-2.jpg"], colors:["White","Black"], desc:"Gold-tone curb chain bracelet with a minimal rectangular stone. Available in Black and White." },
{ id:"gia-studs", name:"Gia Studs", cat:"studs", price:350, imgs:["gia-studs.jpg"], desc:"Round gold-tone studs with a sparkling crystal halo and a classic centre detail." },
{ id:"lina-studs", name:"Lina Studs", cat:"studs", price:250, imgs:["lina-studs.jpg"], desc:"Timeless pearl studs set in a polished gold-tone frame." },
{ id:"stella-studs", name:"Stella Studs", cat:"studs", price:450, imgs:["stella-studs.jpg","stella-studs-2.jpg"], colors:["White","Black"], desc:"Gold-tone clover studs with a beaded edge. Available in Black and White." },
{ id:"daisy-studs", name:"Daisy Studs", cat:"studs", price:250, imgs:["daisy-studs.jpg"], desc:"Cute polished gold-tone daisy studs, perfect for everyday wear." },
{id:"bold-bracelet",name:"Bold Bracelet",cat:"bracelets",price:900,imgs:["bold-bracelet.jpg","bold-bracelet-2.jpg"],colors:["White","Black"],desc:"Gold finish clasp bangle with a glossy enamel band."},
{id:"glow-bracelet",name:"Glow Bracelet",cat:"bracelets",price:650,imgs:["glow-bracelet.jpg"],desc:"Delicate gold chain bracelet with sparkling crystals."},
{id:"spark-bracelet",name:"spark Bracelet",cat:"bracelets",price:900,imgs:["spark-bracelet.jpg"],desc:"Open gold cuff with a crystal bar. Easy to wear, adjustable fit."},
{id:"silk-bracelet",name:"Silk Bracelet",cat:"bracelets",price:650,imgs:["silk-bracelet.jpg"],desc:"Textured gold cuff with a fine woven finish."},
{id:"orbit-bracelet",name:"Orbit Bracelet",cat:"bracelets",price:700,imgs:["orbit-bracelet.jpg"],desc:"Gold chain bracelet with round clover cut-out charms."},
{id:"gem-bracelet",name:"Gem Bracelet",cat:"bracelets",price:999,imgs:["gem-bracelet.jpg","gem-bracelet-2.jpg"],colors:["Clear","Green"],desc:"Gold finish open bangle with square cut crystals."},
{id:"gem-necklace",name:"Gem Necklace",cat:"necklaces",price:650,imgs:["gem-necklace.jpg","gem-necklace-2.jpg"],colors:["Clear","Green"],desc:"Gold finish necklace with square cut crystals."},
{id:"maze-bracelet",name:"Maze Bracelet",cat:"bracelets",price:999,imgs:["maze-bracelet.jpg"],desc:"Gold bangle with a Greek key maze pattern and sparkling crystal edges."},
{id:"pebble-bracelet",name:"Pebble Bracelet",cat:"bracelets",price:950,imgs:["pebble-bracelet.jpg"],desc:"Gold double-row bracelet with smooth polished pebble-shaped discs."},
{id:"roman-bracelet",name:"Roman Bracelet",cat:"bracelets",price:600,imgs:["roman-bracelet.jpg","roman-bracelet-2.jpg"],desc:"Gold bangle with cut-out Roman numerals and crystal edges."},
{id:"capsule-necklace",name:"Capsule Necklace",cat:"necklaces",price:400,imgs:["capsule-necklace.jpg","capsule-necklace-2.jpg"],colors:["White","Black"],desc:"Gold chain necklace with link details and a two-tone capsule pendant."},
{id:"love-studs",name:"Love Studs",cat:"studs",price:350,imgs:["love-studs.jpg"],desc:"Polished gold heart studs with a smooth, bold shape."},
{id:"ice-studs",name:"Ice Studs",cat:"studs",price:750,imgs:["ice-studs.jpg"],desc:"Gold studs with a sparkling clear crystal in a textured frame."},
{id:"retro-studs",name:"Retro Studs",cat:"studs",price:750,imgs:["retro-studs.jpg"],desc:"Vintage-style gold oval studs with a pearl centre."},
{id:"bow-drops",name:"Bow Studs",cat:"studs",price:250,imgs:["bow-studs.jpg"],desc:"Gold bow studs with a hanging pearl drop."},
{id:"link-drops",name:"Link Drops",cat:"earrings",price:350,imgs:["link-drops.jpg"],desc:"Gold huggie earrings with a detachable ribbed oval link."},
{id:"puff-studs",name:"Puff Studs",cat:"studs",price:600,imgs:["puff-studs.jpg"],desc:"Chunky gold layered earrings with a glossy puffed finish."},
{id:"pearl-drops",name:"Pearl Drops",cat:"earrings",price:200,imgs:["pearl-drops.jpg"],desc:"Gold cut-out round earrings with a hanging pearl drop."},
{id:"spark-drops",name:"Spark Drops",cat:"earrings",price:350,imgs:["spark-drops.jpg"],desc:"Gold button earrings with a sparkling crystal charm."},
{id:"glint-drops",name:"Glint Drops",cat:"earrings",price:350,imgs:["glint-drops.jpg"],desc:"Gold button earrings with a crystal-set letter charm."},
{id:"disc-drops",name:"Disc Drops",cat:"earrings",price:200,imgs:["disc-drops.jpg"],desc:"Polished gold disc earrings with a double-loop charm."},
{id:"loop-drops",name:"Loop Drops",cat:"earrings",price:200,imgs:["loop-drops.jpg"],desc:"Bold gold double-loop earrings with a hanging pearl."},
{id:"mini-huggies",name:"Mini Huggies",cat:"earrings",price:350,imgs:["mini-huggies.jpg"],desc:"Small gold huggie earrings with a crystal drop."},
{id:"crest-ring",name:"Crest Ring",cat:"rings",price:250,imgs:["crest-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"twin-ring",name:"Twin Ring",cat:"rings",price:250,imgs:["twin-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"mono-ring",name:"Mono Ring",cat:"rings",price:250,imgs:["mono-ring.jpg"],sizes:["7"],desc:"Elegant gold finish ring."},
{id:"dual-ring",name:"Dual Ring",cat:"rings",price:250,imgs:["dual-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"heart-ring",name:"Heart Ring",cat:"rings",price:250,imgs:["heart-ring.jpg","heart-ring-2.jpg","heart-ring-3.jpg","heart-ring-4.jpg"],colors:["Clear","Red","Green","Black"],sizes:["6","7","8","9"],desc:"Elegant gold finish ring."},
{id:"clover-ring",name:"Clover Ring",cat:"rings",price:250,imgs:["clover-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"bloom-ring",name:"Bloom Ring",cat:"rings",price:250,imgs:["bloom-ring.jpg","bloom-ring-2.jpg"],colors:["White","Black"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"orbit-ring",name:"Orbit Ring",cat:"rings",price:250,imgs:["orbit-ring.jpg"],free:true,desc:"Elegant gold finish ring."},
{id:"coin-ring",name:"Coin Ring",cat:"rings",price:250,imgs:["coin-ring.jpg"],free:true,desc:"Elegant gold finish ring."},
{id:"lace-ring",name:"Lace Ring",cat:"rings",price:250,imgs:["lace-ring.jpg"],free:true,desc:"Elegant gold finish ring."},
{id:"pearl-ring",name:"Pearl Ring",cat:"rings",price:600,imgs:["pearl-ring.jpg"],sizes:["7","8","9"],desc:"Elegant gold finish ring."},
{id:"sky-ring",name:"Sky Ring",cat:"rings",price:320,imgs:["sky-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"petal-ring",name:"Petal Ring",cat:"rings",price:300,imgs:["petal-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"knot-ring",name:"Knot Ring",cat:"rings",price:300,imgs:["knot-ring.jpg"],sizes:["8"],desc:"Elegant gold finish ring."},
{id:"comb-ring",name:"Comb Ring",cat:"rings",price:300,imgs:["comb-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"crown-ring",name:"Crown Ring",cat:"rings",price:500,imgs:["crown-ring.jpg"],free:true,desc:"Elegant gold finish ring."},
{id:"bow-ring",name:"Bow Ring",cat:"rings",price:300,imgs:["bow-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"roman-ring",name:"Roman Ring",cat:"rings",price:300,imgs:["roman-ring.jpg"],sizes:["7","8"],desc:"Elegant gold finish ring."},
{id:"shine-ring",name:"Shine Ring",cat:"rings",price:500,imgs:["shine-ring.jpg"],sizes:["6","7","8"],desc:"Elegant gold finish ring."},
{id:"trio-ring",name:"Trio Ring",cat:"rings",price:650,imgs:["trio-ring.jpg"],sizes:["6","7","8"],desc:"Elegant gold finish ring."},
{id:"swan-necklace",name:"Swan Necklace",cat:"necklaces",price:280,imgs:["swan-necklace.jpg","swan-necklace-2.jpg"],colors:["Black","Silver"],desc:"Elegant swan pendant necklace."},
{id:"pair-necklace",name:"Pair Necklace",cat:"necklaces",price:350,imgs:["pair-necklace.jpg","pair-necklace-2.jpg"],colors:["Black","Silver"],desc:"Elegant double swan pendant necklace."},
{id:"frost-bracelet",name:"Frost Bracelet",cat:"bracelets",price:900,imgs:["frost-bracelet.jpg"],desc:"Elegant gold finish bracelet."},
{id:"petal-bracelet",name:"Petal Bracelet",cat:"bracelets",price:450,imgs:["petal-bracelet.jpg"],desc:"Elegant gold finish bracelet."},
{id:"circle-bracelet",name:"Circle Bracelet",cat:"bracelets",price:650,imgs:["circle-bracelet.jpg"],desc:"Elegant gold finish bracelet."},
{id:"jade-necklace",name:"Jade Necklace",cat:"necklaces",price:480,imgs:["jade-necklace.jpg"],desc:"Elegant gold finish necklace."},
{id:"tile-necklace",name:"Tile Necklace",cat:"necklaces",price:420,imgs:["tile-necklace.jpg","tile-necklace-2.jpg"],colors:["White","Black"],desc:"Elegant gold finish necklace."},
{id:"siena-ring",name:"Siena Ring",cat:"rings",price:300,imgs:["siena-ring.jpg"],sizes:["6","7","8","9"],desc:"Elegant gold finish ring."},
{id:"pearl-necklace",name:"Pearl Necklace",cat:"necklaces",price:650,imgs:["pearl-necklace.jpg"],desc:"Elegant gold finish necklace."},
{id:"love-necklace",name:"Love Necklace",cat:"necklaces",price:250,imgs:["love-necklace.jpg"],desc:"Elegant gold finish necklace."},
{id:"ridge-ring",name:"Ridge Ring",cat:"rings",price:300,imgs:["ridge-ring.jpg"],free:true,desc:"Bold gold heart ring with a ribbed design."},
{id:"weave-ring",name:"Weave Ring",cat:"rings",price:300,imgs:["weave-ring.jpg"],sizes:["6"],desc:"Woven gold band ring with a textured finish."},
{id:"onyx-bracelet",name:"Onyx Bracelet",cat:"bracelets",price:650,imgs:["onyx-bracelet.jpg"],desc:"Gold link bracelet with a black oval centre."},
{id:"wave-bracelet",name:"Wave Bracelet",cat:"bracelets",price:800,imgs:["wave-bracelet.jpg"],desc:"Silver wave bangle with sparkling crystal lines."},
{id:"solo-ring",name:"Solo Ring",cat:"rings",price:250,imgs:["solo-ring.jpg","solo-ring-2.jpg"],colors:["Gold","Silver"],sizes:["7","8"],desc:"Classic solitaire ring with a single sparkling stone."},
{id:"cloud-necklace",name:"Cloud Necklace",cat:"necklaces",price:750,imgs:["cloud-necklace.jpg"],desc:"Layered gold chains with puffy heart charms."},
{id:"disc-set",name:"Disc Set",cat:"sets",price:600,imgs:["disc-set.jpg","disc-set-2.jpg"],colors:["White","Black"],desc:"Round disc necklace and studs set."},
{id:"block-drops",name:"Block Drops",cat:"earrings",price:200,imgs:["block-drops.jpg"],desc:"Square gold studs with a pearl drop."},
{id:"swan-studs",name:"Swan Studs",cat:"studs",price:300,imgs:["swan-studs.jpg"],desc:"Navy crystal swan studs with a gold edge."},
{id:"dome-ring",name:"Dome Ring",cat:"rings",price:380,imgs:["dome-ring.jpg"],free:true,desc:"Bold gold flower ring with a ribbed, domed design."},
{id:"dune-set",name:"Dune-Set",cat:"sets",price:380,imgs:["dune-set.jpg","dune-set-2.jpg"],desc:"Round dune necklace and studs set."},
{id:"luna-set",name:"Luna-Set",cat:"sets",price:380,imgs:["luna-set.jpg","luna-set-2.jpg"],desc:"Round luna necklace and studs set."},


]

/* ---------- ring sizes ---------- */
/* Har ring ki apni line mein sizes:[...] likha hai, wahin se badlo.
   Free size ke liye line mein sizes ki jagah free:true likho (ya id yahan FREE_SIZE mein daalo). */
const RING_SIZES = ["6","7","8","9"];   // sirf us ring ke liye jis ki line mein sizes na ho
const FREE_SIZE = [];                   // free size ids, e.g. ["fleur-ring","bella-ring"]
P.forEach(p => {
  if (p.cat !== "rings") return;
  if (p.free || FREE_SIZE.includes(p.id)) { p.free = true; p.sizes = null; }
  else if (!p.sizes) p.sizes = RING_SIZES;
});

const $ = s => document.querySelector(s);
const img = f => "images/" + f;
const rs = n => "Rs. " + n.toLocaleString("en-US");
const find = id => P.find(p => p.id === id);
const sz = s => s ? (s === "Free Size" ? "Free Size" : "Size " + s) : "";
/* colour -> matching photo (colour number = photo number) */
const imgFor = (p, color) => { const i = p.colors ? p.colors.indexOf(color) : -1; return p.imgs[i >= 0 && p.imgs[i] ? i : 0]; };
let cart = [];
try { cart = JSON.parse(localStorage.getItem("soleCart2")) || []; } catch (e) {}
const save = () => { try { localStorage.setItem("soleCart2", JSON.stringify(cart)); } catch (e) {} };
const lines = () => cart.map(c => ({...c, p: find(c.id)})).filter(c => c.p);
const total = () => lines().reduce((s, c) => s + c.p.price * c.qty, 0);

/* ---------- delivery ---------- */
const FREE_DELIVERY_AT = 3000;  // free delivery from this subtotal
const DELIVERY_CHARGE = 300;    // delivery charge below that
const delivery = () => { const t = total(); return t === 0 || t >= FREE_DELIVERY_AT ? 0 : DELIVERY_CHARGE; };
const grand = () => total() + delivery();

function card(p) {
  return `<a class="card" href="product.html?id=${p.id}"><div class="ph"><img src="${img(p.imgs[0])}" alt="${p.name}" loading="lazy">${p.imgs[1] ? `<img class="alt" src="${img(p.imgs[1])}" alt="">` : ""}</div><h3>${p.name}</h3><p>${rs(p.price)}</p></a>`;
}

/* ---------- cart ---------- */
function addToCart(id, size, qty = 1, color = "") {
  const key = id + "|" + (size || "") + "|" + (color || "");
  const hit = cart.find(c => c.key === key);
  if (hit) hit.qty += qty; else cart.push({key, id, size: size || "", color: color || "", qty});
  save(); renderCart(); openCart();
}
function renderCart() {
  const L = lines(), n = L.reduce((s, c) => s + c.qty, 0);
document.querySelectorAll("#cc").forEach(e => e.textContent = n);
  const box = $("#cart-items"); if (!box) return;
  box.innerHTML = L.length ? L.map(c => `<div class="ci"><img src="${img(imgFor(c.p, c.color))}" alt=""><div><h4>${c.p.name}</h4><small>${c.size ? sz(c.size) + " · " : ""}${c.color ? c.color + " · " : ""}${rs(c.p.price)}</small><div class="qty"><button data-act="minus" data-key="${c.key}" aria-label="Less">−</button><span>${c.qty}</span><button data-act="plus" data-key="${c.key}" aria-label="More">+</button></div></div><button class="x" data-act="del" data-key="${c.key}" aria-label="Remove">×</button></div>`).join("")
    : `<div class="empty"><h3>Your bag is empty</h3><p>Discover something beautiful for your collection.</p><a class="btn" href="shop.html">Shop now</a></div>`;
  $("#cart-total").textContent = rs(total());
  $("#go-checkout").style.display = L.length ? "block" : "none";
  if (document.body.dataset.page === "checkout") renderSummary();
}
function openCart() { $("#drawer").classList.add("on"); $("#veil").classList.add("on"); document.body.classList.add("lock"); }
function closeCart() { $("#drawer").classList.remove("on"); $("#veil").classList.remove("on"); document.body.classList.remove("lock"); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const c = cart.find(x => x.key === b.dataset.key); if (!c) return;
  if (b.dataset.act === "plus") c.qty++;
  if (b.dataset.act === "minus") c.qty--;
  if (b.dataset.act === "del") c.qty = 0;
  cart = cart.filter(x => x.qty > 0); save(); renderCart();
});

/* ---------- search ---------- */
function openSearch() { $("#search").classList.add("on"); $("#q").focus(); }
function closeSearch() { $("#search").classList.remove("on"); $("#q").value = ""; $("#results").innerHTML = ""; }
function runSearch(v) {
  v = v.trim().toLowerCase();
  const r = v ? P.filter(p => (p.name + " " + p.cat).toLowerCase().includes(v)) : [];
  $("#results").innerHTML = v && !r.length ? "<p>No pieces found.</p>" : r.map(p => `<a href="product.html?id=${p.id}"><img src="${img(p.imgs[0])}" alt=""><span>${p.name}<small>${rs(p.price)}</small></span></a>`).join("");
}
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeSearch(); closeCart(); } });

/* ---------- shared layout ---------- */
function shell() {
  $("#top").innerHTML = `<div class="ann">Free delivery on orders above Rs. 3,000</div>
  <header><a class="logo" href="index.html">SOLÈ &amp; CO.</a>
  <nav><a href="shop.html">Shop</a><a href="index.html#collections">Collections</a><a href="index.html#about">About</a><a href="#contact">Contact</a></nav>
  <div class="acts"><a class="ig" href="https://instagram.com/soleandco.pk" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></a><button onclick="openSearch()">Search</button><button onclick="openCart()">Bag <span id="cc">0</span></button></div></header>`;
  $("#bottom").innerHTML = `<footer id="contact"><div class="fg"><div><div class="logo">SOLÈ &amp; CO.</div><p>Timeless jewellery, thoughtfully made.</p></div>
  <div><h4>Shop</h4>${CATS.map(c => `<a href="shop.html?c=${c[0]}">${c[1]}</a>`).join("")}</div>
  <div><h4>Contact</h4><a href="https://wa.me/${WA}" target="_blank" rel="noopener" class="igf"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.67-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> Order on WhatsApp</a><a href="https://instagram.com/soleandco.pk" target="_blank" rel="noopener" class="igf"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg> @soleandco.pk</a></div></div>
  <div class="fb">© 2026 SOLÈ &amp; CO. All rights reserved.</div></footer>
  <div id="veil" onclick="closeCart()"></div>
  <aside id="drawer"><div class="dh"><h2>Shopping Bag</h2><button onclick="closeCart()" aria-label="Close">×</button></div><div id="cart-items"></div>
  <div class="df"><div class="sub"><span>Subtotal</span><strong id="cart-total">Rs. 0</strong></div><a id="go-checkout" class="btn" href="checkout.html">Checkout</a></div></aside>
  <div id="search"><div class="sb"><button class="sx" onclick="closeSearch()" aria-label="Close">×</button><input id="q" placeholder="Search jewellery…" autocomplete="off" oninput="runSearch(this.value)"><div id="results"></div></div></div>`;
}

/* ---------- pages ---------- */
function pageHome() {
  $("#collections-grid").innerHTML = CATS.map(c => `<a class="coll" href="shop.html?c=${c[0]}"><img src="${img(c[2])}" alt="${c[1]}" loading="lazy"><span>${c[1]}</span></a>`).join("");
  $("#best").innerHTML = P.slice(0, 4).map(card).join("");
}
function pageShop() {
  const c = new URLSearchParams(location.search).get("c") || "all";
  const cat = CATS.find(x => x[0] === c);
  $("#shop-title").textContent = cat ? cat[1] : "All Jewellery";
  $("#filters").innerHTML = [["all","All"], ...CATS.map(x => [x[0], x[1]])].map(x => `<a href="shop.html?c=${x[0]}" class="${x[0] === c ? "cur" : ""}">${x[1]}</a>`).join("");
  const list = P.filter(p => c === "all" || p.cat === c);
  $("#grid").innerHTML = list.length ? list.map(card).join("") : `<div class="soon"><h3>New pieces arriving soon</h3><p>Message us on WhatsApp and we will help you choose.</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent("Hello SOLÈ & CO.! I'd like to know about your " + (cat ? cat[1] : "jewellery") + ".")}">Message us</a></div>`;
}
function pageProduct() {
  const p = find(new URLSearchParams(location.search).get("id"));
  if (!p) { $("#pd").innerHTML = `<div class="soon"><h3>Piece not found</h3><a class="btn" href="shop.html">Back to shop</a></div>`; return; }
  document.title = p.name + " | SOLÈ & CO.";
  let size = p.free ? "Free Size" : "", qty = 1, color = p.colors ? p.colors[0] : "";
  $("#pd").innerHTML = `<div class="gal"><img id="big" src="${img(imgFor(p, color))}" alt="${p.name}">${p.imgs.length > 1 ? `<div class="th">${p.imgs.map(i => `<img src="${img(i)}" alt="" onclick="document.getElementById('big').src=this.src">`).join("")}</div>` : ""}</div>
  <div class="pi"><a class="crumb" href="shop.html?c=${p.cat}">← ${CATS.find(x => x[0] === p.cat)[1]}</a><h1>${p.name}</h1><p class="price">${rs(p.price)}</p><p>${p.desc}</p>
  ${p.sizes ? `<div class="row"><span>Size</span><div class="colors" id="size-btns">${p.sizes.map(s => `<button type="button">${s}</button>`).join("")}</div></div>` : ""}
  ${p.free ? `<div class="row"><span>Size</span><div class="colors" id="size-btns"><button type="button" class="cur">Free Size</button></div></div>` : ""}
  ${p.colors ? `<div class="row"><span>Colour</span><div class="colors" id="color-btns">${p.colors.map((c, i) => `<button type="button" class="${i === 0 ? "cur" : ""}" data-color="${c}">${c}</button>`).join("")}</div></div>` : ""}
  <div class="row"><span>Quantity</span><div class="qty big"><button id="m">−</button><span id="qn">1</span><button id="pl">+</button></div></div>
  <button class="btn" id="add">Add to bag</button><p id="msg" class="msg"></p>
  <details><summary>Shipping</summary><p>Delivery charges are ${rs(DELIVERY_CHARGE)}. Free delivery on orders above ${rs(FREE_DELIVERY_AT)}. Delivery times vary by city.</p></details>
  <details><summary>Returns</summary><p>Items must be returned in original condition. Message us on WhatsApp for help.</p></details></div>`;
  document.querySelectorAll("#size-btns button").forEach(b => b.onclick = () => {
    document.querySelectorAll("#size-btns button").forEach(x => x.classList.remove("cur"));
    b.classList.add("cur");
    size = b.textContent;
    $("#msg").textContent = "";
  });
  document.querySelectorAll("#color-btns button").forEach(b => b.onclick = () => {
    document.querySelectorAll("#color-btns button").forEach(x => x.classList.remove("cur"));
    b.classList.add("cur");
    color = b.dataset.color;
    $("#big").src = img(imgFor(p, color));
  });
  $("#m").onclick = () => { qty = Math.max(1, qty - 1); $("#qn").textContent = qty; };
  $("#pl").onclick = () => { qty++; $("#qn").textContent = qty; };
  $("#add").onclick = () => { if (p.sizes && !size) { $("#msg").textContent = "Please select a size."; return; } addToCart(p.id, size, qty, color); };
}
function renderSummary() {
  const L = lines();
  const dRow = L.length ? `<div class="sl"><span>Delivery</span><span>${delivery() ? rs(delivery()) : "Free"}</span></div>` : "";
  $("#sum-items").innerHTML = L.map(c => `<div class="sl"><span>${c.p.name}${c.size ? " (" + sz(c.size) + ")" : ""}${c.color ? " (" + c.color + ")" : ""} × ${c.qty}</span><span>${rs(c.p.price * c.qty)}</span></div>`).join("") + dRow || "<p>Your bag is empty.</p>";
  $("#sum-total").textContent = rs(grand());
  $("#ship").textContent = !L.length ? "" : delivery() ? "Add " + rs(FREE_DELIVERY_AT - total()) + " more for free delivery" : "Free delivery";
}
function placeOrder(e) {
  e.preventDefault();
  const L = lines(); if (!L.length) { alert("Your bag is empty. Please add a piece first."); return; }
  const v = id => document.getElementById(id).value.trim();
  const msg = `Hello SOLÈ & CO.! I would like to place an order.\n\nName: ${v("cn")}\nPhone: ${v("cp")}\nCity: ${v("cc2")}\nAddress: ${v("ca")}\n\nOrder:\n` +
    L.map(c => `• ${c.p.name}${c.size ? " (" + sz(c.size) + ")" : ""}${c.color ? " (Colour: " + c.color + ")" : ""} x${c.qty} - ${rs(c.p.price * c.qty)}`).join("\n") + `\n\nSubtotal: ${rs(total())}\nDelivery: ${delivery() ? rs(delivery()) : "Free"}\nTotal: ${rs(grand())}`;
  const url = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  cart = []; save(); renderCart();
  window.open(url, "_blank") || (location.href = url);
  $("#done").style.display = "block";
}
document.addEventListener("DOMContentLoaded", () => {
  shell(); renderCart();
  ({home: pageHome, shop: pageShop, product: pageProduct, checkout: renderSummary})[document.body.dataset.page]?.();
});
// Jälkiveloituskuukauden 80,00 € hyvitys avoimeen Paylink-loppulunastustilaukseen (ADR 0012 k. 5, päätös 1.12.2026).
//
//   node tools/paylink-hyvitys.mjs [--month YYYY-MM] [--bike Bxxxxxx]          kuivaharjoitus (oletus), ei muuta mitään
//   node tools/paylink-hyvitys.mjs --apply [--month YYYY-MM] [--bike Bxxxxxx]  tekee PUT/DELETE-kutsut
//   node tools/paylink-hyvitys.mjs --test --email <osoite>                    luo, muokkaa ja poistaa YHDEN testitilauksen
//
// Valinta: kuukauden Done-tilaiset tyypin 7 "pidennys - jälkiveloitus" -CR:t, joilla lasku on luotu.
// Tilaus: customrecord_payment_requests (bike + tuote "Työsuhdepyörän loppulunastus"), sitten GET /orders/{id}.
// Paylink API on totuus tilasta, riveistä ja summasta. Raportit: imports/<pvm>-paylink-hyvitys/
// raportti.csv (kaikki pyörät), lapikaynti.csv (ohitetut) ja yhteenveto.md; jokainen ajo lisää omat rivinsä.
//
// Paylink-avain luetaan PAYLINK_API_KEY-ympäristömuuttujasta tai paikallaan tiedostosta
// cf-gbb-tools/.dev.vars. Sitä ei kopioida eikä tulosteta.

import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { loadConfig, getAccessToken, createClient } from "./netsuite-auth.mjs";

const BASE_URL = "https://app.paylink.fi/api/v1";
const ITEM_TITLE = "Työsuhdepyörän loppulunastus"; // sama vakio kuin skriptissä 1479; muut järjestelmät lukevat items[0].title
const CREDIT_CENTS = 8000; // 80,00 € brutto per laskutettu jälkiveloituskuukausi
const TAX_RATE_ID = "fi_standard"; // 25,5 %
const MIN_TOTAL_CENTS = 65; // Paylinkin tilauksen minimisumma 0,65 €
const MONTH_LINE = /^Hyvitys (\d{2})\/(\d{4})$/; // erottaa kuukausihyvityksen 1479:n pelkästä "Hyvitys"-huoltohyvitysrivistä

// ---------- puhtaat funktiot (testattu tiedostossa paylink-hyvitys.test.mjs) ----------

export const creditTitle = (month) => `Hyvitys ${month.slice(5, 7)}/${month.slice(0, 4)}`; // "2026-12" -> "Hyvitys 12/2026"

export const orderTotalCents = (order) =>
  order.items.reduce((s, i) => s + (i.total_price_cents ?? i.unit_total_price_cents * i.quantity), 0);

/**
 * Päätös yhdelle tilaukselle. Palauttaa { action: "add" | "delete" | "review", reason? }.
 * `orders` = kaikki pyörän API:sta luetut loppulunastustilaukset (poistetut eli 404 jo pois).
 */
export function decide(orders, month) {
  if (orders.some((o) => o.status === "completed")) return { action: "review", reason: "tilaus on jo maksettu" };
  const open = orders.filter((o) => o.status === "pending");
  if (open.length === 0) return { action: "review", reason: "tilausta ei löydy" };
  if (open.length > 1) return { action: "review", reason: "useampi avoin loppulunastustilaus" };
  const order = open[0];
  if (order.items?.[0]?.title !== ITEM_TITLE) return { action: "review", reason: "tilauksen tuote ei ole loppulunastus" };
  const title = creditTitle(month);
  if (order.items.some((i) => i.title === title)) return { action: "review", reason: `tilauksella on jo rivi ${title}` };
  const earlier = order.items.find((i) => MONTH_LINE.test(i.title));
  if (earlier) return { action: "review", reason: `tilauksella on aiemman kuukauden rivi ${earlier.title}` };
  // Omistajan päätös 1.12.2026: alle 80,65 € poistetaan, koska hyvityksen jälkeen jäisi alle Paylinkin 0,65 € minimin.
  return orderTotalCents(order) >= CREDIT_CENTS + MIN_TOTAL_CENTS ? { action: "add", order } : { action: "delete", order };
}

/** Uusi rivilista: olemassa olevat rivit muuttumattomina samassa järjestyksessä, hyvitysrivi viimeisenä. */
export function editedItems(items, month) {
  return [
    ...items.map((i) => ({
      title: i.title,
      unit_total_price_cents: i.unit_total_price_cents,
      quantity: i.quantity,
      tax_rate_id: i.tax_rate_id,
      ...(i.product_id != null ? { product_id: i.product_id } : {}),
    })),
    { title: creditTitle(month), unit_total_price_cents: -CREDIT_CENTS, quantity: 1, tax_rate_id: TAX_RATE_ID },
  ];
}

/** Tarkistaa uudelleen luetun tilauksen PUT:n jälkeen. Palauttaa virhetekstin tai null. */
export function verifyEdited(before, after, month) {
  const expected = editedItems(before.items, month);
  const got = after.items ?? [];
  if (got.length !== expected.length) return `rivejä ${got.length}, odotettiin ${expected.length} (PUT ei korvannut rivilistaa?)`;
  if (got[0].title !== ITEM_TITLE) return `items[0].title on "${got[0].title}"`;
  const last = got.at(-1);
  if (last.title !== creditTitle(month) || last.unit_total_price_cents !== -CREDIT_CENTS) return `viimeinen rivi on "${last.title}" ${last.unit_total_price_cents}`;
  if (Number(last.tax_rate_pct) !== 25.5) return `hyvitysrivin ALV ${last.tax_rate_pct} %`;
  // 80,00 € brutto / 1,255 = 63,745 € netto -> noin -63,75 € netto ja -16,25 € ALV; sallitaan 1 sentin pyöristys.
  if (Math.abs(last.unit_base_price_cents + 6375) > 1 || last.unit_base_price_cents + last.unit_tax_cents !== -CREDIT_CENTS)
    return `hyvitysrivin netto ${last.unit_base_price_cents} / ALV ${last.unit_tax_cents} senttiä, odotettiin noin -6375 / -1625`;
  if (orderTotalCents(after) !== orderTotalCents(before) - CREDIT_CENTS) return `summa ${orderTotalCents(after)}, odotettiin ${orderTotalCents(before) - CREDIT_CENTS}`;
  return null;
}

export const eur = (cents) => (cents / 100).toFixed(2).replace(".", ",");

export const itemsText = (items) =>
  items.map((i) => `${i.title} ${eur(i.total_price_cents ?? i.unit_total_price_cents * i.quantity)} €`).join(" | ");

/** Selkokielinen peruste raporttiin. */
export function peruste(d, { month, lasku, totalCents }) {
  if (d.action === "review") return `Ohitettu: ${d.reason}. Tilausta ei muutettu, käsiteltävä käsin.`;
  const base = `Jälkiveloituskuukausi ${creditTitle(month).slice(8)} laskutettu (lasku ${lasku}), kattaa 80,00 € brutto (ADR 0012 k. 5); summa ${eur(totalCents)} €`;
  return d.action === "add"
    ? `${base} ≥ 80,65 € → hyvitysrivi ${creditTitle(month)} -80,00 €`
    : `${base} < 80,65 € → tilaus poistettu, ettei asiakas maksa sitä`;
}

const cell = (v) => {
  const s = v == null ? "" : String(v);
  return /[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const csvLine = (values) => values.map(cell).join(";") + "\r\n";
export const toCsv = (header, rows) => csvLine(header) + rows.map((r) => csvLine(header.map((h) => r[h]))).join("");

const helsinkiDate = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Helsinki" }).format(new Date()); // YYYY-MM-DD

// ---------- Paylink ----------

function loadPaylinkKey() {
  if (process.env.PAYLINK_API_KEY) return process.env.PAYLINK_API_KEY.trim();
  const path = join(process.env.GBB_TOOLS_DIR ?? join(process.cwd(), "..", "cf-gbb-tools"), ".dev.vars");
  let raw = "";
  try { raw = readFileSync(path, "utf8"); } catch { /* virhe alla */ }
  const m = /^\s*PAYLINK_API_KEY\s*=\s*(.*)$/m.exec(raw);
  const value = m?.[1].trim().replace(/^(["'])(.*)\1$/, "$2");
  if (!value) throw new Error(`PAYLINK_API_KEY puuttuu (ympäristömuuttuja tai ${path}).`);
  return value;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function paylinkClient(apiKey) {
  /** Palauttaa { ok, status, body, text }. Peräkkäiset kutsut, 250 ms tauko, uusinta 429/5xx:llä (1, 2, 4, 8 s). */
  async function call(method, path, payload) {
    for (let attempt = 0; ; attempt++) {
      await sleep(250);
      let res;
      try {
        res = await fetch(BASE_URL + path, {
          method,
          headers: { Authorization: `Token ${apiKey}`, "Content-Type": "application/json", Accept: "application/json" },
          body: payload ? JSON.stringify(payload) : undefined,
        });
      } catch (e) {
        if (attempt < 4) { await sleep(1000 * 2 ** attempt); continue; }
        return { ok: false, status: 0, text: String(e.message ?? e) };
      }
      if ((res.status === 429 || res.status >= 500) && attempt < 4) { await sleep(1000 * 2 ** attempt); continue; }
      const text = await res.text();
      let body = null;
      try { body = text ? JSON.parse(text) : null; } catch { /* ei JSONia */ }
      return { ok: res.ok, status: res.status, body, text: `HTTP ${res.status}: ${body?.errors?.join("; ") ?? text}`.slice(0, 500) };
    }
  }
  return {
    get: (id) => call("GET", `/orders/${id}`),
    create: (payload) => call("POST", "/orders", payload),
    // inferred: dokumentaatio (PAYLINK_API.md) ei kerro, korvaako PUT items-listan vai yhdistääkö sen.
    // Oletus: korvaa. Siksi lähetetään koko lista ja verifyEdited lukee tuloksen uudelleen. --test ratkaisee asian.
    // inferred: PUT:n pakolliset kentät eivät ole dokumentoitu; lähetetään olemassa olevat muokattavat kentät takaisin samoina.
    edit: (order, items) => call("PUT", `/orders/${order.id}`, {
      ...Object.fromEntries(["email", "customer_locale", "due_date", "notes", "reference", "info_before", "info_after", "address"]
        .filter((k) => order[k] != null).map((k) => [k, order[k]])),
      items,
    }),
    remove: (id) => call("DELETE", `/orders/${id}`),
  };
}

const short = (r) => (r ? r.text.slice(0, 200) : "");

/**
 * Sama polku --apply-, kuivaharjoitus- ja --test-ajossa. Palauttaa raporttirivin toimenpideosan.
 * Lisäys: PUT, uudelleenluku, tarkistus. Poisto: DELETE ja tarkistus, että GET palauttaa 404.
 */
async function act(pl, action, order, month, apply) {
  const total = orderTotalCents(order);
  if (action === "add") {
    const out = { toimenpide: "lisätty hyvitysrivi" };
    if (!apply) {
      const base = -Math.round(CREDIT_CENTS / 1.255); // paikallinen arvio; Paylink laskee oikean jaon
      return { ...out, status: "muutettaisiin", rivit_jalkeen: itemsText(editedItems(order.items, month)), summa_jalkeen_eur: eur(total - CREDIT_CENTS),
        hyvitysrivi_netto_eur: eur(base), hyvitysrivi_alv_eur: eur(-CREDIT_CENTS - base) };
    }
    const put = await pl.edit(order, editedItems(order.items, month));
    if (!put.ok) return { ...out, status: "virhe", api_vastaus: `PUT ${short(put)}`, virhe_syy: `PUT ${put.text}` };
    const re = await pl.get(order.id);
    const api_vastaus = `PUT HTTP ${put.status}; GET ${short(re)}`;
    if (!re.ok) return { ...out, status: "virhe", api_vastaus, tarkistus: "uudelleenluku epäonnistui", virhe_syy: `PUT ok, GET ${re.text}` };
    const bad = verifyEdited(order, re.body, month);
    const credit = re.body.items.at(-1);
    return { ...out, status: bad ? "virhe" : "muutettu", api_vastaus, tarkistus: bad ?? "ok", virhe_syy: bad ? `PUT ok, tarkistus: ${bad}` : "",
      rivit_jalkeen: itemsText(re.body.items), summa_jalkeen_eur: eur(orderTotalCents(re.body)),
      hyvitysrivi_netto_eur: credit?.unit_base_price_cents != null ? eur(credit.unit_base_price_cents) : "",
      hyvitysrivi_alv_eur: credit?.unit_tax_cents != null ? eur(credit.unit_tax_cents) : "" };
  }
  const out = { toimenpide: "poistettu", rivit_jalkeen: "(tilaus poistettu)" };
  if (!apply) return { ...out, status: "poistettaisiin" };
  const del = await pl.remove(order.id);
  if (!del.ok) return { ...out, rivit_jalkeen: "", status: "virhe", api_vastaus: `DELETE ${short(del)}`, virhe_syy: `DELETE ${del.text}` };
  const gone = await pl.get(order.id);
  const ok = gone.status === 404;
  return { ...out, status: ok ? "poistettu" : "virhe", api_vastaus: `DELETE HTTP ${del.status}; GET HTTP ${gone.status}`,
    tarkistus: ok ? "ok" : `GET palautti ${gone.status}, tilaus ei poistunut`, virhe_syy: ok ? "" : "DELETE ok, mutta tilaus luettavissa yhä" };
}

// ---------- raportti ----------

const REPORT_COLS = ["ajoaika", "tila", "pyora", "cr", "cr_kausi", "lasku", "paylink_tilaus_id", "paylink_numero", "tilauksen_tila_ennen",
  "rivit_ennen", "summa_ennen_eur", "toimenpide", "peruste", "rivit_jalkeen", "summa_jalkeen_eur", "hyvitysrivi_netto_eur",
  "hyvitysrivi_alv_eur", "status", "api_vastaus", "tarkistus", "virhe_syy"];
const REVIEW_COLS = ["ajoaika", "tila", "pyora", "cr", "tilaus", "syy", "tilauksen tila"];
const RULE = "hyvitys 80,00 € brutto (ALV 25,5 %, fi_standard) rivinä `Hyvitys MM/YYYY` viimeisenä; summa ≥ 80,65 € → hyvitysrivi, < 80,65 € → tilaus poistetaan (ADR 0012 k. 5, päätös 1.12.2026)";

/**
 * Raportit kertyvät päivän kansioon: jokainen ajo lisää rivinsä (sarakkeet ajoaika + tila erottavat ajot),
 * joten myöhempi kuivaharjoitus ei koskaan pyyhi --apply-ajon jälkiä. Rivi kirjoitetaan heti pyörän jälkeen.
 */
function reportSink(tila) {
  const ajoaika = new Date().toISOString();
  const dir = join("imports", `${helsinkiDate()}-paylink-hyvitys`);
  mkdirSync(dir, { recursive: true });
  const append = (name, cols, row) => {
    const f = join(dir, name);
    if (!existsSync(f)) writeFileSync(f, csvLine(cols));
    appendFileSync(f, csvLine(cols.map((c) => row[c])));
  };
  const rows = [];
  return {
    dir, ajoaika,
    add(row) {
      const r = { ajoaika, tila, ...row };
      rows.push(r);
      append("raportti.csv", REPORT_COLS, r);
      if (r.status?.startsWith("ohitet")) append("lapikaynti.csv", REVIEW_COLS, { ...r, tilaus: r.paylink_tilaus_id, "tilauksen tila": r.tilauksen_tila_ennen });
    },
    finish(header, extra = []) {
      const count = (pred, key) => rows.filter(pred).reduce((m, r) => ((m[r[key]] = (m[r[key]] ?? 0) + 1), m), {});
      const statuses = count(() => true, "status");
      const reasons = count((r) => r.syy, "syy");
      const added = rows.filter((r) => ["muutettu", "muutettaisiin"].includes(r.status));
      const deleted = rows.filter((r) => ["poistettu", "poistettaisiin"].includes(r.status));
      const cents = (s) => Math.round(Number(String(s).replace(",", ".")) * 100) || 0;
      const errors = rows.filter((r) => r.status === "virhe");
      const reviewed = rows.filter((r) => r.syy);
      const md = [
        `## ${ajoaika}: ${tila}`, "", ...header,
        `- Sääntö: ${RULE}`, "",
        "| status | kpl |", "|---|---|", ...Object.entries(statuses).map(([k, v]) => `| ${k} | ${v} |`), "",
        `- Hyvitysrivejä ${tila === "KUIVAHARJOITUS" ? "lisättäisiin" : "lisätty"}: ${added.length} kpl, yhteensä ${eur(added.length * CREDIT_CENTS)} €`,
        `- Tilauksia ${tila === "KUIVAHARJOITUS" ? "poistettaisiin" : "poistettu"}: ${deleted.length} kpl, arvo yhteensä ${eur(deleted.reduce((s, r) => s + cents(r.summa_ennen_eur), 0))} €`,
        "", "### Läpikäynnin syyt", ...(Object.keys(reasons).length ? Object.entries(reasons).map(([k, v]) => `- ${k}: ${v}`) : ["- ei yhtään"]),
        "", "### Läpikäyntipyörät", ...(reviewed.length ? reviewed.map((r) => `- ${r.pyora}, CR ${r.cr}, tilaus ${r.paylink_tilaus_id || "-"}: ${r.syy}`) : ["- ei yhtään"]),
        "", "### Virheet", ...(errors.length ? errors.map((r) => `- ${r.pyora}, CR ${r.cr}, tilaus ${r.paylink_tilaus_id}: ${r.virhe_syy}`) : ["- ei yhtään"]),
        ...extra, "", "",
      ].join("\n");
      appendFileSync(join(dir, "yhteenveto.md"), md); // ei asiakasnimiä eikä sähköposteja: tiedosto voi päätyä gitiin
      console.log(`${tila}: ${JSON.stringify(statuses)}; läpikäynti ${JSON.stringify(reasons)}`);
      console.log(`Raportit: ${dir}`);
    },
  };
}

// ---------- ajo ----------

async function run({ month, bike, apply }) {
  const nsConfig = loadConfig();
  const ns = createClient(nsConfig, await getAccessToken(nsConfig));
  const pl = paylinkClient(loadPaylinkKey());
  const tila = apply ? "APPLY" : "KUIVAHARJOITUS";

  const crs = await ns.suiteQL(`
    SELECT cr.id, cr.custrecord_cr_bike_registry AS bike_id, BUILTIN.DF(cr.custrecord_cr_bike_registry) AS bike,
           cr.custrecord_cr_start_date AS start_date, cr.custrecord_cr_end_date AS end_date,
           cr.custrecord_cr_automation_logs AS logs
    FROM customrecord_subscrption_change_request cr
    WHERE cr.custrecord_cr_type = 7 AND cr.custrecord_cr_status = 2
      AND cr.custrecord_cr_start_date = TO_DATE('${month}-01', 'YYYY-MM-DD')
      AND cr.altname LIKE '%pidennys - jälkiveloitus'
      AND cr.custrecord_cr_automation_logs LIKE '%Invoice%created%'
    ORDER BY cr.id`);
  const selected = bike ? crs.filter((c) => c.bike === bike) : crs;

  const prs = selected.length === 0 ? [] : await ns.suiteQL(`
    SELECT pr.custrecord_pl_ns_bike_id AS bike_id, pr.custrecord_pl_order_id AS order_id
    FROM customrecord_payment_requests pr
    WHERE pr.custrecord_pl_product_name = '${ITEM_TITLE}'
      AND pr.custrecord_pl_ns_bike_id IN (${[...new Set(selected.map((c) => c.bike_id))].join(",")})`);

  const sink = reportSink(tila);
  const seen = new Set();
  for (const cr of selected) {
    const lasku = /Invoice (\S+) created/.exec(cr.logs ?? "")?.[1] ?? "";
    const base = { pyora: cr.bike, cr: cr.id, cr_kausi: `${cr.start_date ?? ""}–${cr.end_date ?? ""}`, lasku, toimenpide: "ei muutosta" };
    const skip = apply ? "ohitettu" : "ohitettaisiin";
    if (seen.has(cr.bike_id)) {
      const syy = "toinen saman kuukauden CR samalle pyörälle";
      sink.add({ ...base, syy, peruste: peruste({ action: "review", reason: syy }, {}), status: skip });
      continue;
    }
    seen.add(cr.bike_id);

    const ids = [...new Set(prs.filter((p) => p.bike_id === cr.bike_id && p.order_id).map((p) => p.order_id))];
    const orders = [];
    let readError = null;
    for (const id of ids) {
      const r = await pl.get(id);
      if (r.ok) orders.push(r.body);
      else if (r.status !== 404) readError = { id, r }; // 404 = tilaus poistettu Paylinkistä
    }
    if (readError) {
      sink.add({ ...base, paylink_tilaus_id: ids.join(" "), status: "virhe", api_vastaus: `GET ${short(readError.r)}`,
        peruste: "Tilausta ei voitu lukea Paylinkistä, joten mitään ei muutettu.", virhe_syy: `GET ${readError.id} ${readError.r.text}` });
      continue;
    }

    const d = decide(orders, month);
    const shown = d.order ?? orders.find((x) => x.status === "pending") ?? orders[0];
    const totalCents = shown ? orderTotalCents(shown) : 0;
    const before = {
      ...base,
      paylink_tilaus_id: d.order ? d.order.id : orders.map((x) => x.id).join(" ") || ids.join(" "),
      paylink_numero: d.order ? d.order.display_id : orders.map((x) => x.display_id).join(" "),
      tilauksen_tila_ennen: orders.map((x) => x.status).join(" ") || (ids.length ? "poistettu" : ""),
      rivit_ennen: shown ? itemsText(shown.items) : "",
      summa_ennen_eur: shown ? eur(totalCents) : "",
      peruste: peruste(d, { month, lasku, totalCents }),
    };
    if (d.action === "review") { sink.add({ ...before, syy: d.reason, status: skip }); continue; }
    sink.add({ ...before, ...(await act(pl, d.action, d.order, month, apply)) });
  }

  sink.finish([`- Kuukausi: ${month}`, `- Parametrit: --month ${month}${bike ? ` --bike ${bike}` : ""}${apply ? " --apply" : ""}`,
    `- Valittuja CR:iä: ${selected.length}`,
    ...(apply ? [] : ["- Hyvitysrivin netto/ALV on kuivaharjoituksessa paikallinen arvio; Paylink laskee oikean jaon."])]);
}

async function runTest(email) {
  const pl = paylinkClient(loadPaylinkKey());
  const month = helsinkiDate().slice(0, 7);
  const sink = reportSink("TESTI");
  const steps = [];
  const step = (ok, text) => { const s = `${ok ? "OK" : "VIRHE"}: ${text}`; steps.push(`- ${s}`); console.log(s); };
  const due = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
  // Sama payload-muoto kuin 1479:ssä (createOrder + pricing.orderLines). Huoltohyvitysrivin otsikko tuotannossa on "Hyvitys".
  const created = await pl.create({
    email, customer_locale: "fi_FI", due_date: due, notes: "TESTI paylink-hyvitys.mjs, poistetaan heti",
    address: { firstname: "Testi", lastname: "Hyvitys", address: "-", city: "-", postcode: "-", country: "FI" },
    items: [
      { title: ITEM_TITLE, unit_total_price_cents: 30000, quantity: 1, tax_rate_id: TAX_RATE_ID },
      { title: "Hyvitys", unit_total_price_cents: -5000, quantity: 1, tax_rate_id: TAX_RATE_ID },
    ],
  });
  if (!created.ok) {
    step(false, `luonti: ${created.text}`);
    return sink.finish([`- Testitilaus, kuukausi ${month}`, "", "### Vaiheet", ...steps]);
  }
  const order = created.body;
  step(true, `luotu tilaus ${order.id} (${order.display_id}), summa ${eur(orderTotalCents(order))} €, ei lähetetty asiakkaalle`);
  const base = { pyora: "TESTI", cr: "", lasku: "TESTI", paylink_tilaus_id: order.id, paylink_numero: order.display_id };
  try {
    const d = decide([order], month);
    step(d.action === "add", `päätös: ${d.action}${d.reason ? ` (${d.reason})` : ""}`);
    const before = { ...base, tilauksen_tila_ennen: order.status, rivit_ennen: itemsText(order.items), summa_ennen_eur: eur(orderTotalCents(order)),
      peruste: peruste(d, { month, lasku: "TESTI", totalCents: orderTotalCents(order) }) };
    const res = await act(pl, "add", order, month, true);
    sink.add({ ...before, ...res });
    step(res.status === "muutettu", `hyvitysrivi: ${res.status}; tarkistus ${res.tarkistus ?? "-"}; ${res.virhe_syy || ""}`);
    step(res.summa_jalkeen_eur === "170,00", `summa jälkeen ${res.summa_jalkeen_eur} € (odotettu 170,00), rivit: ${res.rivit_jalkeen}`);
    step(res.hyvitysrivi_netto_eur != null, `hyvitysrivin netto ${res.hyvitysrivi_netto_eur} €, ALV ${res.hyvitysrivi_alv_eur} € (odotettu noin -63,75 / -16,25)`);
    const re = await pl.get(order.id);
    if (re.ok) { const again = decide([re.body], month); step(again.action === "review", `uusinta-ajo: ${again.reason ?? again.action}`); }
  } finally {
    const cur = await pl.get(order.id);
    const res = await act(pl, "delete", cur.ok ? cur.body : order, month, true);
    sink.add({ ...base, tilauksen_tila_ennen: cur.body?.status ?? "", rivit_ennen: cur.ok ? itemsText(cur.body.items) : "",
      summa_ennen_eur: cur.ok ? eur(orderTotalCents(cur.body)) : "", peruste: "Testitilauksen siivous.", ...res });
    step(res.status === "poistettu", `poisto: ${res.status}; ${res.api_vastaus}; tarkistus ${res.tarkistus}`);
    sink.finish([`- Testitilaus ${order.id}, kuukausi ${month}`, "", "### Vaiheet", ...steps]);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
  const month = opt("--month") ?? helsinkiDate().slice(0, 7);
  const bike = opt("--bike");
  try {
    if (!/^\d{4}-\d{2}$/.test(month)) throw new Error("--month muodossa YYYY-MM");
    if (bike && !/^B\d+$/.test(bike)) throw new Error("--bike muodossa Bxxxxxx");
    if (args.includes("--test")) {
      const email = opt("--email");
      if (!email || !email.includes("@")) throw new Error("--test vaatii --email <osoite>");
      await runTest(email);
    } else {
      await run({ month, bike, apply: args.includes("--apply") });
    }
  } catch (e) {
    console.error(e.message ?? e);
    process.exit(1);
  }
}

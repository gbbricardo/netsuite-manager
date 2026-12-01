// node --test tools/paylink-hyvitys.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { decide, editedItems, verifyEdited, creditTitle, toCsv, peruste, itemsText } from "./paylink-hyvitys.mjs";

const M = "2026-12";
const line = (title, cents) => ({ title, unit_total_price_cents: cents, quantity: 1, tax_rate_id: "fi_standard", product_id: null });
const order = (items, status = "pending") => ({ id: 1, status, items });
const R = "Työsuhdepyörän loppulunastus";

test("otsikko", () => assert.equal(creditTitle(M), "Hyvitys 12/2026"));

test("summa >= 80,65 € -> lisää, < 80,65 € -> poista; huoltohyvitys mukana summassa", () => {
  assert.equal(decide([order([line(R, 30000), line("Hyvitys", -5000)])], M).action, "add");
  assert.equal(decide([order([line(R, 8065)])], M).action, "add");
  assert.equal(decide([order([line(R, 8064)])], M).action, "delete");
  assert.equal(decide([order([line(R, 8001)])], M).action, "delete");
  assert.equal(decide([order([line(R, 8000)])], M).action, "delete");
  assert.equal(decide([order([line(R, 13000), line("Hyvitys", -5000)])], M).action, "delete");
});

test("erikoistapaukset läpikäyntiin", () => {
  const r = (orders) => decide(orders, M).reason;
  assert.match(r([order([line(R, 30000)], "completed")]), /maksettu/);
  assert.match(r([]), /ei löydy/);
  assert.match(r([order([line(R, 30000)]), order([line(R, 30000)])]), /useampi/);
  assert.match(r([order([line("Muu tuote", 30000)])]), /ei ole loppulunastus/);
  assert.match(r([order([line(R, 30000), line("Hyvitys 12/2026", -8000)])]), /jo rivi/);
  assert.match(r([order([line(R, 30000), line("Hyvitys 11/2026", -8000)])]), /aiemman kuukauden/);
  // paid + open -> maksettu wins
  assert.match(r([order([line(R, 30000)], "completed"), order([line(R, 30000)])]), /maksettu/);
});

test("uusi rivi viimeisenä, vanhat rivit ennallaan", () => {
  const items = [line(R, 30000), line("Hyvitys", -5000)];
  const out = editedItems(items, M);
  assert.equal(out.length, 3);
  assert.deepEqual(out.slice(0, 2), items.map(({ product_id, ...rest }) => rest));
  assert.deepEqual(out[2], { title: "Hyvitys 12/2026", unit_total_price_cents: -8000, quantity: 1, tax_rate_id: "fi_standard" });
});

test("tarkistus havaitsee yhdistetyt tai väärät rivit", () => {
  const before = order([line(R, 30000)]);
  const credit = { ...line("Hyvitys 12/2026", -8000), tax_rate_pct: 25.5, unit_base_price_cents: -6375, unit_tax_cents: -1625 };
  const good = order([...before.items, credit]);
  assert.equal(verifyEdited(before, good, M), null);
  assert.match(verifyEdited(before, order([...before.items, { ...credit, unit_base_price_cents: -8000, unit_tax_cents: 0 }]), M), /netto/);
  assert.match(verifyEdited(before, order([...before.items, { ...credit, tax_rate_pct: 0 }]), M), /ALV/);
  assert.match(verifyEdited(before, order([...before.items, ...good.items]), M), /rivejä/);
  assert.match(verifyEdited(before, order([good.items[1], good.items[0]]), M), /items\[0\]/);
});

test("peruste ja rivit tekstinä", () => {
  const ctx = { month: M, lasku: "INVGBF1", totalCents: 15572 };
  assert.equal(peruste({ action: "add" }, ctx),
    "Jälkiveloituskuukausi 12/2026 laskutettu (lasku INVGBF1), kattaa 80,00 € brutto (ADR 0012 k. 5); summa 155,72 € ≥ 80,65 € → hyvitysrivi Hyvitys 12/2026 -80,00 €");
  assert.match(peruste({ action: "delete" }, { ...ctx, totalCents: 8001 }), /summa 80,01 € < 80,65 € → tilaus poistettu, ettei asiakas maksa sitä$/);
  assert.match(peruste({ action: "review", reason: "tilaus on jo maksettu" }, {}), /^Ohitettu: tilaus on jo maksettu\./);
  assert.equal(itemsText([line(R, 30000), line("Hyvitys", -5000)]), "Työsuhdepyörän loppulunastus 300,00 € | Hyvitys -50,00 €");
});

test("csv: ; erotin, CRLF, lainausmerkit", () => {
  assert.equal(toCsv(["a", "b"], [{ a: "x;y", b: 1 }]), 'a;b\r\n"x;y";1\r\n');
});

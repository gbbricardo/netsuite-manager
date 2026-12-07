# Laskutusmoottori laskuttaa catch-up-kuukauden hallintamaksun kahdesti Leasingmaksu-ryhmittelyssä

**Päivä:** 3.12.2026
**Omistaja:** Staria (laskutusmoottori 701, `Staria/Subscription Add-ons/modules/invoice.functions.js`). Korjaus kuuluu Starialle, ei GBB:n sisarrepoihin.
**Tapaus:** pyörä B046864 (Bravida Finland Oy), SO SOGBF0048717, lasku INVGBF1053605 (9 184,29 €, Open, trandate 1.12.2026)
**Vakavuus:** keskitaso. Asiakas laskutetaan liikaa, ja laskun liite (MR_InvoiceAttachment, skripti 1208) näyttää eri summan kuin lasku.
**Löytyi:** MR_InvoiceAttachment-ajon esitarkistuksessa 3.12.2026 (tammikuun 2027 ajo)
**Tehtävä:** T125

## Tiivistelmä

B046864:n sopimusrivit alkoivat 1.12.2026, ja laskutushistoria oli tyhjä, joten 1.12. ajo laskutti joulukuun takautuvasti
(catch-up) ja tammikuun normaalisti. Bravidalla on Leasingmaksu-ryhmittely: vuokra ja hallintamaksu yhdistetään yhdeksi
*Leasingmaksu - Lease payment* -riviksi. Joulukuun catch-up-vuokrarivi sai ryhmitellyn hinnan 95,62 € (vuokra + hallintamaksu),
ja hallintamaksu laskutettiin **lisäksi** omana rivinään 15,94 €. Joulukuun hallintamaksu tuli siis laskulle kahdesti.

## Todennettu NetSuitessa (3.12.2026)

| Fakta | Lähde |
|---|---|
| Rivi 116768 *Vuokra - Rent subs* 79,68 €/kk ja rivi 116769 *Admin fee subs* 15,9363 €/kk, molemmat 1.12.2026–31.12.2029, rivitila 1, historia `["2027-01-01"]` | `customrecord_sta_ca_agreement_row` |
| SOGBF0048717, B046864: Leasingmaksu 95,6163 (12/2026), **Admin fee 15,9363 (12/2026)**, Leasingmaksu 95,6163 (1/2027) | `transactionline` (`custcol_sta_ca_product_id`, `custcol_sta_so_revrec_start`) |
| Joulukuu yhteensä 111,55 € netto, oikea 95,62 €. Ylilaskutus **15,94 € netto (20,00 € sis. ALV 25,5 %)** | sama |
| SO laskutettu kokonaan laskulle INVGBF1053605 (9 184,29 € = SO:n summa), tila Open | `previoustransactionlinelink`, `transaction` |
| Tammikuu on oikein: yksi Leasingmaksu-rivi 95,62 €, ei erillistä hallintamaksua | `transactionline` |
| Muut 1.12. ajon catch-up-rivit (45 riviä, joiden rivi alkoi 1.12.) vastaavat rivihintaa | SuiteQL 3.12., vertailu SO-rivi vs. `row_price_month` |

## Pääteltyä koodista (ei todennettu NetSuitessa)

`invoice.functions.js` (paikallinen kopio `C:\Users\Riku\Documents\GitHub\SuiteScripts\`):

- `:209` `let catchupRow = {...row}` on matala kopio: catch-up-rivi jakaa saman `cost`-olion kuin alkuperäinen rivi.
- `:236` `map.set(key, {...row})` on myös matala kopio, joten ryhmittelyavaimen ensimmäinen rivi (vuokra) jakaa saman `cost`-olion.
- `:232` `map.get(key).cost.monthlyGross += Number(row.cost.monthlyGross)` lisää hallintamaksun vuokrarivin `cost`-olioon,
  jonka myös vuokran catch-up-rivi jakaa. Catch-up-vuokrarivi saa siksi summan 95,62 €.
- Hallintamaksun oma catch-up-rivi (`preventGrouping = true`) lisätään `:266` erikseen. Tulos: vuokra + hallintamaksu
  catch-up-vuokrarivillä ja hallintamaksu toisen kerran omalla rivillään.

Oikea tulos olisi joko catch-up-vuokra 79,68 € + hallintamaksu 15,94 € erikseen tai yksi ryhmitelty rivi 95,62 €.
Korjaus kuuluu Starialle: esimerkiksi `cost`-olion syväkopio catch-up-rivillä ja ryhmittelyssä.

## Laajuus

- **1.12.2026 ajo:** vain B046864 (ainoa ryhmittelyasiakkaan catch-up-pyörä, jolla on erillinen hallintamaksurivi).
- **Aiemmin sama kuvio:** B036969 (Grundfos), SOGBF0014704, 2/2026: catch-up-Leasingmaksu 95,62 € ja erillinen
  hallintamaksu 15,94 € samalle kuukaudelle. Lasku INVGBF1015071 (711,05 €, Paid In Full) on 110 € pienempi kuin SO
  (821,05 €), joten joku on ehkä korjannut laskun käsin. **Ei todennettu.**
- Muilla ryhmittelyasiakkaiden catch-up-riveillä vuonna 2026 (B037105, B037134, B037203, B046506, B046651) ei ollut
  erillistä hallintamaksun catch-up-riviä samalle kuukaudelle. Syytä ei selvitetty.

## Vaikutus laskun liitteeseen

MR_InvoiceAttachment (1208) lukee sopimusrivien hinnat, joten liitteessä B046864:n joulukuu on 79,68 + 15,94 = 95,62 €.
Lasku on 111,55 €. Ero, 15,94 € netto, ei johdu liitteestä.

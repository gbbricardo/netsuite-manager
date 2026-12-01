# 17 F-nimistä tyypin 9 CR:ää: Warning-rivit oikeiksi siirtopareiksi (CSV-import, kuukausiajo 1.12.2026)

Valmisteltu 1.12.2026 (projekti [`docs/kuukausiajo-2026-12-projekti.md`](../../docs/kuukausiajo-2026-12-projekti.md), P0.11a). **01 ja 02 ajettu 1.12.2026 käyttäjän korjaamina** (kaikki 34 riviä raportointipäivälle 1.12.2026). **03 ei vielä ajettu.**

## Korjaus 1.12.2026: tiedosto 03 (12 pyörää siirtyy vasta tammikuussa)

Pistotarkastus CR:ää ja sopimusriviä vasten (todennettu NetSuitesta 1.12.2026). Sääntö: siirto raportoidaan siinä kuussa, jonka laskutus siirtyy uudelle työnantajalle.

| Ryhmä | Pyörät | CR-näyttö | Siirtokuukausi | RI 1.12. |
|---|---|---|---|---|
| Hoitokoti → Validia, Savon → Bravida | B008792, B020532, B000693, B030339, B031769 | Tyyppi 9:n lisäksi tyyppi 11 *Hyvitys* joulukuu vanhalle (esim. CR 8131 → CRMGBF0004404) ja tyyppi 7 *Jälkiveloitus* joulukuu uudelle (CR 8132 → INVGBF1050896) | **joulukuu** | oikein, ei muutosta |
| Ecom → Apix, Saarni Experience → Saarni Nepton, Atlas Copco Tools → Kompressorit | 12 muuta | Vain tyyppi 9: `start_date` 1.1.2027, `end_date_of_old_sub` 31.12.2026. Sopimusrivit (pistokoe B004086, B036671): joulukuu laskutettu vanhalle (historiassa 2026-12-01), uusi rivi alkaa 1.1.2027 | **tammikuu** | väärin: siirtopari joulukuussa, vanhan työnantajan joulukuun rivi puuttuu |

**`03-tammikuun-siirrot-pvm-korjaus.csv`**: **UPDATE**, avain **Internal ID**, 24 riviä (12 Active/New uudelle + 12 Ended vanhalle), `SUM(internal_id)` = **4 578 840**.
Mappaa vain `internal_id` → *Internal ID* ja `custrecord_gbb_ri_reporting_date` → 01.01.2027. **Älä mappaa** `pyora`, `rivi`. Nimet (`_2027-01`), huomiot ja muut kentät säilyvät.

**Joulukuun rivi vanhalle työnantajalle tulee `ri_creation`ista (1452), ei importista** (päätelty koodista `mr_monthly_reporting_ri_creation.js`, ei ajettu):
rekisterin työnantaja on kaikilla 12:lla yhä vanha ja status Active (todennettu); 1.12.:lle ei 03:n jälkeen jää riviä, joka estäisi (`loadExistingRiInfo` katsoo vain kohdepäivän rivejä);
aikaisin Ended-rivi on 1.1.2027 > 1.12., joten `isBeforeExistingEndedRow` ohjaa normaaliin Active-polkuun. **03 on siis ajettava ennen 1452:ta.** 1452 ja 1453 eivät olleet ajaneet 1.12. tarkistushetkellä.

```sql
-- ennen 03: odotus 24 päivällä 2026-12-01  /  jälkeen 03: odotus 24 päivällä 2027-01-01
SELECT TO_CHAR(custrecord_gbb_ri_reporting_date,'YYYY-MM-DD') d, COUNT(*) FROM customrecord_gbb_monthly_reporting_item WHERE id IN (190115,190116,190117,190118,190119,190120,190121,190122,190123,190124,190125,190126,191444,191445,191446,191447,191448,191449,191450,191451,191452,191453,191454,191455) GROUP BY TO_CHAR(custrecord_gbb_ri_reporting_date,'YYYY-MM-DD')
-- 1452:n jälkeen: odotus 12 Active-riviä (1) 1.12. vanhoille työnantajille (4739 Ecom, 4907 Saarni Experience, 3665 Atlas Copco Tools)
SELECT COUNT(*) FROM customrecord_gbb_monthly_reporting_item WHERE custrecord_gbb_ri_reporting_date = TO_DATE('2026-12-01','YYYY-MM-DD') AND custrecord_gbb_ri_reporting_status = 1
  AND custrecord_gbb_ri_bike IN (4086,3331,486,36671,8006,25769,29487,30119,34060,33680,33379,34804)
```

## Tausta

17 tyypin 9 CR:ää (8090–8101, 8118, 8121, 8130, 8133, 8136; nimet `F20261120-<pyörä>` / `F20261123-<pyörä>`) siirtää pyörän uudelle konserniyhtiölle **1.1.2027**.
Niille ei ole tyypin 13 alustus-CR:ää, joten `ue_reporting_item_transfers.js` (`handleGroupTransferNew`, rivit 607–611) ei löytänyt alustus-CR:ää ja loi
**Warning-rivin** raportointipäivälle 1.12.2026 (vanha työnantaja, ei huomiotekstiä). Warning pidättää työnantajan koko CSV:n (D8).
Normaali paketti (todennettu CR 8139, 8140/8178, 8151, 8156) tuottaa **kaksi riviä** raportointipäivälle = siirron voimaantulo:

| Rivi | Työnantaja | Status | `can_be_updated` | Huomio |
|---|---|---|---|---|
| Tyyppi 13 Done | **vanha** | 4 Ended | F | *Sopimuksen laskutus siirtynyt toiselle konserniyhtiölle <pvm>.* |
| Tyyppi 9 Done | **uusi** (`next_billto`) | 2 Active/New | T | *Sopimuksen laskutus siirtynyt toiselta konserniyhtiöltä <pvm>.* + loki `employer from CR next_billto` |

Käyttäjän päätös 1.12.2026: rivejä ei laiteta Deleted-tilaan, siirrot on tehty; Warning-rivit korjataan oikeaan tilaan ja työnantajalle.

## Tiedostot

UTF-8 ilman BOM:ia, erotin `;`, CRLF, päivät `DD.MM.YYYY`.

| Tiedosto | Tyyppi | Rivejä | `SUM(internal_id)` | Mitä tekee |
|---|---|---|---|---|
| `01-warning-to-active-new.csv` | **UPDATE**, avain **Internal ID** | 17 | **3 233 135** | Warning (5) → Active/New (2), työnantaja → uusi, raportointipäivä → **01.01.2027**, huomio, loki, nimi |
| `02-ended-old-employer-create.csv` | **ADD** (uudet rivit) | 17 | – | Vanhan työnantajan Ended-rivi (4) 01.01.2027, kuten tyypin 13 normaalisti luo |

`customrecord_gbb_monthly_reporting_item`, Import type: Custom Record.

**Tiedosto 01.** Mappaa `internal_id` → *Internal ID*, `name` → *Name*, `custrecord_gbb_ri_reporting_status` (2), `custrecord_gbb_ri_employer` (**Internal ID** -viittaus),
`custrecord_gbb_ri_reporting_date`, `custrecord_gbb_ri_gbb_notification`, `custrecord_gbb_ri_automation_logs`. **Älä mappaa** `ri_nimi_nyt`, `pyora`, `vanha_tyonantaja`.
Vuokra, lease-päivät, loppukäyttäjä, kustannuspaikka ja `can_be_updated` (T) säilyvät riviltä.

**Tiedosto 02.** Kaikki sarakkeet mappataan. Pyörä, työnantaja, loppukäyttäjä ja `change_request` ovat sisäisiä id:itä (**Internal ID** -viittaus). `change_request` on
tyypin 9 CR (jäljitettävyys; Ended ja Active/New eroavat statuksella, joten UE:n kaksoisvartija `riExistsForCr` ei törmää). `lease_fee_vat0` on pisteellä; **tarkista esikatselusta**,
että importti lukee 79.6812749 oikein (jos tilin desimaalierotin on pilkku, korvaa piste pilkulla). Aja ensin 1 rivi koeluontina.

## Peruste (todennettu 1.12.2026)

- 17 Warning-riviä: RI 190115–190126, 190218, 190219, 190416, 190417, 190419; kaikki raportointipäivä 1.12.2026, nimi `WARNING_CR-<cr>_2026-12`, vanha työnantaja.
- Uusien työnantajien id:t `custrecord_cr_next_billto_customer`:ista: Apix 4741, Saarni Nepton 4726, Atlas Copco Kompressorit 3664, Validia 1208, Bravida 359.
- Joulukuu: `ri_creation` luo vanhoille työnantajille normaalit joulukuun Active-rivit rekisterin mukaan (Warning ei estä, vain Active/Active-New ja Paused estävät), ja tammikuun rivit eivät kuulu 1.12. CSV:hen.

## Avoimet (merkitty: päätelty koodista, ei ajettu)

- **Siirtopäivä 1.1.2027 vahvistettu (käyttäjä 1.12.2026)** kaikille 17:lle. CR:ien 8118, 8121, 8130, 8133 ja 8136 `official_end` 30.11.2026 on siis virheellinen tieto, jolla ei ole vaikutusta (UE ei lue sitä tyypin 9 CR:ltä).
- Uuden työnantajan vuokraa ei tarkistettu erikseen: käytetään Warning-rivin vuokraa (sama kuukausihinta).
- `ri_update` ei päätelmän mukaan ylikirjoita tulevaisuuden päivälle luodun Active/New-rivin työnantajaa (kuten normaalit UE-rivit).
- Tiedosto 02 on tammikuun asia: ei estä joulukuun CSV:tä, mutta puuttuessaan tammikuun siirtopari on vajaa.

## Ajojärjestys

1. Esitarkistus (alla). 2. Tiedosto 01 (UPDATE). 3. Jälkitarkistus. 4. Tiedosto 02 (ADD), mieluiten samana päivänä. 5. Vasta sitten `ri_update` (1453) ja CSV (1451).

## Esitarkistus (odotus 17 riviä, status 5)

```sql
SELECT COUNT(*) FROM customrecord_gbb_monthly_reporting_item WHERE id IN (190115,190116,190117,190118,190119,190120,190121,190122,190123,190124,190125,190126,190218,190219,190416,190417,190419) AND custrecord_gbb_ri_reporting_status = 5
```

## Jälkitarkistus

```sql
-- tiedosto 01: odotus 17 (status 2, päivä 1.1.2027, uusi työnantaja)
SELECT COUNT(*) FROM customrecord_gbb_monthly_reporting_item WHERE id IN (190115,190116,190117,190118,190119,190120,190121,190122,190123,190124,190125,190126,190218,190219,190416,190417,190419)
  AND custrecord_gbb_ri_reporting_status = 2 AND custrecord_gbb_ri_reporting_date = TO_DATE('2027-01-01','YYYY-MM-DD')
-- Warning-rivejä 1.12.: odotus 0 (poikkeuksena testi Yritys Oy / B017530)
SELECT COUNT(*) FROM customrecord_gbb_monthly_reporting_item WHERE custrecord_gbb_ri_reporting_date = TO_DATE('2026-12-01','YYYY-MM-DD') AND custrecord_gbb_ri_reporting_status = 5
-- tiedosto 02: odotus 17 Ended-riviä 1.1.2027 näille CR:ille
SELECT COUNT(*) FROM customrecord_gbb_monthly_reporting_item WHERE custrecord_gbb_ri_reporting_date = TO_DATE('2027-01-01','YYYY-MM-DD') AND custrecord_gbb_ri_reporting_status = 4
  AND custrecord_gbb_ri_change_request IN (8090,8091,8092,8093,8094,8095,8096,8097,8098,8099,8100,8101,8118,8121,8130,8133,8136)
```

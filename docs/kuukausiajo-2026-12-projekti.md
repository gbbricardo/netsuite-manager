# Projekti: kuukausiajo 1.12.2026 (pidennysajo ennen RI-rivejä)

**Alkaa** 30.11.2026, **päättyy** 1.12.2026 (CSV valmis ja raportti lähetyskelpoinen). **Projektipäällikkö:** pääsessio (valvoo, kyselee, kirjaa). **Ajaja NetSuitessa:** käyttäjä.
Tämä on projektin elävä tilannetiedosto: rastita `[x]` päivän ja tuloksen kanssa. Kun projekti on valmis, siirrä tiedosto `archive/`-kansioon ja kirjaa opit `queries/kuukausiajo-tarkistuslista.md`:hen. Edellinen vastaava: [`kuukausiajo-2026-10-suunnitelma.md`](kuukausiajo-2026-10-suunnitelma.md).

## TILANNE JA JATKO (päivitetty 1.12.2026, luettavaksi ensin uudessa sessiossa)

> [!IMPORTANT]
> **Mitään kuukausiajon skriptiä (1437, 1199 käsin, 1452, 1453, 1451) ei ollut ajettu, kun tämä kirjattiin** (`scriptnote` ei näyttänyt summary-rivejä 30.11. illan jälkeen). Tarkista tila SuiteQL:llä ennen jatkamista: kyselyt alla. Käyttäjä ajaa skriptit ja importit NetSuiten käyttöliittymästä, PM (pääsessio) kyselee, tarkistaa portit ja kirjaa tähän tiedostoon. Pääsessio ei kirjoita koodia (CLAUDE.md, työnjako). NetSuite-kirjoitukset vain käyttäjän luvalla.

### Tehty 30.11.–1.12.2026

| Mitä | Tulos |
|---|---|
| Projektitiedosto + TASKS-rivi `P-1.12` | luotu |
| **D1: UE:t kirjoittavat RI-rivin 1.1.2027:lle, kun CR käsitellään 1.12.** (C3/C4 `nextPeriodStart()`) | Havaittu koodista. **Päätös: B, käsikorjaus, ei koodimuutosta** (vaihe 3 alla) |
| Error-CR:t 8270, 8275, 8283 (OOMI-tauot, Peab Industri) | Syy: `cr_pause_plan.js:151` vaati CR:n loppupäivän = viimeisen rivin loppupäivä. Käyttäjä korjasi `cr_end_date`, 8270:n sulkemispäivä 30.11.2026 ja 8275:n `official_end` 31.12.2026. Ajettu: **kaikki Done 30.11. klo ~23:39**, vuokrarivien tauot = Payment requestien jaksot (B044201 1.12.2026–31.5.2027, B044262 ja B044210 1.1.–31.5.2027), Paused-RI-rivit syntyneet (joulukuu B044201:lle) |
| 17 Warning-riviä 1.12. (RI 190115–190126, 190218, 190219, 190416, 190417, 190419) | Syy: 17 tyypin 9 CR:ää (`F2026112x-…`, 8090–8136) luotu ilman tyypin 13 alustus-CR:ää, siirtopäivä 1.1.2027 (vahvistettu). UE loi Warningin. **Korjaus valmisteltu: [`imports/2026-12-01-konsernisiirto-f-cr/`](../imports/2026-12-01-konsernisiirto-f-cr/README.md)** (01 UPDATE, 02 ADD). **Ei ajettu.** Deleted-tilaa ei käytetä |
| Normaali tyypin 13 -paketti todennettu | 13 → Ended vanha työnantaja; 9 → Active/New uusi työnantaja, molemmat siirron voimaantulopäivälle |

### Tekemättä: jatka tästä (järjestyksessä)

**A. Ennen ajoja (vaihe 0 jäljellä):**
1. **Ajaa import 01 ja 02** (README: esitarkistus → 01 → jälkitarkistus → koe 1 rivi desimaalierottimesta → 02). Jälkitarkistus: 0 Warning-riviä 1.12.:lle (poikkeus Testi Yritys Oy), 17 riviä tilassa 2 päivälle 1.1.2027. **Ennen `ri_update`a.**
2. **P0.5:** Pending-CR:t **8300–8302** (B017791, CR8150-paketti: tyyppi 7 jälkiveloitus 1.–31.12., tyyppi 11 hyvitys, tyyppi 9 siirto konserni 1.1.2027; paketti syntyi tyypin 13 CR:stä 8150, joka meni Doneksi 30.11. klo ~22:01 lokiaikaa). Selvitä tarkoitus ja ettei tyypin 7 CR tuplaa pidennysajon CR:ää (ehto 5 ohittaa pyörän, jos CR on auki). 1199 käsittelee ne todennäköisesti ennen RI-ajoa.
3. **P0.3 / T114** (B036718, IC-ketju ja FAM-erä), **P0.13** (T73 SR2), **P0.14** (taloustiimin tavoitettavuus 1.12.).
4. **P0.8** koodiversiot File Cabinetissa (394006, 394008, 470259 + 1437:n kaksi tiedostoa), **P0.9** testiparametrit tyhjinä (1437 prod, 1452, 1453) UI:ssa, **P0.10** status-sync 1480 ajanut viime yöt, **P0.12** baseline-kyselyt (checklist 1, 2, 3, 6, 7).
5. **P0.2 / T108** päätä pidennysajon jatko (eräpäivä oli 30.11.): tähän ajoon käsiajo 1.12. yöajon jälkeen; ajastuksesta (päivä 10 vai 1. status-syncin jälkeen) ei päätetty.

**B. Ajot 1.12. (vaiheet 1–7 yllä, portit G1–G7):** G1 status-sync 1480 ajanut (`scriptnote` `scripttype = 1480`) → dry run testideploymentissa → tuotantoajo 1437 → käynnistä 1199 (`customdeploy1`) käsin, toista kunnes ei CR:ää tilassa 1/3 → porttineljännes 0 → **vaihe 3 (D1 B):** poista/korjaa 1.1.2027-päivälle UE:n luomat pidennysrivit (Deleted) ja lisää C3/C4-huomiot joulukuun riveille CSV-importilla `ri_updaten` jälkeen, ennen 1451:tä → 1452 → 1453 → warning-tarkistus (checklist 1–7) → 1451.
   - UE-sääntö: rivi menee Done-hetken *seuraavalle* kuun 1. päivälle (C4 `ue_reporting_item_maintenance_prolongation.js:111`, C3 `…late_redemption_prolongation.js:191`); poikkeus tauko-UE (`intermediary_months`), jonka raja on klo 02:00 1.12.

**C. Taloustiimille (ei estä ajoa):**
- Hyvityslasku **CRMGBF0004439 (B044262, −117,40 €) kokonaan pois** ja **CRMGBF0004438 (B044201)**: hallintamaksurivi (item 31, 12,90 € netto) pois, vuokrahyvitys (item 30, 80,65 €) oikein. Molemmat Open (status A), joten korjattavissa ennen kohdistusta. B044262:n tauko alkaa 1.1.2027 (vain yksi Payment request, 1.1.–31.5.2027), joten joulukuu ei ole taukokuukausi.
- Tammikuun laskutus: 8275 ja 8283 on jo Done, joten rivit sulkeutuvat 31.12. ennen joulukuun laskutusajoa.

**D. Tammikuun asioita (kirjaa TASKS.md:hen, kun joulukuu on valmis):**
- 17 F-nimisen tyypin 9 CR:n siirtopari: tiedosto 02 luo Ended-rivit; seuraa 1.1.2027 ajossa, että rekisterin työnantaja vaihtuu ja `ri_creation`/`ri_update` käsittelevät parit oikein.
- Prosessiaukko: kuka luo F-nimiset tyypin 9 CR:t ilman alustus-CR:ää? Sama tapa toistuu, jos lähde ei muutu. Päätä: tehdäänkö UE:lle tuki, vai estetäänkö lähde (cr-scripts / monthly-reporting, erillinen istunto, `sibling-change`).
- cr-scripts: OOMI-tauko-CR:n tarkistus (`cr_pause_plan.js:151`) tiukka kuun keskellä päättyville pyörille; tarkista aiemmat vastaavat Done-CR:t (SuiteQL epäonnistui).
- D1:n A-vaihtoehto (UE:iden päivämääräsääntö `ri_creation`in mukaiseksi) on edelleen auki, jos kuvio toistuu 1.1.2027.

### Tarkistuskyselyt uuden session aluksi

```sql
-- mitä on ajettu (log-aika ~9 h jäljessä Helsinkiä)
SELECT scripttype, TO_CHAR(date,'DD.MM.YYYY HH24:MI') d, title, SUBSTR(detail,1,200) detail FROM scriptnote
WHERE scripttype IN (1480,1437,1199,1452,1453,1451) AND date >= TO_DATE('2026-11-30','YYYY-MM-DD') + 0.6 AND (title LIKE '%summar%' OR title LIKE '%getInputData started%') ORDER BY date
-- 1.12.-rivit tiloittain (30.11. ennen ajoja: Active 164, Active/New 33, Paused 30, Ended 219, Warning 17, Deleted 6)
SELECT custrecord_gbb_ri_reporting_status st, COUNT(*) n FROM customrecord_gbb_monthly_reporting_item WHERE custrecord_gbb_ri_reporting_date = TO_DATE('2026-12-01','YYYY-MM-DD') GROUP BY custrecord_gbb_ri_reporting_status ORDER BY 1
-- jono: odotus vain 4652, 7399 (Error, vanhat) ja 8300–8302 (Pending) ennen 1199-käynnistystä
SELECT id, altname, custrecord_cr_type, custrecord_cr_status FROM customrecord_subscrption_change_request WHERE custrecord_cr_status IN (1,3,5,6)
```

### Muistettavaa

- Odotettu pidennysjoukko 30.11. (ennen status-synciä): **354** pyörää (marraskuussa päättyviä aktiivisia ilman tapaa). Dry run ennakoi joulukuun joukon vasta 1.12.
- Tässä istunnossa ei ole commitoitu mitään; muutetut/uudet tiedostot: tämä tiedosto, `TASKS.md` (rivi `P-1.12`), `imports/2026-12-01-konsernisiirto-f-cr/`. Lisäksi `TASKS.md`:ssä oli ennestään muutos (git status 30.11.).
- NetSuiteen on kirjoitettu 30.11. vain käyttäjän omat muutokset (CR:t, hyvityksiä ei muutettu); PM ei ole kirjoittanut NetSuiteen.

## Tavoite ja onnistumisen ehdot

Uusi järjestys: **pidennysajo (1437) → CR-käsittely (1199) → ri_creation (1452) → ri_update (1453) → warning-tarkistus → CSV (1451)**.
Syy: aiemmin pidennys ajettiin raportoinnin *jälkeen*, ja asiakas näki sopimuksen aktiivisena mutta päättymispäivän menneisyydessä. Nyt RI-rivit syntyvät pidennetyillä päättymispäivillä.

Onnistunut lopputulos (kaikki neljä):

1. CSV-aineisto (1451) on muodostettu, `stageErrors=0`.
2. **Nolla warning-riviä**, jotka estävät raportin (vain tunnettu testi Yritys Oy / B017530 sallittu).
3. Jokaisen pidennetyn pyörän joulukuun RI-rivillä on **pidennetty päättymispäivä (31.12.2026)** ja asiakkaalle näkyvä huomio (C3: *"Pyörän lunastus on myöhässä…"*, C4: *"Vuokrakauden päättymispäivä on muuttunut: …"*).
4. Kaikki joulukuun RI-rivit ovat raportointipäivällä **1.12.2026** (ei 1.1.2027).

## Ajojärjestys ja portit (G = pysäytyspiste)

```
30.11.  Vaihe 0  esitarkistukset ja päätökset
1.12.   00:30    status-sync 2.0 (1480) ajaa yöllä itsestään            ← G1: onnistui?
        Vaihe 1  pidennysajo 1437 (dry run → tuotanto)                 ← G2
        Vaihe 2  CR-käsittely 1199 (käynnistetään käsin)               ← G3
        Vaihe 3  RI-rivien päivämäärätarkistus (UE:t)                  ← G4
        Vaihe 4  ri_creation 1452 → ri_update 1453                     ← G5
        Vaihe 5  warning-rivien tarkistus                              ← G6
        Vaihe 6  CSV 1451                                              ← G7
        Vaihe 7  loppuvarmistus
```

Lokikello on ~9 h Helsinkiä jäljessä talviaikana (`scriptnote.date`). Käytä aikarajausta, älä `date = …`.
**Kaikkia kolmea RI-skriptiä ajetaan käsin** (1.11. ajot: 1452 klo 05:59 lokiaikaa, 1453 08:28, 1451 09:28), joten ajastuskonfliktia ei ole.

---

## Vaihe 0 — esitarkistukset (30.11.)

Tavoite: poistaa etukäteen kaikki, mikä tuottaisi turhia warning-rivejä tai estäisi ajon.

| ID | Tehtävä | Omistaja | Tila |
|---|---|---|---|
| P0.1 | **Päätös D1: UE:t kirjoittavat 1.1.2027:lle**: valittu B (käsikorjaus, vaihe 3) | käyttäjä | [x] 30.11. |
| P0.2 | **T108**: ajastus. Tähän ajoon käsiajo 1.12. yöajon (00:30) jälkeen. Kirjaa T108:aan, päätä jatko (README: ajastus 10. päivälle, 1. päivälle vain status-syncin jälkeen) | käyttäjä | [ ] |
| P0.3 | **T114** B036718: IC-ketju ja FAM-erä valmiit, jälkitarkistukset tehty | taloustiimi + PM | [ ] |
| P0.4 | **Error-CR:t 8270, 8275, 8283** (tyyppi 3 *Välikuukaudet*, Notion 1973/1993/1972, Peab Industri Oy, OOMI-pyörät B044201, B044262, B044210). **Selvitetty 30.11.: ei vaikuta 1.12. ajoon, korjataan ennen tammikuun ajoa.** Ks. alla | PM | [x] 30.11. (korjaus P0.4a) |
| P0.4a | **Korjaa 8270, 8275, 8283** (päivitetty 30.11. Payment requestien perusteella; `cr_end_date` on jo korjattu käyttäjän toimesta). Tauot: B044201 **1.12.2026–31.5.2027** (PR 26212 joulukuu + 26211 tammi–touko, molemmat Completed), B044262 ja B044210 **1.1.–31.5.2027** (PR 26713, 26715, Pending). Muutettavat kentät: **8270** `custrecord_cr_end_date_of_old_sub` 31.12.2026 → **30.11.2026**; **8275** `custrecord_cr_contract_official_end_date` 30.11.2026 → **31.12.2026**; **8283** ei muutoksia. Sitten kaikki kolme tilaan Pending. **8270 käsiteltävä ennen RI-rivien luontia ja ennen klo 02:00 1.12.** (UE luo joulukuun Paused-rivin vain silloin; muuten ri_creation tekee Active-rivin tai Warningin). Lisäksi **B044201:n joulukuun vuokra (item 30) on jo laskutettu työnantajalle** (rivin laskutushistoria sisältää 2026-12-01) ja työntekijä on maksanut sen (SO SOGBB0017384): hyvitys taloustiimille | käyttäjä | [x] 30.11. CR:t korjattu ja Done; hyvitysasia jatkuu P0.4b:ssä |
| P0.4b | **Tulos 30.11. klo ~23:40 (loki): 8270, 8275, 8283 Done, rivit ja RI-rivit oikein** (vuokrarivin tauot = Payment requestien jaksot: B044201 1.12.2026–31.5.2027, B044262 ja B044210 1.1.–31.5.2027; Paused-RI-rivit B044201 joulukuusta, muut tammikuusta). **Avoin: hyvitys-CR:t 8271 (B044201) ja 8276 (B044262) loivat kumpikin joulukuun hyvityksen −117,40 € (CRMGBF0004438/-39) sekä vuokralle (item 30) että hallintamaksulle (item 31).** B044201: hallintamaksun osuus (12,90 netto) ylihyvitystä, koska hallintamaksu jatkuu. B044262: koko joulukuun hyvitys virheellinen. **Vahvistettu 30.11. (käyttäjä): B044262:lla on vain yksi PR (26713, 1.1.–31.5.2027), tauko alkaa 1.1.** Molemmat hyvityslaskut ovat Open (status A, ei kohdistettu), joten ne voi korjata/mitätöidä ennen kohdistusta. Korjaus taloustiimille: CRMGBF0004439 koko lasku pois (−117,40 €), CRMGBF0004438 hallintamaksurivi pois (12,90 € netto + ALV) | käyttäjä + taloustiimi | [ ] |
| P0.5 | **Pending-CR:t 8300–8302** (B017791: tyyppi 7 jälkiveloitus 1.–31.12., tyyppi 11 hyvitys, tyyppi 9 siirto konserni alkaen 1.1.2027). 1199 käsittelee ne 1.12. klo 01:33. Varmista tarkoitus ja ettei tyypin 7 CR tuplaa pidennysajon CR:ää (ehto 5 ohittaa pyörän, jos CR on auki) | PM | [ ] |
| P0.6 | **Vanhat Error-CR:t 4652 ja 7399** (tyyppi 13): jäävät käsittelemättä (T71). Ei lasketa virheiksi | PM | [ ] |
| P0.7 | Ei CR:ää tilassa 3 (In Progress). Todennettu 30.11.: 0 | PM | [x] 30.11. |
| P0.8 | **Koodiversiot File Cabinetissa** (checklist § 0: 394006, 394008, 470259) ja 1437:n kaksi tiedostoa kansiossa `[GBB] Bike register loppulunastamattomien sopimusten pidennys` | PM | [ ] |
| P0.9 | **Testiparametrit tyhjinä** UI:ssa: 1437 tuotantodeployment (`custscript_gbb_ext_bike_id`, `_dry_run`), 1452 ja 1453. SuiteQL ei näe parametreja | käyttäjä | [ ] |
| P0.10 | **Status-sync 1480** ajanut onnistuneesti viimeiset yöt (`scriptnote`, deployment ei kerro ajastusta) | PM | [ ] |
| P0.11 | **Varoitusrivien ennakointi**: onko 1.12.-päivälle jo RI-rivejä Warning-tilassa (T99-tyyppiset siirtopaketit)? Checklist kohta 4, `<D>` = 2026-12-01 | PM | [ ] |
| P0.11a | **Löytö 30.11.: 1.12.-päivälle on jo 17 Warning-riviä** (1.12.-rivejä yht. 467: Active 164, Active/New 32, Paused 29, Ended 219, Warning 17, Deleted 6). Kaikki konsernisiirto-CR:ien (tyyppi 9) UE-rivejä, lokiteksti *"Alustus CR (type 13) not found in automation logs"*: Ecom Oy (CR 8090, 8091), Saarni Experience (8092), Atlas Copco Tools (9 riviä, CR 8093–8101), Hoitokoti Mesikämmen (8118, 8121), Savon Aurinkoenergia (8130, 8133, 8136); luotu 20.–23.11. Jokainen pidättäisi työnantajansa CSV:stä (D8). **Syy selvitetty 30.11.:** rivit ovat 17 tyypin 9 CR:n (nimet `F20261120-<pyörä>` / `F20261123-<pyörä>`, 8090–8136, Done 20.–23.11., siirto uudelle työnantajalle **1.1.2027**: Ecom → Apix Messaging, Saarni Experience → Saarni Nepton, Atlas Copco Tools → Atlas Copco Kompressorit, Hoitokoti Mesikämmen → Validia, Savon Aurinkoenergia → Bravida Finland). `ue_reporting_item_transfers.js:607-611` hakee tyypin 13 alustus-CR:n (`automation_logs` sisältää `Type9=CR-<id>`); näille ei ole sellaista (27 viimeisintä alustus-CR:ää viittaavat muihin CR:iin), joten UE loi Warning-rivin seuraavalle jaksolle (1.12.). Uusi, ennennäkemätön tapa (17 F-nimistä tyypin 9 CR:ää, kaikki nämä). Rekisterin työnantaja on yhä vanha. **Vaikutus: Warning-rivit pidättäisivät viiden vanhan työnantajan koko joulukuun CSV:n (D8).** Warning-rivi ei estä `ri_creation`ia luomasta Active-riviä (vain Active/Active-New ja Paused estävät). **Korjaus (päätös 1.12., käyttäjä: ei Deleted, siirrot on tehty): CSV-import [`imports/2026-12-01-konsernisiirto-f-cr/`](../imports/2026-12-01-konsernisiirto-f-cr/README.md): Warning → Active/New uudelle työnantajalle 1.1.2027 (17 riviä, UPDATE) + 17 Ended-riviä vanhoille työnantajille (ADD). Vahvista ensin siirtopäivä 1.1.2027 viidelle CR:lle (8118, 8121, 8130, 8133, 8136).** Tammikuu: UE ei luo siirtoparia (Ended vanha / New uusi), joten tammikuun 1.1. ajoon tarvitaan oma käsittely (uusi tehtävä) | PM selvitti | [ ] korjaus |
| P0.12 | **Baseline**: checklist-kyselyt 1, 2, 3, 6, 7 ajettuna 30.11. tilasta, jotta 1.12. poikkeamat erottuvat | PM | [ ] |
| P0.13 | T73: SR2 ajettu viimeisen tyypin 1/9/13 CR-käsittelyn jälkeen | PM | [ ] |
| P0.14 | Sovi, kuka taloustiimistä on tavoitettavissa 1.12. jälkiveloituslaskujen otantaan | käyttäjä | [ ] |

#### P0.4: Error-CR:ien tulos (30.11.2026)

**Syy (todennettu lokista ja koodista):** `cr_pause_plan.js:151-155` vaatii, että pyörän viimeisen tulevan sopimusrivin loppupäivä on täsmälleen CR:n `custrecord_cr_end_date` (tauon jälkeinen loppupäivä). CR:llä päivä on pyörärekisterin todellinen loppupäivä, riveillä kuukauden viimeinen päivä (OOMI:n viimeisen kuun osarivi):

| CR | Pyörä | CR:n loppu | Viimeinen rivi päättyy | Rivi |
|---|---|---|---|---|
| 8270 | B044201 | 5.2.2029 | 28.2.2029 | 107940 |
| 8275 | B044262 | 22.7.2029 | 31.7.2029 | 108170 |
| 8283 | B044210 | 7.6.2029 | 30.6.2029 | 107974 |

Virhe tulee ennen kuin käsittelijä muuttaa mitään ("No rows changed", todennettu).

**Vaikutus 1.12. ajoon: ei.** Kaikkien kolmen sulkemispäivä (`end_date_of_old_sub`) on **31.12.2026** ja tauko 1.1.–31.5.2027 (jatko 1.6.2027). Joulukuun rivit pysyvät oikein Active-tilassa, Error-CR ei tuota RI-riviä eikä Warningia (C3-UE reagoi vain Done-tilaan), ja pyörien rivit ja rekisteri (päättyy 2029) ovat koskemattomia. **Vaikuttaa tammikuuhun:** jos CR:ää ei korjata, rivit eivät sulkeudu 31.12. ja tammikuu laskutetaan ja raportoidaan Active-tilaisena tauon aikana.
**Avoin (päätelty koodista, ei ajettu):** CR:n `contract_official_end_date` on 30.11.2026 (8283: 31.12.2026). `handler_vali` ei lue sitä, joten Done ei siirrä rekisterin päättymispäivää, mutta arvo näyttää virheelliseltä ja kannattaa tarkistaa korjauksen yhteydessä (jos jokin lukija käyttää sitä, pyörä ilmestyisi pidennysikkunaan).
**Systeeminen kysymys:** sama tiukka tarkistus osuu jokaiseen OOMI-pausen CR:ään, jonka loppupäivä on kuun keskellä. Tarkista, onko aiempia vastaavia CR:iä käsitelty Doneksi (SuiteQL epäonnistui tässä istunnossa, uusi yritys).

### D1 — pääongelma, ratkaistava ennen ajoa

**Havainto (luettu koodista 30.11., ei ajettu):** kumpikin käyttäjätapahtumaskripti kirjoittaa RI-rivin *seuraavan kuun 1. päivälle*:

- `ue_reporting_item_maintenance_prolongation.js:111-112` (C4, laukeaa kun pyörärekisterin `subsc_end_date` siirtyy eteenpäin) ja
- `ue_reporting_item_late_redemption_prolongation.js:191-192` (C3, laukeaa kun tyypin 7 CR menee Doneksi).

`nextPeriodStart()` = `new Date(year, month, 1)` Helsingin kuukaudesta. Kun 1199 käsittelee pidennys-CR:t **1.12.**, UE:t luovat/päivittävät rivin **1.1.2027**, eivät 1.12.2026. `ri_creation` valitsee päivän säännöllä *päivä < 7 → kuluvan kuun 1. päivä* (`mr_monthly_reporting_ri_creation.js:212-220`), eli 1.12.

Seuraus ilman muutosta: joulukuun rivi syntyy `ri_creation`ista oikealla päättymispäivällä (31.12.), mutta **ilman C3/C4-huomiota**, ja tammikuulle syntyy ennenaikainen rivi huomioineen. Ennen tämä toimi, koska pidennys ajettiin kuun alun jälkeen (4.11. → rivit joulukuulle).

**Vaihtoehdot** (kaizen: ensin se, joka yhdistää polut):

| | Vaihtoehto | Hinta / riski |
|---|---|---|
| A (suositus) | Molempien UE:iden `nextPeriodStart()` käyttää `ri_creationin` sääntöä (päivä < 7 → kuluva kuu). Yksi sääntö kolmessa skriptissä, ei uutta haaraa. Kulkee `sibling-change`-työnkulun kautta (monthly-reporting, `/grill-with-docs`, koska muuttaa RI-rivisääntöä, ADR 0020 k. 10). Vaikutus: myös 2.–6. päivänä käsitellyt CR:t kirjoittavat kuluvan kuun riville | Pitää olla ladattuna ennen 1.12. aamua. Reunatapaus: UE luo rivin ennen `ri_creation`ia → tämä näkee olemassa olevan (`active_already_exists`); testattava |
| B | Ei koodimuutosta. Ajon jälkeen: poista 1.1.2027 UE-rivit ja lisää huomiot joulukuun riveille CSV-importilla (`imports/`-kansion malli) ennen 1451:tä | Käsityö, virhealtis |
| C | Vanha järjestys (pidennys RI:n jälkeen) | Hylätty: palauttaa alkuperäisen ongelman |

**Päätös 30.11.2026 (käyttäjä): B, käsikorjaus.** Koodia ei muuteta. Seuraus vaiheeseen 3:
1. 1199:n jälkeen PM listaa tänään luodut/päivitetyt RI-rivit, joiden `reporting_date` = 1.1.2027 ja joiden CR on pidennys-CR (tyyppi 7, 1437:n luoma).
2. Kunkin pyörän joulukuun rivi (1.12.) luodaan `ri_creation`illa tai on jo olemassa. Tammikuun UE-rivit **asetetaan tilaan 6 Deleted** (ei poisteta), jotta `ri_creation` tammikuussa luo ne puhtaasti.
3. Huomiot (C3 + C4 -tekstit) lisätään joulukuun riveille CSV-importilla (`imports/`-mallilla) **`ri_updaten` jälkeen ja ennen CSV:tä**. Tekstit otetaan täsmälleen UE-lähteistä (C3-lause `ue_reporting_item_late_redemption_prolongation.js:21`; C4: *"Vuokrakauden päättymispäivä on muuttunut: pp.kk.vvvv → pp.kk.vvvv."*), ja ne kopioidaan Deleted-tammikuun riviltä, jos se kantaa ne valmiina.
4. Tarkista ennen importtia: peruste (rivit ovat yhä Active, päättymispäivä 31.12.) ja ettei `ri_update` ole jälkeenpäin ylikirjoittanut huomiota (`stripProlongationTexts` poistaa C3/C4-lauseet vain Ended-riveiltä). Import ei laukaise skriptejä, joten ajon lokimelua ei synny.
5. Tämä on kertaluonteinen: jos 1.1.2027 ajo toistaa kuvion, D1 avataan uudelleen A:na.

---

## Vaihe 1 — pidennysajo 1437 (1.12., status-syncin jälkeen)

**G1 (ennen vaihetta):** 1480 ajanut yöllä 00:30 (`scriptnote`, `scripttype = 1480`, summary-rivi, ei ERRORia). Ilman sitä maksut ja tavat ovat vanhentuneita ja maksettu pyörä saisi turhan jälkiveloituksen.

**Odotettu joukko:** pyörät, joiden `subsc_end_date` on 30.11.2026, status Active, ei OOMI, ei selvitystapaa, ei tyypin 2/10 CR:ää, linkki lähetetty, ei maksettu. Mittaus 30.11. (ennen status-synciä): marraskuussa päättyviä aktiivisia pyöriä ilman tapaa **354**. Luku putoaa, kun yöajo kirjaa maksuja. **Dry run ei voi ennakoida joulukuun joukkoa ennen 1.12.**, koska skripti laskee ikkunan ajopäivän kuukaudesta.

| Askel | Mitä | Valmis kun |
|---|---|---|
| 1.1 | **Dry run** testideploymentissa `customdeploy_gbb_sub_extension_test` (`dry_run` päällä). Ei samaan aikaan tuotannon kanssa | summary `(DRY RUN)`: `ikkuna=ennen 2026-12-01`, `would_create` ≈ odotettu joukko, virherivit 0 tai selitetty |
| 1.2 | **Virherivit** ennen tuotantoa: jokainen `NOT_PRICED` / `NO_EMPLOYER` / `MISSED_MONTHS` / `END_NOT_MONTH_END` on pyörä ilman CR:ää, josta tulisi warning tai väärä päättymispäivä. Selvitä käsin | lista tyhjä tai jokaiselle päätös |
| 1.3 | **Tuotantoajo** `customdeploy_gbb_sub_extension` (parametrit tyhjät) | summary `luotu=<n>`, ei `EI_TASMAA`, ei `ABORTED` |
| 1.4 | Luodut CR:t (tyyppi 7, Pending, `start_date` 1.12., `end_date` 31.12.): ei OOMI-pyörällä, ei tavalla 3/4, ei hinnalla 0 | 0 poikkeamaa |

**G2:** `luotu` täsmää luotujen CR:ien määrään. Jos ajo katkesi: aja uudelleen *samassa kuussa* (ehto 5 estää tuplan). 1199:ää ei ajeta ennen G2:ta.

## Vaihe 2 — CR-käsittely (1199)

1199:n kuukausideployment ajaa 1.12. klo 01:33 ja 6 h deployment klo 04, 10, 16, 22 (Helsinki). **Käynnistä `customdeploy1` käsin** heti G2:n jälkeen, jotta jono tyhjenee ennen RI:tä.

| Askel | Mitä | Valmis kun |
|---|---|---|
| 2.1 | Käynnistä 1199 (`customdeploy1`) käsin | ei `Usage Limit Exceeded`; `Governance floor reached` vaatii jatkoajon (T102) |
| 2.2 | Toista, kunnes `status IN (1,3)` -CR:iä ei ole. Tilan 3 CR vaatii ihmisen tarkistuksen, ei uudelleenajoa: lasku on voinut jo syntyä | jono tyhjä paitsi tunnetut Error-CR:t |
| 2.3 | Tyypin 7 CR:t Done, laskut **kerran per pyörä** (ei tuplia), `subsc_end_date` = 31.12.2026 | tuplatarkistus 0 |
| 2.4 | **Porttineljännes**: status 2 tai 3 ja päättymispäivä tulevaisuudessa = tyhjä (kysely `archive/CLAUDE-avoimet-asiat-2026-11-10.md`) | 0, muuten **pysäytä** |
| 2.5 | Taloustiimi tarkistaa jälkiveloituslaskujen otannan | kuittaus |

**G3:** jono tyhjä, portti pitää.

## Vaihe 3 — RI-rivien päivämäärätarkistus (UE-tulos)

Heti 2.3:n jälkeen, **ennen** `ri_creation`ia (D1):

- Rivit, joiden `custrecord_gbb_ri_reporting_date` = 1.1.2027 ja jotka luotiin tänään: odotus **0** (A) tai tunnettu lista siivottavaksi (B).
- Rivit 1.12.2026, joilla huomio sisältää *"Pyörän lunastus on myöhässä"*: odotus = pidennettyjen pyörien määrä (A).
- Ei Warning-rivejä (5) 1.12.:lle uusilla CR-linkeillä (`custrecord_gbb_ri_change_request`).

**G4:** UE-rivit oikealla päivällä tai korjattu. Muuten pysäytä.

## Vaihe 4 — ri_creation (1452), sitten ri_update (1453)

Ei samaan aikaan 1199:n kanssa. Ei konsernisiirtoja kesken ajon.

| Askel | Odotus (checklist § 5) |
|---|---|
| 4.1 | 1452: `reportingDate=2026-12-01`, ei `⚠ TEST SCOPE`; `summarize \| done`: `gbb_lunastus_lib=1.2.0`, `mapErrors=0`, ei `error`-ämpäriä. Vertailu 1.11.: `scanned=46650 created=32806 converted=47` |
| 4.2 | 1453 vasta kun 1452 on `summarize \| done`. `mapErrors=0`, `reduceErrors=0`, ei `⚠ TEST SCOPE ACTIVE`. 1.11.: `c_flagged=69`, `emp_flagged=3` |
| 4.3 | `ri_update`a ei ajeta uudelleen (`employerFieldCheck` kääntää käsin korjatut Warningiksi) |

**G5:** molemmat valmiit, virhelaskurit 0, ERROR/EMERGENCY 0.

## Vaihe 5 — warning-rivien ja eheyden tarkistus

Aja `queries/kuukausiajo-tarkistuslista.md` kohdat 1, 2, 3, 4, 6, 7 ja § *1.12.2026: erityistarkistukset* (T99, B010533), `<D>` = `2026-12-01`. Lisäksi:

- **Pidennetyt pyörät:** jokaisella 1437:n CR:llä on joulukuun RI-rivi (Active, päättymispäivä 31.12.) ja huomio.
- **Warning-rivit:** jokainen rivi tilassa 5 selvitetään (ADR 0020). **Warning pidättää koko työnantajan CSV:stä (D8).**
- **B010533 (T34):** Ended-rivi, ei Active-riviä. **B036718 (T114)** ja Serres-pyörät (T94/T99): rivit kunnossa.
- Sallittu: Testi Yritys Oy (B017530).

**G6 (kova portti):** nolla estävää Warning-riviä. Korjaa käsin, aja kysely uudelleen. Vain sen jälkeen CSV.

## Vaihe 6 — CSV (1451)

Odotus: `warningRows=0 | blockedEmployers=0` (muuten vain tunnettu testi), `filesWritten=3 stageErrors=0` (1.11.: `totalRIs=33263`, kansio 33842).

## Vaihe 7 — loppuvarmistus

- [ ] CSV-rivimäärät samaa suuruusluokkaa kuin 1.11. (33 263 RI:tä)
- [ ] Otanta 5 pidennetystä pyörästä: CSV-rivillä päättymispäivä 31.12.2026 ja huomio
- [ ] Päivitä `docs/lunastus-tilanne.md`, T108 ja T114 `TASKS.md`:ssä, siirrä valmiit arkistoon
- [ ] Kirjaa opit tähän ja `queries/kuukausiajo-tarkistuslista.md`:hen (uusi järjestys pysyväksi, jos D1 hyväksytään)

---

## Päätösloki

| Pvm | Päätös | Kuka |
|---|---|---|
| 30.11.2026 | Projekti perustettu. Uusi ajojärjestys: pidennys → CR → ri_creation → ri_update → warning → CSV | käyttäjä |
| 30.11.2026 | D1 (UE kirjoittaa 1.1.2027:lle): **B, käsikorjaus**. Ei koodimuutosta; tammikuun UE-rivit Deleted, huomiot joulukuun riveille CSV-importilla ennen 1451:tä | käyttäjä |

## Lähteet

[`queries/kuukausiajo-tarkistuslista.md`](../queries/kuukausiajo-tarkistuslista.md), `netsuite-subscription-extension/README.md`, [ADR 0019](adr/0019-extension-2-ei-kiinnikurontaa.md), [ADR 0020](adr/0020-kuukausiraportointiin-vaikuttavat-tiedot.md), [`lunastus-tilanne.md`](lunastus-tilanne.md). Luvut 30.11.2026 SuiteQL:stä ja koodista; "luettu koodista" ei ole ajettu.

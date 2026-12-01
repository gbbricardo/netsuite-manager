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
0. **1.12.: 01 ja 02 ajettu (käyttäjän korjaamina), mutta 12/17 väärin.** Pistotarkastus CR:ää vasten: vain Hoitokoti → Validia ja Savon → Bravida (5) siirtyvät joulukuussa (tyyppi 11 + 7 joulukuulle). Ecom, Saarni ja Atlas (12) siirtyvät 1.1.2027. **Aja `imports/2026-12-01-konsernisiirto-f-cr/03-…csv` (24 riviä → 1.1.2027) ennen 1452:ta**, jolloin 1452 luo joulukuun Active-rivit vanhoille työnantajille. Jälkitarkistus README:ssä. **03 ajettu 1.12. klo ~0:45, 24/24 päivällä 1.1.2027 (todennettu).**
   **Tarkistukset 1.12. ~0:50 (todennettu SuiteQL):** G1 ok: 1480 ajoi 00:31–00:45 (`kirjoitettu=802`, `virheet=0`, `ic_asetettu=615`). Warning-rivejä 1.12.:lle 0. CR-jono: vain 4652, 7399 (Error, P0.6); 8300–8302 Done (B017791: joulukuu hyvitetty vanhalta + laskutettu uudelle → pari 1.12., linjassa). Porttineljännes (tyyppi 2 Done 1.11. alkaen): 2/3 + tuleva päättyminen = 0. Kaikki tyypin 1/6/8/9 Done-CR:t, `start_date` 1.12.2026 tai 1.1.2027: siirtopari on siinä kuussa, jonka laskutus siirtyy (joulukuun 7+11 → pari 1.12.; ilman → pari 1.1.2027; 1.12. alkavat siirrot raportoitu 1.11., koska marraskuu hyvitetty/laskutettu uudelle). Ristiriitoja 0. 1437: molemmat deploymentit NOTSCHEDULED, ei ajoja 29.11. jälkeen. Marraskuussa päättyviä Active-pyöriä ilman tapaa 1480:n jälkeen **332** (30.11.: 354).
1. ~~**Ajaa import 01 ja 02**~~ (tehty 1.12.) (README: esitarkistus → 01 → jälkitarkistus → koe 1 rivi desimaalierottimesta → 02). Jälkitarkistus: 0 Warning-riviä 1.12.:lle (poikkeus Testi Yritys Oy), 17 riviä tilassa 2 päivälle 1.1.2027. **Ennen `ri_update`a.**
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
        Vaihe 4c Maksamattomien keskenkauden lunastusten huomio (1453:n jälkeen, ennen G6/CSV)
        Vaihe 4b Paylink-hyvitykset (rinnakkain vaiheen 4 kanssa, G3:n jälkeen; ei estä CSV:tä, tehtävä projektin aikana)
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

**Ajoloki 1.12.2026 (käyttäjä käynnisti, `scriptnote` 1437, todennettu):**

| Ajo | Deployment ja parametrit | Aika (Helsinki / loki) | Tulos |
|---|---|---|---|
| Dry run | `customdeploy_gbb_sub_extension`, `dry_run` = T, `bike_id` tyhjä | ~00:58 / 30.11. 14:58 | `summary (DRY RUN)`: `ikkuna=ennen 2026-12-01, ehdokkaita=332, ohitettu_avoin_cr=0, ohitettu_ei_linkkia=2, ohitettu_maksettu=0; would_create=332`, kaikki virhelaskurit 0; 332 `WOULD_CREATE` |
| Tuotanto | sama deployment, `dry_run` = F, `bike_id` tyhjä | ~01:24 / 30.11. 15:24 | `summary`: `ehdokkaita=332 … luotu=332`, `ohitettu_katettu=0`, `NOT_PRICED=0`, `NO_EMPLOYER=0`, `MISSED_MONTHS=0`, `END_NOT_MONTH_END=0`, `virheet=0`; 332 `CREATED` |

Dry runin pistotarkastus (332/332): Active, ei tapaa, ei OOMI, loppu 30.11.2026, ei tyypin 2/10 CR:ää, ei aiempaa joulukuun tyypin 7 CR:ää, hinta > 0 → 0 poikkeamaa. 48:lla huoltohyvitys lokissa (vain lokitieto). 332 tyypin 7 CR:ää (8303–8634), 332 pyörää, kaikki 1.–31.12.
**G2 ok.** 1199 alkoi käsitellä heti (ajastus; käyttäjä hyväksyi). T111 ei vaikuta: CR ei kanna hintaa, `payable_net` tyhjä kaikilla 332:lla.
Monikuukautiset: 129/332 pyörän alkuperäinen loppu ≤ 10/2026 (helmikuusta lokakuuhun); aiempia laskutettuja pidennyksiä 0–2. Yhdelläkään aiemmat 80 €:n kuukaudet eivät kata maksettavaa (ADR 0012 k. 5),
joten pidennys on säännön mukainen. 47:llä `subsc_end_date` on siirtynyt muutenkin kuin tyypin 7 CR:llä (pistokoe B003673: ei CR:iä, Staria-huoltopidennys; B033554: tyypin 1 CR).
Tapa 2: marraskuussa 37 pyörää Redeemed tavalla 2, kaikilla ≥ 1 laskutettu kuukausi, ei joulukuun CR:ää, ei maksua. 1480 1.12.: `tapa2=0`; Active-pyöriä, joiden kattavuus jo täyttyisi: 0.

**Tilanne 1.12. ~02:30 (todennettu) ja päätösmuutos (käyttäjä):** pidennys-CR:istä 109 Done, **223 Pending**; lisäksi Pending 8636 (tyyppi 11, B039091) ja **8637 (tyyppi 13 *Konsernisiirtoalustus - id:247*, luotu 1.12., kohde ei näy CR:ltä)**.
~~Käyttäjä 1.12.: 1452 saa käynnistyä ennen kuin loput CR:t on käsitelty.~~ **Peruttu heti (käyttäjä 1.12.): jälkiveloitus-CR (handler_jalki) siirtää rekisterin `subsc_end_date`n, joten kaikki 332 käsitellään ennen 1452:ta (alkuperäinen G3).** Vaikutus (päätelty koodista): käsittelemättömälle pyörälle 1452 tekee normaalin joulukuun Active-rivin (päättymispäivä 30.11.,
ei Warningia, `processActiveBike` `contractEnded`). Jos CR käsitellään ennen 1453:a, ri_update nostaa rivin päättymispäivän rekisterin 31.12.:een (`B2_LEASE_END_UPDATABLE_STATUSES`); muuten vaihe 3:n CSV korjaa.
C3-UE on luonut 109 käsitellylle Active-rivin 1.1.2027:lle (vaihe 3 hoitaa). B039091: CR 8635 Done, rekisteri Redeemed tapa 1, Ended-rivi 1.12. (oikein).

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

**G3 1.12. (todennettu):** 1199 ajot klo ~02:05–02:38, ei ERRORia; jono tyhjä paitsi 4652, 7399. 332/332 pidennys-CR:ää Done, yksi lasku per pyörä (tuplia 0), `subsc_end_date` 31.12., Active.
Porttineljännes (CR:t suljettu 30.11. alkaen): 2/3 + tuleva = 0. CR 8637 (konsernisiirtoalustus, toisen järjestelmän) loi B023728:lle paketin 8638–8640: joulukuu hyvitetty Barona Palvelut / laskutettu Barona Lapland, pari 1.12. (linjassa).

**Import `imports/2026-12-01-pidennys-ri-joulukuulle/` (D1, päätös 1.12.: yksi import ennen 1452:ta). Ei vielä ajettu.** Kaikki UPDATE, avain Internal ID, `customrecord_gbb_monthly_reporting_item`; apusarakkeita (`pyora`, `peruste`, `tammikuun_rivi`, `joulukuun_rivi`) ei mapata.
C3-UE loi jokaiselle 332 pyörälle yhden Active-rivin 1.1.2027:lle (loppu 31.12., huomio C4 "30.11.2026 → 31.12.2026" + C3). 99 pyörällä on jo joulukuun Active-rivi marraskuun ajosta (luotu 5.11., loppu 30.11., huomio "31.10.2026 → 30.11.2026").

| Tiedosto | Rivejä | `SUM(internal_id)` | Mappaa | Mitä |
|---|---|---|---|---|
| `04-siirto-joulukuulle-ja-nimet.csv` | 243 | 46 572 765 | `name`, `custrecord_gbb_ri_reporting_date` | 233 tammikuun riviä → 01.12.2026 ja nimi `_2026-12`; 10 konsernisiirtoriviä (1.12.) vain nimi |
| `05-joulukuun-rivit-loppu-ja-huomio.csv` | 99 | 18 710 958 | `custrecord_gbb_ri_lease_end_date`, `custrecord_gbb_ri_gbb_notification` | olemassa oleva joulukuun rivi: loppu 31.12.2026, huomio tammikuun riviltä (korvaa) |
| `06-tammikuun-rivit-deleted.csv` | 99 | 18 977 690 | `custrecord_gbb_ri_reporting_status` | näiden 99:n tammikuun rivi → 6 Deleted |

Jälkitarkistus ennen 1452:ta: pidennys-CR:n Active-rivejä 1.1.2027:llä 0; 332 pyörällä tasan yksi Active-rivi 1.12., loppu 31.12.; nimiä `_2027-01` päivällä 1.12. 0.
**04–06 ajettu 1.12. (käyttäjä), jälkitarkistus ok (todennettu):** tammikuun pidennysrivejä Active 0; 332/332 pyörällä yksi joulukuun rivi, Active, loppu 31.12.2026, huomio "30.11.2026 → 31.12.2026"; `_2027-01`-nimiä 1.12.:lla 0.

**Miksi 99 pyörän marraskuun riviltä puuttuu C4-teksti (käyttäjän kysymys 1.12., todennettu SuiteQL):** Sama D1-ilmiö kuukautta aiemmin. 1.11. ajossa järjestys oli vanha:
`ri_creation` 1.11. loi marraskuun rivit (86 riviä, luotu 1.11., ei huomiota, päättymispäivä 31.10.2026), ja pidennysajo + 1199 ajettiin vasta 4.–5.11. Silloin C3-UE kirjoitti
huomion "31.10.2026 → 30.11.2026 … lunastus on myöhässä" **seuraavan kuun riville 1.12.** (99 riviä, luotu 5.11.). Marraskuun CSV:ssä näillä pyörillä oli siis päättymispäivä 31.10. ilman huomiota.
14 pyörällä marraskuun rivi syntyi jo 1.10. (lokakuun pidennysajon UE, huomio mukana), joten niillä teksti on. Tekstiä ei ole siirtynyt Deleted-riveille: 1.11.:n Deleted-riveistä vain yhdellä on "31.10.2026 → 30.11.2026".
**Import 05 korvasi joulukuun rivin huomion** "31.10. → 30.11." tekstillä "30.11. → 31.12.", joten työnantaja ei näe 31.10. → 30.11. -muutosta millään raportilla. Tätä uusi järjestys (pidennys ennen RI:tä) korjaa jatkossa.
**Päätös 1.12. (käyttäjä): huomiota ei korjata erillisellä importilla**, koska puute johtuu marraskuun ajojärjestyksestä. **Asiakaspalvelulle, jos työnantaja kysyy:** 85 pyörän marraskuun raportissa päättymispäivä oli 31.10.2026 ilman selitystä,
vaikka vuokrakausi oli pidennetty 30.11.2026 asti (jälkiveloitus, lunastus myöhässä). Joulukuun raportissa päättymispäivä on 31.12.2026 ja huomio "Vuokrakauden päättymispäivä on muuttunut: 30.11.2026 → 31.12.2026. Pyörän lunastus on myöhässä …".
Lista: 99 pyörää, joiden tammikuun rivi on tiedostossa `imports/2026-12-01-pidennys-ri-joulukuulle/06-tammikuun-rivit-deleted.csv` (sarake `pyora`).

**G4:** UE-rivit oikealla päivällä tai korjattu. Muuten pysäytä.

## Vaihe 4 — ri_creation (1452), sitten ri_update (1453)

Ei samaan aikaan 1199:n kanssa. Ei konsernisiirtoja kesken ajon.

| Askel | Odotus (checklist § 5) |
|---|---|
| 4.1 | 1452: `reportingDate=2026-12-01`, ei `⚠ TEST SCOPE`; `summarize \| done`: `gbb_lunastus_lib=1.2.0`, `mapErrors=0`, ei `error`-ämpäriä. Vertailu 1.11.: `scanned=46650 created=32806 converted=47` |
| 4.2 | 1453 vasta kun 1452 on `summarize \| done`. `mapErrors=0`, `reduceErrors=0`, ei `⚠ TEST SCOPE ACTIVE`. 1.11.: `c_flagged=69`, `emp_flagged=3` |
| 4.3 | `ri_update`a ei ajeta uudelleen (`employerFieldCheck` kääntää käsin korjatut Warningiksi) |

**4.1 tulos 1.12. (todennettu):** 1452 ajoi ~03:00–05:13 Helsinki (loki 17:00–19:13), parametrit tyhjät (lokikansio 33844), `reportingDate=2026-12-01`, ei TEST SCOPE -riviä.
`summarize | done`: `gbb_lunastus_lib=1.2.0 | scanned=46672 created=31474 converted=65 mapErrors=0 | active_already_exists_continuing=332` (pidennykset, odotettu) `| active_already_exists_other_active_status=38 | active_created_continuing=30636 | active_created_contract_ended=3 | active_created_new=18 | active_created_warning=5 | active_no_start_date=2 | active_skipped_paused_exists=30 | ended_already_reported=14731 | ended_converted=65 | ended_created=584 | ended_created_late=228`. ERROR/EMERGENCY 0.
Joulukuun rivit: Active 30 971, Active/New 57, Paused 30, Ended 1 103, Warning 5, Deleted 6. Ajon aikana ei muita projektin skriptejä eikä CR:iä (valvonta). Selvitettävä myöhemmin: `active_no_start_date=2`, `active_created_contract_ended=3`.

**4.2 tulos 1.12. (todennettu):** 1453 ajoi ~05:14–05:25 Helsinki, `reportingDate=2026-12-01`, ei TEST SCOPE. `summarize | finished`: `mapErrors=0 | reduceErrors=0 | 1b updated=3 unchanged=31503 | 1c flagged=68 | 1d flagged=0 | 3a groups=32132 multiRow=33 deleted=1 warned=0 transferPairsProtected=30 | employerCheck flagged=4 noEndedRow=0 groupsExemptedFrom3a=2 rowsWarned=0` (1.11.: c_flagged=69, emp_flagged=3).
Joulukuun rivit: Active 30 971, Active/New 56, Paused 30, Ended 1 103, Warning 5, Deleted 7. Muutokset:
- **3a poisti** 189210 B018941 (Biletti Oy, Active/New, CR 7824), "superseded by 189209, 190418".
- **1b päivitti** 190815 B039174 (Ended, CR 8222) `leaseFeeVat0` 79,17 → **10,2157**; 190915 ja 190515 `costCenter` "-" → "".
- **employerCheck liputti** B039331 (189498 + 190013) ja B039948 (189499 + 190012): kaksi Ended-riviä samalle työnantajalle 1.12., "resolve manually" (ei Warningia).

**Kori C: kaksi Ended-riviä samalle pyörälle 1.12. (tuplaraportointi CSV:ssä).**
- B039331 Etelä-Karjalan hyvinvointialue: CR 7841 (tyyppi 2 *2D*, official_end 30.11., Done 11.11.) → 189498 (loppu 30.11.); CR 7981 (sama nimi *Notion-1388 - 2D*, official_end **30.6.**, luotu 18.11., closed tyhjä) → 190013 (loppu 30.6.). Marraskuu raportoitiin Active.
- B039948 SAKA Finland: CR 7839 (official_end 30.11.) → 189499; CR 7983 (official_end **31.8.**, luotu 19.11.) → 190012. Marraskuu Active.
- B018941 Gasum Portfolio Services: CR 7824 (Siirto TA → Biletti, official_end 30.11., start 1.1.2027) → 189209 Ended Gasum; CR 8127 (*2C*, official_end 30.11., 23.11.) → 190418 Ended Gasum. Biletti-rivi poistettu (3a).
  Lisäksi: pyörälle on joulukuun 7+11 Biletille (siirtopaketti), vaikka sopimus päättyi 30.11. → laskutus taloustiimille.
**Päätös (käyttäjä 1.12.): jäävät rivit päättymispäivän mukaan:** B039331 → **190013** (30.06.2026, CR 7981), Deleted 189498. B039948 → **190012** (31.08.2026, CR 7983), Deleted 189499.
B018941 (30.11.2026): molemmat rivit 30.11. → jää **190418** (CR 8127, 2C = varsinainen päättymisperuste), Deleted 189209 (siirto-CR 7824). Kattavuus tarkistettu: 1.12.:lla ei muita pyöriä, joilla on 2+ Ended-, 2+ Active-riviä tai useampi rivi samalle työnantajalle.
**Havainto (ei kori):** 190815 B039174 Kotka-Kymin seurakunta, Ended, CR 8222 (*F20261125-39174 - 2C*, official_end 31.10.), vuokra 10,2157 € 1b:n jälkeen. Selvitettävä ennen CSV:tä.

### Tarkistettavat 1452:n ja 1453:n jälkeen (koottu 1.12. ~05:40, todennettu SuiteQL)

| # | Lähde | Pyörä / rivi | Havainto | Ehdotus |
|---|---|---|---|---|
| T1 | 1452 `active_no_start_date=2` | B046843 Osuuskauppa Suur-Savo, B046850 Stora Enso Packaging | Rekisteri Active, ei alku- eikä loppupäivää, ei tapaa; ei riviä marras- eikä joulukuussa | Uudet, ei vielä alkaneet sopimukset? Tarkista rekisteri; ei rivejä ennen kuin alkupäivä on |
| T2 | 1452 `active_created_contract_ended=3` | ProMet Oy: 205360 B023198, 206375 B024587, 206611 B024908 | Leasingkausi päättyi **30.11.2025**, ei tapaa, ei tyypin 2/7/10 CR:ää; B024587 status 3 Returned. Marraskuussa Active-rivi kaikilla | Raportointi jatkuu sääntöjen mukaan (Active + lokihuomio). Vuosi ilman tapaa → asiakaspalvelu/taloustiimi: onko lunastus tai palautus kirjaamatta |
| T3 | 1453 3a `deleted=1` | 189210 B018941 Biletti Oy (Active/New) | Poistettu, koska 2C (CR 8127) päätti sopimuksen 30.11. | Kori C (B018941) |
| T4 | 1453 employerCheck `flagged=4` | B039331 (189498, 190013), B039948 (189499, 190012) | Kaksi Ended-riviä samalle työnantajalle, 3a ohitettu, "resolve manually" | Kori C |
| T5 | 1453 1b `leaseFeeVat0` | 190815 B039174 Kotka-Kymin seurakunta (Ended, CR 8222) | 79,17 → 10,2157 | **Oikein (käyttäjä 1.12.)**, ei toimenpidettä |
| T6 | 1453 1b `costCenter` | 190515 B046883 Kemin kaupunki, 190915 B046885 Länsi-Suomen Diakonialaitoksen säätiö (Active/New) | "-" → "" (rekisterin mukaan) | Ei toimenpidettä |
| – | **Päätökset 1.12. (käyttäjä)** | – | T1: ei toimenpidettä (sopimukset eivät ole alkaneet). T2: raportoidaan Active, selvitys asiakaspalvelulle myöhemmin. Kori A: B016165 Pääovi sama malli (Siirto TA marraskuusta). Kori B: B027115 → Paused. T5 oikein. | Kaikki tarkistettavat käyty läpi → korjausimportit |
| T7 | 1453 1c `flagged=68` | – | Tilanmuutoksen huomioteksti (Active/New, Ended, Paused); 1.11.: 69 | Ei toimenpidettä |
| T8 | Rekisterin muutoshistoria | B035361 (ja muita?) | *1.12. 03:21 Script (Map/Reduce)*: *Current subscription admin fee (net)* 11,95 → 15,94 1452:n aikana | **Selvitetty:** Staria **702 *[STA] MR Agreement Product Inactivate*** ajaa päivittäin ~03:01 Helsinki; kuun 1. päivänä se inaktivoi edellisen kuun lopussa päättyneet sopimusrivit (1.12.: 3 372 riviä, endmoment 30.11., 03:03–03:10; 1.11. sama 6 878 lokiriviä). Rekisterin UE 699 laskee hallintomaksun uudelleen. 1452 latasi sopimusrivit ~03:00 ennen sitä, ja 30.11. päättyvät rivit eivät kata 1.12.:ta joka tapauksessa → ei vaikutusta RI:hin (päätelty). **Jatkossa 1452 vasta klo 03:15 jälkeen.** |

**G5:** molemmat valmiit, virhelaskurit 0, ERROR/EMERGENCY 0.

## Vaihe 4c — maksamattomat keskenkauden lunastukset: huomio joulukuun RI-riville (määritelty 1.12.2026)

Lähde: Karrin Slack-viesti 1.12.2026 ("vuokrasopimus pitäisi päättyä kesken kauden 30.11.2026, mutta lunastus on maksamatta"). Karrin tarkistus riittää,
Paylink-maksua ei tarkisteta erikseen (käyttäjän päätös 1.12.).

| Ryhmä | Pyörät |
|---|---|
| Työntekijä maksaa | B039091 Hattulan kunta, B015532 Wärtsilä Finland, B035180 EfiCode, B025143 Metsä Board, B006727 Hoivatie, B030014 WISA Plywood, B003034 Stora Enso Veitsiluoto, B023844 Espoon Verkkopalloseura |
| Työnantaja maksaa | B026318 Validia, B026826 Osuusruokala Masuni, B031409 Esperi Care, B044286 Peab Industri |

**Esitarkistus 1.12. klo ~1 (todennettu SuiteQL):** kaikki 12 Active, ei lunastustapaa, ei tyypin 2/10 CR:ää, `subsc_end_date` 2027–2028, marraskuussa Active-rivi.
**Payment request -tarkistus 1.12. (Karrin viestin 30.11. klo 22:02 jälkeen):** 11 pyörällä ei ole yhtään Payment request -riviä. **B039091 (Hattulan kunta): PR 26610, tilaus 369544, *Työsuhdepyörän kesken kauden lunastus*, 867 €, `completed`, maksettu 27.11.2026 klo 10:53** eli jo ennen Karrin viestiä. Tyypin 2 CR:ää ei ole, joten pyörä pysyy Active (ADR 0008: maksu yksin ei päätä). **B039091 poistettu 4c:stä: käyttäjä tarkisti maksun ja teki tyypin 2 CR:n 1.12.** (Karrin tieto virheellinen); CR käsitellään ennen raportointia, joten 4c koskee **11 pyörää**.
**Tarkennus 1.12.:** Payment requestin pyörälinkki (`custrecord_pl_ns_bike_id`) on keskenkauden tilauksilla tyhjä, joten haku tehtiin loppukäyttäjän nimellä. Työntekijän maksamista 7:stä
5:llä on avoin (`pending`) *kesken kauden lunastus* -tilaus: B003034 (PR 23509, tilaus 362180, 1511 €), B006727 (25232 / 365161, 1885 €), B015532 (25509 / 366285, 1470 €),
B023844 (23514 / 362065, 1894 €), B035180 (25508 / 366323, 792,91 €). **B025143 ja B030014: tilausta ei löydy NetSuitesta eikä Paylinkistä** (Paylink API, vain luku, kaikki 14 049 tilausta läpi nimellä ja sähköpostilla heidi.ahl@metsagroup.com / pedro.litmanen@wisa.com 1.12.: 0 osumaa). Maksulinkkiä ei ole koskaan luotu.
**Päivitys 1.12. (käyttäjä):** **B030014 on erikoistapaus, ei käsitellä → pois 4c:stä; 4c koskee 10 pyörää.** B025143:lle käyttäjä liitti PR 25108:n (tilaus 365062, *Työsuhdepyörän lunastus*, 1810 €, pending);
tilauksen asiakas on **Petri Ahl, petri.ahl@gmail.com** (rekisterin loppukäyttäjä Heidi Ahl), **liitos oikein (käyttäjä 1.12.): tilauksen notes "Heidi Ahl työsuhdepyörä. Lunastaja Petri Ahl. S2471800599 / Netsuite 25143"**.
**Paylink live-tila 1.12. (API, vain luku):** kaikki 6 tilausta `pending`, `paid_at` tyhjä: 362180 (B003034), 365161 (B006727), 366285 (B015532), 362065 (B023844), 366323 (B035180), 365062 (B025143). Karrin tieto pitää näille. Työnantajan maksamat 4 laskutetaan laskulla, ei Paylinkillä.
Joulukuun Active-rivin luo 1452, joten huomio sopii riviin (ei ristiriitaa ADR 0008/0010:n kanssa: ilman CR:ää keskenkauden lunastusta ei ole).

**Toimenpide:** 1453:n jälkeen CSV-import (UPDATE, avain Internal ID) näiden 12 pyörän **1.12.2026 Active-riville**: `custrecord_gbb_ri_gbb_notification` =
**"Lunastusmaksua ei ole maksettu, sopimus jatkuu normaalisti."** Jos rivillä on jo huomio (esim. C3/C4), uusi teksti lisätään perään, ei korvata.

| Askel | Mitä | Valmis kun |
|---|---|---|
| 4c.1 | 1453:n jälkeen: hae 12 pyörän 1.12. rivit (id, status, nykyinen huomio) | 12 Active-riviä; poikkeama selvitetään ennen importtia |
| 4c.2 | CSV `imports/2026-12-01-…/` + import | 12/12 rivillä teksti (kysely) ennen 1451:tä |

## Vaihe 4d — kaksi Warning-riviä 1452:sta: Hubi-siirto ilman CR:ää (1.12.2026)

1452 loi 1.12.:lle Warning-rivit **194337 B007284** (Luxury Rovaniemi Oy) ja **199175 B014317** (Etec Automation Oy): "Vastaavaa tilausriviä ei löytynyt". Rekisterin työnantaja ja
`bill_to_cus` vaihtuivat 17.11.2026 (lastmodified; systemnote ei näytä muutosta, ks. muisti *systemnote custom-record filter is unreliable*), mutta sopimusrivit ovat yhä vanhalla
(Luxury Winter Oy 136547 / Rejlers Finland Oy 1785, joulukuu laskutettu). Käyttäjä 1.12.: siirto tehtiin Hubissa, asiakaspalvelu ei luonut CR:ää. **Raportointi uudelle on oikein, status väärä.**
**Päätös (käyttäjä): marraskuun siirto, Siirto TA (tyyppi 1).** Paketti Serres-mallin mukaan (CR 7646–7648):

| CR | Tyyppi | start | end | end_date_of_old_sub | official_end | next_billto | Huom. |
|---|---|---|---|---|---|---|---|
| Siirto | 1 | 01.01.2027 | rekisterin loppu (B007284 31.01.2029, B014317 31.01.2028) | 31.12.2026 | 31.10.2026 | uusi | official_end+1 siirtää RI-työnantajan 1.11.:sta |
| Hyvitys | 11 | 01.11.2026 | 31.12.2026 | – | – | vanha | hubspot-id = vanha sopimus |
| Jälkiveloitus | 7 | 01.11.2026 | 31.12.2026 | – | **tyhjä** | uusi | tyhjä official_end: `handler_jalki.js:153` ei siirrä rekisterin `subsc_end_date`a |

**Järjestys (käyttäjä 1.12., korvaa aiemman):** samanlaisia Warningeja voi tulla lisää, joten odotetaan **1452 ja 1453** loppuun. Sitten Warning-rivit **jaetaan koreihin syyn mukaan ja korjataan kori kerrallaan** (ei yleistetä).
**Kori A (tämä vaihe):** Hubi-siirto ilman CR:ää (rekisterin työnantaja ≠ sopimusrivin asiakas, ei siirto-CR:ää): uudelle Active/New, vanhalle Ended 1.12. (marraskuu raportoitiin vanhalle Active). Käyttäjän mukaan ainakin Pääovi Oy kuuluu tähän. Muut korit määritellään erikseen.
Kori A tähän mennessä: 194337 B007284 (Luxury Winter → Luxury Rovaniemi), 199175 B014317 (Rejlers → Etec Automation), 200486 B016165 (Isännöitsijätoimisto Fallenius → Pääovi Oy).
**Kori A2: siirto-CR on, mutta rekisteri vaihtui ennen siirron voimaantuloa (toisin päin kuin A).** 214248 **B035361**: CR 7833 (tyyppi 1 Siirto TA, Done 9.11., `start_date` 1.1.2027,
`official_end` ja `end_date_of_old_sub` 31.12.2026) Ram-Air Service Oy (3672) → Stalatube Oy (504). Rekisterin työnantaja on jo Stalatube, mutta joulukuu laskutettu Ram-Airille (sopimusrivi 31.12.2026 asti)
ja siirtopari on oikein 1.1.2027:llä (189212 Ended Ram-Air, 189213 Active/New Stalatube). **Korjaus:** 214248 → Active (1), työnantaja 3672 Ram-Air Service Oy, nimi `Ram-Air Service Oy_B035361_2026-12`, **`tax_exemption` T ja `cost_center_code` "-"** (kuten marraskuun rivi 179218).
UI:n System Notes (käyttäjä 1.12.): *Staria Integration user, REST Web Services, 9.11.2026 08:40*: EMPLOYER ja Bill-to Ram-Air → Stalatube, FORMER BIKE CONTRACT ID S2173026586 → S9190954933314,
**VEROVAPAA T → F, ENDUSER COST CENTER tyhjennetty**. Siksi joulukuun rivillä on tax F ja kustannuspaikka tyhjä. Tammikuun Ended-rivillä 189212 (Ram-Air) on myös tax F → korjattava tammikuussa (T).
**Verovapaussääntö (käyttäjä 1.12.):** verovapaus säilyy, kun työnantaja ei vaihdu; Siirto TA (työnantajan vaihto, ei konserni) menettää verovapauden aina. Konsernisiirrossa se säilyy.
→ Vanhan työnantajan rivit (Active/Ended) pitävät vanhan arvon; uuden työnantajan rivit Siirto TA:ssa F. Koskee korien A ja A2 korjauksia.
Samassa historiassa: *1.12.2026 03:21, -System-, Script (Map/Reduce)*: *Current subscription admin fee (net)* 11,95 → 15,94, eli jokin M/R kirjoitti rekisteriin 1452:n ajon aikana (skripti selvittämättä).
Laajuus tarkistettu: kaikista 23 tammikuussa voimaan tulevasta siirrosta (ilman joulukuun 7+11) vain tällä tyypin 1 CR:llä rekisteri on jo vaihtunut; 22 tyypin 9 CR:ää pitää rekisterin vanhalla ja joulukuun rivi on vanhalle Active (oikein).
**Syy (käyttäjä 1.12., UI:n System Notes):** Hubi päivitti rekisterin `employer` ja `bill_to_cus` 9.11.2026, kun siirto valmistui Hubissa; CR 7833 taas asettaa siirron alkamaan 1.1.2027.
Hubi ja CR käyttävät siis eri päivää. (SuiteQL:n `systemnote` ei näytä näitä muutoksia, vain 3.11. CSV-rivit; ks. muisti *systemnote custom-record filter is unreliable*.) Sama Hubi-mekanismi kuin korissa A, mutta CR on olemassa ja sen päivä on myöhempi.
Tammikuun asia: Hubin suora rekisteripäivitys ohittaa CR:n voimaantulopäivän → raportointi seuraa Hubia, laskutus CR:ää.
**Kori B: välikuukausien katkos.** 208220 **B027115** (Esperi Care Oy): ei aktiivista vuokrariviä (kaikki rivit tilassa 2, viimeinen päättyi 31.10.2026), välikuukausi-CR:t 1380, 1498 (tyyppi 3) ja hyvitys 6737 (lokakuu).
Marraskuun rivi oli Warning, jonka käyttäjä vaihtoi käsin Pausediksi. Rekisteri Active, loppu 30.4.2027. Paylink-maksupyyntöjä työntekijälle on lokakuuhun asti (viimeinen 1.–31.10.2026, maksettu); **marras- ja joulukuulle ei ole maksupyyntöä eikä CR:ää** → selvitettävä, onko tauko jatkunut vai jäikö laskutus pois (asiakaspalvelu). Ehdotettu korjaus kuten marraskuussa: Warning → Paused (3). Kaikki ennen G6/1451. **Puuttuvat CR:t luodaan CSV-importilla myöhemmin 1.12.**, CSV:n (1451) jälkeen.
Huomioi CR:ien käsittelyssä: tyypin 1 UE luo siirtoparin seuraavan kuun 1. päivälle (1.1.2027); koska joulukuu on jo raportoitu uudelle, tammikuun pari on ylimääräinen ja asetetaan Deleted.
`ri_update`a ei ajeta Warning-korjauksen jälkeen uudelleen (`employerFieldCheck` kääntäisi käsin korjatut takaisin Warningiksi, 4.3).

### Korjausimportit `imports/2026-12-01-warning-korjaukset/` (valmisteltu 1.12. ~06, ei ajettu)

Kaikki `customrecord_gbb_monthly_reporting_item`, päivät `DD.MM.YYYY`. Apusarakkeita (`pyora`, `kori`) ei mapata. Sarakejoukot on erotettu, ettei tyhjä solu tyhjennä kenttää.

| Tiedosto | Tyyppi | Rivejä | `SUM(internal_id)` | Mitä |
|---|---|---|---|---|
| `07-tila-korit-b-ja-c.csv` | UPDATE | 4 | 776 426 | 208220 B027115 → Paused (3); 189498, 189499, 189209 → Deleted (6) |
| `08-kori-a-active-new.csv` | UPDATE | 3 | 593 998 | 194337, 199175, 200486 → Active/New (2), alku 01.11.2026, vuokra 79,6812749 (oli 0), verovapaa F, huomio *"Sopimus alkanut takautuvasti…"* (Serres-malli 188803), loki |
| `09-kori-a2-ram-air.csv` | UPDATE | 1 | 214 248 | 214248 → Active (1), työnantaja 3672, nimi `Ram-Air Service Oy_B035361_2026-12`, verovapaa T, kustannuspaikka "-", loki |
| `10-kori-a-ended-vanha-tyonantaja-ADD.csv` | **ADD** | 3 | – | Ended (4) 1.12. vanhalle: Luxury Winter 136547, Rejlers 1785 (kp 6620, hlönro 22241), Fallenius 607; alku marraskuun riviltä, loppu 31.10.2026, verovapaa T, `can_be_updated` F, huomio *"Sopimus on päättynyt kesken vuokrakauden…"* (Serres-malli 188802) |
| `11-vaihe-4c-maksamaton-lunastus.csv` | UPDATE | 10 | 2 061 511 | 10 pyörän joulukuun Active-rivi: huomio *"Lunastusmaksua ei ole maksettu, sopimus jatkuu normaalisti."* (rivit olivat ilman huomiota) |

**07–11 ajettu 1.12. (käyttäjä), todennettu:** Warning 0; korin A pyörillä pari (Ended vanha loppu 31.10., Active/New uusi alku 1.11., vuokra 79,68); A2 Active Ram-Air, tax T; B Paused; C yksi Ended per pyörä; 4c 10/10 huomiolla.
Tilat 1.12.: Active 30 972, Active/New 59, Paused 31, Ended 1 103, Warning 0, Deleted 10.
**G6-tarkistuslista 1.12. (todennettu):** kohta 1: 0; 2: 0; 3: 3 (tunnetut ProMet, T2); 4: 0 Warningia; 6: 0 tuplaa; T28: 0; T29: 0; B010533: Ended 196537 (oikein).
**T99 (RI-vuokra < rekisterin vuokra):** 11 riviä. 10 on **Hanza Mechanics Heinävesi Oy** -siirtopaketin Active/New-rivejä (CR:t 8168–8209, luotu 24.11.), vuokra peritty tynkäriviltä (7,71–59,83 €)
→ **`12-t99-hanza-vuokra.csv`** (UPDATE, 10 riviä, `SUM(internal_id)` 1 907 213, `custrecord_gbb_ri_lease_fee_vat0` = rekisterin vuokra). B036939 Saramachine 59,76 €: sopimusrivin hinta 717,13 €/v = 59,76 €/kk, sama syyskuusta → oikein, rekisterin 79,68 € poikkeaa.
**12 ajettu 1.12. (käyttäjä), todennettu:** T99-kysely jättää vain B036939 (oikein). **G6 ok → 1451.**
Jälkitarkistus: Warning-rivejä 1.12. = 0; korin C pyörillä yksi Ended-rivi; korin A pyörillä pari (Ended vanha + Active/New uusi); 10 riviä huomiolla. **ri_updatea ei ajeta enää** (4.3). Sitten G6 → 1451.

## Vaihe 4b — Paylink-loppulunastustilausten hyvitys jälkiveloituskuukaudesta (määritelty 1.12.2026)

Automatisoi ADR 0012:n käsityön (asiakaspalvelu muokkasi avoimen tilauksen summaa käsin). Jokainen laskutettu jälkiveloituskuukausi kattaa
kiinteät 80,00 € brutto (ADR 0012 k. 5), joten sama summa vähennetään avoimelta loppulunastustilaukselta. Voidaan ajaa vaiheen 4 aikana.

**Joukko:** pyörä, jolla joulukuun tyypin 7 *pidennys – jälkiveloitus* CR (1437, `start_date` 1.12.2026) on **Done ja lasku on luotu**
(`automation_logs` `Invoice … created`), eikä laskua ole hyvitetty. Ei Pending-, Error- tai Cancelled-CR:iä.
**Tilaus:** `customrecord_payment_requests` → `custrecord_pl_order_id` (pyörä `custrecord_pl_ns_bike_id`, tuote *Työsuhdepyörän loppulunastus*). Tila luetaan Paylinkin API:sta ennen muutosta.

**Toimenpide tilauksen bruttosumman (ilman uutta hyvitystä) mukaan:**
- **> 80,00 €:** lisätään rivi **`Hyvitys 12/2026`**, −80,00 € brutto (ALV 25,5 %). Rivi lisätään **viimeiseksi**: `items[0]` (lunastusrivi) ohjaa paylink-order-trackingin `product_name`a ja prosessorin reititystä (T111 A).
- **≤ 80,00 €:** **tilaus poistetaan**, jotta käyttäjä ei maksa sitä. Peruste: laskutettu jälkiveloituskuukausi kattaa summan (status-sync kirjaa tavan 2).
- **Erikoistapaukset eivät muutu**, vaan ne menevät **erilliseen läpikäyntiraporttiin**: maksettu tilaus, tilauksella jo hyvitysrivi tältä kuulta, pyörä saanut hyvityksen jo aiempana kuukautena, tilausta ei löydy, useampi avoin tilaus, tilaus ei ole loppulunastus.

**Toteutus:** Node-skripti tämän repon `tools/`-kansioon (päätös 1.12.), Paylink API -avain `PAYLINK_API_KEY` luetaan paikallaan `../cf-gbb-tools/.dev.vars`:sta kuten muut työkalut.
Koodin kirjoittaa aliagentti (pääistunto ei koodaa). Oletuksena kuivaharjoitus; muutokset vain erillisellä lipulla.

**Testi ennen tuotantoa:** luo testitilaus API:lla (1479:n payload-muoto, kuten T111:n tilaus 55232), lisää hyvitysrivi jo luodulle tilaukselle, tarkista summa, rivijärjestys ja maksusivu,
ja testaa poisto. Poista testitilaus. **Tiedetty riski (T111, 17.11.):** Paylink estää poiston 24 h sen jälkeen, kun maksusivulla on käyty → poisto voi epäonnistua, ja silloin status on *virhe* ja tilaus käsitellään käsin.

**Raportti** (CSV + yhteenveto, jokaisesta käsitellystä pyörästä): pyörä, CR, lasku, Paylink-tilauksen id ja numero, alkuperäinen bruttosumma, uusi summa, **status `muutettu` / `poistettu` / `virhe`** ja virheen syy (API-vastaus).
Erillinen läpikäyntiraportti erikoistapauksille (syy ja tilauksen tila).

**Avoimet riskit (päätelty, ei todennettu):** T111:n Paytrail-varapolku yhdistää rivien nimet, joten kolmirivinen tilaus voi mennä prosessorissa Erroriin, jos maksu tulee Paytrailin kautta. Paylinkin API:n tuki rivien lisäämiselle olemassa olevaan tilaukseen on testin asia.

| Askel | Mitä | Valmis kun |
|---|---|---|
**Tila 1.12. ~06:00 (aliagentti, PM todensi testit ja raportit):** `tools/paylink-hyvitys.mjs` + `tools/paylink-hyvitys.test.mjs` (6/6 ok). Ajot: kuivaharjoitus `node tools/paylink-hyvitys.mjs [--month YYYY-MM] [--bike B…]`, oikea ajo `--apply`, testi `--test --email <osoite>`.
Kuivaharjoitus 2026-12 (332 CR:ää, `imports/2026-12-01-paylink-hyvitys/`): **muutettaisiin 260, poistettaisiin 70, virhe 0**; läpikäynti 2: **B031964** (CR 8550, `link_sent` T mutta ei payment requestia) ja **B003047** (CR 8584, kaksi avointa tilausta 351160 ja 340722, molemmat 2.10.).
**Avoin päätös:** 3 tilausta jää yli 80 €:n rajan mutta alle Paylinkin 0,65 €:n minimin: B030931 80,64 → 0,64; B008451 ja B012186 80,01 → 0,01 (PUT todennäköisesti hylätään). **Päätös (käyttäjä 1.12.): poisto, kun brutto < 80,65 € (uusi summa jäisi alle 0,65 €)** → nämä 3 poistetaan.
**Päivitys ~07 (raja 80,65 € + täysi raportti, testit 7/7, PM todensi):** kuivaharjoitus **muutettaisiin 257 (hyvitykset 20 560,00 €), poistettaisiin 73 (arvo 3 693,40 €), ohitettaisiin 2, virhe 0**.
Raportit kertyvät päivän kansioon (`raportti.csv` kaikki pyörät + peruste, `lapikaynti.csv`, `yhteenveto.md` ilman henkilötietoja); `--apply` kirjoittaa rivin heti jokaisen pyörän jälkeen.
**Aiempien kuukausien kattavuus tarkistettu (PM):** tilauksen nykyinen summa = 1437:n maksettava brutto − 80 € × aiemmat laskutetut pidennyskuukaudet kaikilla 331 tilauksella (0 prev: 232, 1 prev: 85, 2 prev: 14; poikkeamia 0, toleranssi 1,50 €). Asiakaspalvelu on siis vähentänyt aiemmat kuukaudet käsin; joulukuun −80 € ei tuplaa.
**`--test` ajettu 1.12. (käyttäjä), kaikki OK:** testitilaus 372382 (5503) 250,00 € → hyvitysrivi lisätty, summa 170,00 €, rivijärjestys säilyi (lunastus | Hyvitys −50 | Hyvitys 12/2026 −80),
hyvitysrivin netto −63,75 € / ALV −16,25 €, uusinta-ajo tunnisti rivin, DELETE 204 ja GET 404. **Todennettu: PUT korvaa `items`-listan; poisto toimii.** Testitilaus poistettu.
**`--apply` ajettu 1.12. ~06:10 (käyttäjä), PM todensi raportista:** muutettu **257** (PUT 200 + uudelleenluku ok, hyvitykset 20 560,00 €), poistettu **73** (DELETE 204 + GET 404, arvo 3 693,40 €), virhe **0**, ohitettu 2.
**Avoimet käsin:** B003047 (CR 8584, kaksi avointa tilausta 351160 ja 340722, luotu 2.10.: toinen poistettava ja −80 € lisättävä jäljelle jäävään) ja B031964 (CR 8550, `link_sent` T, ei Payment requestia: tilaus etsittävä Paylinkistä tai luotava).
Aiemmin todentamatta (nyt ratkaistu yllä): korvaako PUT `items`-listan; 24 h:n poistoesto ei ole virallisessa dokumentaatiossa. 1479:n huoltohyvitysrivin otsikko tuotannossa on pelkkä **"Hyvitys"**; kuukausirivi tunnistetaan `^Hyvitys \d{2}/\d{4}$`.

| 4b.1 | Skripti + testi (aliagentti, tämän repon `tools/`) | testitilaus: hyvitysrivi lisätty, summa oikein, poisto toimii; testitilaus poistettu |
| 4b.2 | Kuivaharjoitus G3:n jälkeen | joukko = Done-CR:t, joilla on lasku; raportit tarkistettu |
| 4b.3 | Tuotantoajo | raportti: jokaisella pyörällä status; `virhe`-rivit ja läpikäyntiraportti käsitelty |

## Vaihe 5 — warning-rivien ja eheyden tarkistus

Aja `queries/kuukausiajo-tarkistuslista.md` kohdat 1, 2, 3, 4, 6, 7 ja § *1.12.2026: erityistarkistukset* (T99, B010533), `<D>` = `2026-12-01`. Lisäksi:

- **Pidennetyt pyörät:** jokaisella 1437:n CR:llä on joulukuun RI-rivi (Active, päättymispäivä 31.12.) ja huomio.
- **Warning-rivit:** jokainen rivi tilassa 5 selvitetään (ADR 0020). **Warning pidättää koko työnantajan CSV:stä (D8).**
- **B010533 (T34):** Ended-rivi, ei Active-riviä. **B036718 (T114)** ja Serres-pyörät (T94/T99): rivit kunnossa.
- Sallittu: Testi Yritys Oy (B017530).

**G6 (kova portti):** nolla estävää Warning-riviä. Korjaa käsin, aja kysely uudelleen. Vain sen jälkeen CSV.

## Vaihe 6 — CSV (1451)

Odotus: `warningRows=0 | blockedEmployers=0` (muuten vain tunnettu testi), `filesWritten=3 stageErrors=0` (1.11.: `totalRIs=33263`, kansio 33842).

**Tulos 1.12. (todennettu):** 1451 ajoi ~05:49–05:53 Helsinki, `reportingDate=2026-12-01`, `warningRows=0 | blockedEmployers=0` ("nothing withheld"), `totalRIs=32165`, `filesWritten=3 stageErrors=0`, kansio 33842:
`Kaikki_aktiiviset_Netsuitesta_2026-12-01_05-53.csv` (559347), `Kaikki_paattyneet_ja_tauotetut_Netsuitesta_2026-12-01_05-53.csv` (559348), `Kaikki_uudet_Netsuitesta_2026-12-01_05-53.csv` (559349).
totalRIs = joulukuun ei-poistetut rivit (30 972 + 59 + 31 + 1 103). 1.11.: 33 263.

## Vaihe 7 — loppuvarmistus

**1.12.:** pidennetyt pyörät todennettu RI-riveiltä (CSV muodostetaan niistä): 332/332 Active, loppu 31.12.2026, huomio "30.11.2026 → 31.12.2026 … lunastus on myöhässä"; otanta B018153, B036115, B005976. CSV-tiedostoja ei luettu suoraan.

- [ ] CSV-rivimäärät samaa suuruusluokkaa kuin 1.11. (33 263 RI:tä)
- [ ] Otanta 5 pidennetystä pyörästä: CSV-rivillä päättymispäivä 31.12.2026 ja huomio
- [ ] Päivitä `docs/lunastus-tilanne.md`, T108 ja T114 `TASKS.md`:ssä, siirrä valmiit arkistoon
- [ ] Kirjaa opit tähän ja `queries/kuukausiajo-tarkistuslista.md`:hen (uusi järjestys pysyväksi, jos D1 hyväksytään)

---

## Päätösloki

| Pvm | Päätös | Kuka |
|---|---|---|
| 30.11.2026 | Projekti perustettu. Uusi ajojärjestys: pidennys → CR → ri_creation → ri_update → warning → CSV | käyttäjä |
| 1.12.2026 | 99 pyörän marraskuun puuttuvaa C4-huomiota ei korjata (johtuu marraskuun ajojärjestyksestä); selitys asiakaspalvelulle vaiheessa 3 | käyttäjä |
| 1.12.2026 | D1 muutettu: B:n kaksivaiheinen korjaus (tammikuun rivit Deleted + huomio-import 1453:n jälkeen) korvataan **yhdellä importilla ennen 1452:ta**: pidennys-CR:ien UE-rivit 1.1.2027 → 1.12.2026 (Active, loppu 31.12., C4+C3-huomio valmiina); 1452 ohittaa pyörän (`active_already_exists_continuing`, päätelty). Samassa importissa nimen `_2027-01` → `_2026-12` | käyttäjä |
| 1.12.2026 | Vaihe 4c lisätty: Karrin listan 12 maksamatonta keskenkauden lunastusta saavat joulukuun RI-riville huomion "Lunastusmaksua ei ole maksettu, sopimus jatkuu normaalisti."; Karrin tarkistus riittää | käyttäjä |
| 1.12.2026 | Vaihe 4b: poistoraja tarkennettu brutto < 80,65 € (Paylinkin 0,65 € minimi), jotta hyvityksen jälkeen ei jää alle minimin tilausta | käyttäjä |
| 1.12.2026 | Vaihe 4b lisätty: Paylink-tilaukselle `Hyvitys`-rivi −80 € brutto jälkiveloituskuukaudesta, tilaus ≤ 80 € poistetaan, erikoistapaukset erilliseen raporttiin, skripti tämän repon `tools/`-kansioon, laukaisu vasta laskun luonnin jälkeen | käyttäjä |
| 30.11.2026 | D1 (UE kirjoittaa 1.1.2027:lle): **B, käsikorjaus**. Ei koodimuutosta; tammikuun UE-rivit Deleted, huomiot joulukuun riveille CSV-importilla ennen 1451:tä | käyttäjä |

## Lähteet

[`queries/kuukausiajo-tarkistuslista.md`](../queries/kuukausiajo-tarkistuslista.md), `netsuite-subscription-extension/README.md`, [ADR 0019](adr/0019-extension-2-ei-kiinnikurontaa.md), [ADR 0020](adr/0020-kuukausiraportointiin-vaikuttavat-tiedot.md), [`lunastus-tilanne.md`](lunastus-tilanne.md). Luvut 30.11.2026 SuiteQL:stä ja koodista; "luettu koodista" ei ole ajettu.

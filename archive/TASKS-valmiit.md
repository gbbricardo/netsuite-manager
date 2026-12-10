# TASKS-arkisto — valmiit ja päättyneet tehtävät

> [!NOTE]
> **Historiaa, ei avoimia tehtäviä.** Avoimet tehtävät ovat [`TASKS.md`](../TASKS.md):ssä. Tähän on siirretty
> 9.11.2026 kaikki `[x]`-tehtävät ja päättyneet lokiosiot (tilannekatsaus 9.10., kuukausiajo 1.11.,
> päätökset P1–P3, 28.09. pyöräkohtaiset päätökset) sellaisinaan, alkuperäisessä järjestyksessä.
> Kaksi asiaa **kopioitiin** (ei vain siirretty): B046508 ja V7–V8, molemmat suljettu 4.12.2026 (ks. alla).
> T73:n SR2-lokiote **ei** ole täällä, koska se kuuluu avoimen T73:n alle TASKS.md:ssä. Tehtävien "valmis"-tila on kirjauksen hetken tila: tarkista
> NetSuitesta, ennen kuin nojaat siihen. Rivit, joissa lukee "T61 ajo 10.11." tms., ovat ajan tasalla vain 9.10.

## 10.12.2026 — T144 ja T145 valmiit

**Todiste:** 1480:n ensimmäinen ajo latausten jälkeen, 10.12. klo 00.31 Helsinkiä (`scriptnote`, loki 9.12. 14:31–14:35).
Valintarivi: `gbb_lunastus_lib=1.3.0`, `valittu=M:24,V:370,O:0,J:216,S:18,I:3925`. `run complete`: `kirjoitettu=24`, `tapa1=8`, `tapa_oomi=0`,
`tapa9=0 tapa9to1=0`, `status2=8`, `ic_asetettu=8`, `virheet=0`. Lokissa ei ERROR-rivejä. Tavan 9 pyöriä rekisterissä 0, joten 0 on oikein.
Tavan 9 haaroja (2a ilman maksua, 1b vaihto 9 → 1, vaihe 4) ei ole vielä ajettu tuotannossa; ensimmäinen todiste tulee T148:n importin jälkeen (TASKS.md, T148).
Hyväksymiskriteerit on todennettu PR-katselmoinnissa ja yksikkötesteissä, ei NetSuitessa.

### [x] T144 — Kirjasto: tapa 9 `term_end_unpaid` (netsuite-subscrption-cr-scripts, `gbb-lib/gbb_lunastus_lib.js`) — **valmis 10.12.2026**

**Päätös 9.12.2026:** [ADR 0009](../docs/adr/0009-kauden-lopun-lunastus.md) k. 6 b, CONTEXT § *Päättynyt maksamatta*. Listan arvo 9 todennettu NetSuitessa 9.12.
Hyväksymiskriteerit (toteutettu PR #20:ssä, testit 155/155):
- [x] `SELVITYSTAPA.TERM_END_UNPAID = 9`. Ei lisätä `MAKSUTTOMAT_SELVITYSTAVAT`-listaan.
- [x] `tunnistuspaiva` palauttaa päivän, kun velvoitteet on hoidettu **tai** tapa on 9 (nyt `:364` vaatii hoidettu).
- [x] `onkoVelvoitteetHoidettu` = epätosi, kun tapa 9 eikä `liab_settled_at`:ia eikä `paid_at`:ia; tosi, kun tapa 9 ja `paid_at`.
- [x] `kohdestatus(9)` = 2 (nykyinen oletushaara).
- [x] Testit edellisille; tavat 1–8 ennallaan. `VERSION` nousee.
- [x] Ladataan ennen T145:tä (1480 käyttää kirjastoa). Kirjasto 14:44, 1480 15:42 9.12.
- [x] 9.12. Toteutettu ja katselmoitu (kehitys 2 kierrosta, dokumentaatio 3), testit 155/155. PR [#20](https://github.com/GobybikeFinland/netsuite-subscrption-cr-scripts/pull/20) auki, commit `d49c30d`. 9.12.: tavan 9 pyöriä 0, joten lataus ei käännä yhtään statusta.
- [x] 9.12. PR #20 yhdistetty, paikallinen `main` = origin (`6327442`).
- [x] 9.12. 14:44 ladattu File Cabinetiin (`/SuiteScripts/gbb-lib/gbb_lunastus_lib.js`, tiedosto 470259). Koko 22 849 tavua = repon `main` (LF, versio 1.3.0); vanha 21 949. Sisältöä ei luettu NetSuitesta.
- [x] 10.12. Tarkistettu 1480-ajon lokista (`scriptnote`): `gbb_lunastus_lib=1.3.0`.

### [x] T145 — 1480: tapa 9 OOMI-haaraan, vaihto 9 → 1 ja IC-vaihe (netsuite-bike-redemption-status-sync-rss2) — **valmis 10.12.2026**

**Päätös 9.12.2026:** ADR 0009 k. 6 b, ADR 0015 k. 12 poikkeus. Vaatii T144:n.
Hyväksymiskriteerit (`gbb_rss2_paatos.js`, `gbb_mr_redemption_sync2.js`; toteutettu PR #7:ssä, testit 75/75):
- [x] Vaihe 2a: OOMI, tapa tyhjä, status 1, kauden loppu → `paid_at` täytetty: tapa 1 ja `liab_settled_at` = tunnistuspäivä (ennallaan); `paid_at` tyhjä: **tapa 9, `liab_settled_at` tyhjä**.
- [x] Tapa 9 ja `paid_at` täytetty (myös samassa ajossa vaiheessa 1 kirjoitettu), millä tahansa statuksella → tapa 1 ja `liab_settled_at` = `paid_at`.
- [x] Valintaan tapa 9 -pyörät, joilla `paid_at` on jo täytetty (keskeytynyt vaihto korjaantuu). Nykyinen valinta 1 (`:286-291`) kattaa jo `paid_at` tyhjä + maksutodiste.
- [x] Vaihe 4: tapa 9 käsitellään kuin tyhjä tapa → IC-päivä ja -hinta tyhjennetään, ellei `ic_redemption_done` = T. Valinta (`:317-319`) ottaa tapa 9 -pyörät, joilla IC-päivä on.
- [x] Vaihe 2b ei koske tapaa 9. Vaihe 3 ennallaan (vain eteenpäin).
- [x] Testit: tapa 9 ilman maksua → status 2, ei IC:tä; myöhästynyt maksu status 2 -pyörällä → tapa 1, `liab_settled_at` = maksupäivä, IC-päivä = `LAST_DAY(päättymisajankohta)`; OOMI maksettu → ennallaan; tapa 9 + IC-päivä → tyhjennys.
- [x] 9.12. Toteutettu ja katselmoitu (kehitys 2 kierrosta, dokumentaatio 2), testit 75/75. Uusi vaihe 1b (9 → 1), 2a haarautuu maksun mukaan, vaihe 4 ohittaa tavan 9, valinta M laajennettu. PR [#7](https://github.com/GobybikeFinland/netsuite-bike-redemption-status-sync/pull/7), commit `08c3f45`. Valinnan M SQL ajettu NetSuitessa lukukyselynä 9.12.: kelpaa, 1 osuma.
- [x] 9.12. PR #7 yhdistetty (squash), paikallinen `master` = origin (`22e7edf`).
- [x] 9.12. 15:42 ladattu File Cabinetiin (`/SuiteScripts/gbb-redemption-sync-2/`): `gbb_mr_redemption_sync2.js` 31 044 tavua (tiedosto 499674), `gbb_rss2_paatos.js` 26 103 tavua (499675) = repon `master` (LF). Sisältöä ei luettu NetSuitesta.
- [x] 10.12. Tarkistettu 1480-ajon `run complete` -rivillä (`scriptnote`): `tapa9=0 tapa9to1=0`, `virheet=0` (uusia ei ollut, 0 on oikein).
- [x] 9.12. Vanhentuneet: 1440:n kolme dokumenttia poistetaan ja linkit korjataan, PR [#8](https://github.com/GobybikeFinland/netsuite-bike-redemption-status-sync/pull/8) auki (`795b225`). `docs/superpowers/` jää (1458:n selvitys, 1458 tuotannossa).

## 9.12.2026 — T108 suljettu

### [x] T108 — Extension 2.0 (1437): ota ajastus käyttöön tai päätä sen siirto joulukuulle — **suljettu 9.12.2026 käyttäjän päätöksellä**

**Tulos:** käyttäjä päätti 9.12.2026, ettei toistuvaa ajoa tehdä. Alkuperäinen ajastuksen asettamisen
valmistumisehto poistuu tällä päätöksellä. Joulukuun ajo ei jäänyt väliin: se tehtiin käsin 1.12.2026
deploymentilla `customdeploy_gbb_sub_extension`, `dry_run = F`, `bike_id` tyhjä, noin klo 01.24 Helsingissä
(lokissa 30.11. noin 15.24). Summary: 332 ehdokasta, 332 luotua CR:ää, virheet ja muut virhelaskurit 0.
Jälkitarkistus G3: 332/332 CR:ää Done, yksi lasku per pyörä, tuplia 0, `subsc_end_date` 31.12.2026.
Lähde: [kuukausiajoprojektin ajoloki ja G3](../docs/kuukausiajo-2026-12-projekti.md), kirjattu ja todennettu 1.12.
9.12. tuore lokitarkistus epäonnistui MCP-yhteysvirheeseen; deploymentin ajastustilaa tai vanhojen parametrien
poistoa ei varmennettu uudelleen eikä NetSuite-asetuksia muutettu tässä istunnossa.

**Alkuperäinen tehtävä (historia):**
Skripti ajaa kerran kuussa tuotantokirjoituksilla. Tuotantodeploymentin `customdeploy_gbb_sub_extension` ajastus **ei ole päällä** (käyttäjä 10.11.2026).
Marraskuun kohortti ajettiin 4.11. (T61, arkistossa). Ajastus on päättämättä: Monthly, päivä 10, klo 03:00, tai ajastuksen siirto joulukuulle.
- [x] Päätä ajastus. — 9.12.2026: toistuvaa ajoa ei tehdä.
- [x] Aseta ajastus UI:ssa ja tarkista, että parametrit ovat tyhjät ja neljä vanhaa parametria on poistettu (SuiteQL ei näytä kumpaakaan).
  — Ajastuksen asettaminen peruttu käyttäjän päätöksellä 9.12.; tuotantoajon `dry_run = F` ja tyhjä `bike_id`
  kirjattu 1.12. projektissa. Vanhojen parametrien poistoa ei tässä todennettu; sitä ei pidetä sulkemisen ehtona,
  koska toistuvaa ajoa ei oteta käyttöön ja joulukuun tuotantoajo onnistui.

**Alkuperäinen valmistumisehto:** ajastus on päätetty ja asetettu, ja sen ajo näkyy `scriptnote`ssa
(`scripttype = 1437`) summary-rivinä. Eräpäivä 30.11.2026, ettei joulukuun ajo jää väliin.
**Sulkemisperuste:** ajastusvaatimus peruttu 9.12. käyttäjän päätöksellä, joulukuun käsiajo ja tulos dokumentoitu 1.12.

## Tehtävä-ID-hakemisto (valmiit)

| ID | Otsikko |
|---|---|
| T145 | 1480: tapa 9 OOMI-haaraan, vaihto 9 → 1 ja IC-vaihe — **valmis 10.12.2026 (rss2 PR #7, 1480-ajo 10.12.: `tapa9=0 tapa9to1=0`, virheet 0; haaroja ei vielä ajettu, todiste T148:ssa)** |
| T144 | Kirjasto: tapa 9 `term_end_unpaid` — **valmis 10.12.2026 (cr-scripts PR #20, 1480-ajo 10.12.: `gbb_lunastus_lib=1.3.0`)** |
| T108 | Extension 2.0 (1437): joulukuun käsiajo tehty 1.12.; toistuvaa ajoa ei tehdä — **suljettu 9.12.2026 käyttäjän päätöksellä** |
| T75 | cr-scripts: jälkiveloituksessa osarivi ohitetaan rivien ulkopuolella, hinnat sentin tarkkuudella — **valmis 7.12.2026 (PR #18, 16 635 osariviä merkitty)** |
| T70 | monthly-reportingin sääntödokumentit: ensisijainen lähde on netsuite-manager — **korvattu 4.12.2026: `docs/rules` pysyy monthly-reportingin kehityskanavana, merkintää ei lisätä; jatko T134** |
| V7–V8 | OOMI-vuokrahintojen alihanke: juurisyy ja pienet siivottavat — **suljettu 4.12.2026: Fleet-raporttien tuplarivi todennettu, ryhmä A 206/206; alihanke valmis (V1–V9)** |
| B046508 | Lunastushinta 0 — onko hinta oikeasti 0 vai puuttuuko se — **suljettu 4.12.2026: hinta 0 on sopimuksen mukainen, tapa 4 oikein** |
| T111 | Huoltohyvitys käytetään lunastuksessa, Hyvitys-rivi Paylinkissä (ADR 0027) — **valmis 2.12.2026 (PR:t #8–#11, ext #3, rss2 #6, manager #4)** |
| T109 | Maksulinkki 1479: OOMI-pyörän huoltohyvitys aina 0 (ADR 0026) — **tehty 11.11.2026 (PR #4, ladattu File Cabinetiin)** |
| T51 | Lunastusten raportointiskriptin määrittely — **päätetty 10.11.2026: raportointi on netsuite-reporting-työkalu, erillistä raporttia ei tehdä (toteutus T100, T69, T106)** |
| T52 | 1479:n loki käsin jokaisen ajon jälkeen — **tehty 10.11.2026 (ML4 korvaa käsinluvun netsuite-reporting-työkalussa)** |
| T61 | Extension 2.0: jälkiveloitusskripti (1437) uudelleen — **tehty 10.11.2026 (ajettu 4.11., ajastus T108:ssa)** |
| T69 | KL2 ei näe työnantajan laskulla maksettua keskenkauden lunastusta — **tehty 11.11.2026 (PR #24, julkaistu; B046429:n CR auki)** |
| T62 | CR-käsittelijällä (1199) on kaksi ajastettua deploymenttia — **tehty 9.10.2026** |
| T63 | Päivitä `schemas/script-inventory.md` ja CLAUDE.md exportin mukaan — **tehty 9.10.2026** |
| T64 | Kysymykset muille tahoille (koottu 9.10.2026) — **kaikki vastattu 23.10.2026** |
| T87 | 18 jälkiveloitus-CR:ää Needs Review -tilassa, lasku jo luotu (30.10.) — **tehty 3.11.2026** |
| T93 | B027115: aktiivinen kausi ilman vuokrariviä 1.11.2026 alkaen — **ratkaistu 1.11.2026** |
| T94 | Serres Oy: siirtopaketti tehtävä takautuvasti — **tehty 3.11.2026** |
| T99 | Siirtopaketin joulukuun RI/New-rivit hinnoiteltiin tynkärivistä — **korjattu ja todennettu 4.11.2026** |
| T88 | B016922: maksettu loppulunastus ja kausi palautettu aktiiviseksi 31.1.2027 asti — **selvitetty ja kuitattu 5.11.2026** |
| T89 | B023943: vakuutuslunastuksen perumisen korvaavat rivit ovat passiivisia — **korjattu 1.11.2026** |
| T90 | B006288: sopimusrivit loppuvat 30.11.2026, vaikka kausi jatkuu 28.2.2027 — **korjattu 1.11.2026** |
| T92 | Sopimusrivit, joiden loppupäivä on ennen alkupäivää (4 pyörää) — **tehty ja todennettu 1.11.2026** |
| T72 | B033217: item 31 -pidennysrivin alkupäivä ja marraskuun tuplahallintamaksu — **tehty ja erittely korjattu 5.11.2026** |
| T74 | Selvitys: item 30 -rivi päättyy pyörän `subsc_end_date`:n jälkeen (7 774 pyörää) — **selvitetty 5.11.2026** |
| T78 | CR 7447 (B023726, marraskuun jälkiveloitus): seuraava 1199-ajo — **tehty 28.10.2026** |
| T66 | CR 7292 (B036379, keskenkauden lunastus 2C) käsittelyn tarkistus — **tehty 22.10.2026** |
| T68 | Metsä Boardin konsernisiirto 1.10.: lokakuun vähennys raportoitiin vanhalle työnantajalle — **hyväksytty 22.10.2026** |
| T67 | 20 pyörää: syyskuu raportoitu Active, päättymisestä ei tietoa työnantajalle — **tehty 22.10.2026** |
| T1 | Todenna S4:n statuskääntö — **tehty 25.09.2026** |
| T1c | D9: Fleet-päivä pois 15 pyörältä (käyttäjä ajaa, **ennen T1b:tä ja T8:aa**) — **tehty 9.10.2026** |
| T1b | S4b: syyskuussa päättyneet OOMI-pyörät (käyttäjä ajaa, viimeistään 29.09., T1c:n jälkeen) — **tehty 12.10.2026** |
| T2 | S2: IC-päivät CSV:llä — **vanhentunut 9.10.2026** |
| T1d | Q4: neljä pysähtynyttä sopimusta taloustiimille (vastaus ennen 30.09.) — **tehty 22.10.2026** |
| T3 | K4:n uusintatarkistus (B029495) — **tehty 9.10.2026** |
| T30 | Ajastuksen todennus — **tehty 12.10.2026** |
| T31 | Kuusi liian pientä maksulinkkiä (yhteensä noin 720 €, K) — **tehty 9.10.2026** |
| T32 | Neljä virheellistä tapa 3 -kirjausta (perimättä noin 598 €, K) — **tehty 9.10.2026** |
| T33 | Tapa 4 hinnasta 0 € — **tehty 9.10.2026** |
| T34 | NOT_PRICED: poikkeavat pyörät — **suljettu 23.10.2026** |
| T35 | Ohitetut pyörät, joilla on vanha SO (ei linkkiä eikä omistajaa) — **tehty 22.10.2026** |
| T36 | 64 jälkiveloituspyörää ilman huoltoa (NOT_PRICED joka päivä) — **vanhentunut 9.10.2026** |
| T37 | Skriptikorjaukset ennen 31.10. (omistava repo `netstuite-send-end-redemption-payment-link`) — **tehty 9.10.2026** |
| T38 | 215 maksettua linkkiä ilman `liab_settled_at`:ia (osa T26:ta) — **valmis 12.10.2026** |
| T14 | Kuukausiajo 1.10. ilman vääriä rivejä — **tehty 9.10.2026** |
| T27 | 1.10.2026: 162 sweepin kääntämää lokakuun pyörää raportoidaan Active ([lista](findings/2026-09-30-lokakuussa-paattyvat-162-sweep.md)) — **tehty 1.10.2026** |
| T28 | ri_update vaihe 1c: *Ended retrospectively* vertaa päättymispäivää eikä -kuuta — **todennettu 1.11.2026** ([löydös](findings/2026-10-01-turhat-ri-huomiot-kehitys.md) § Virhe 1) |
| T29 | Jälkiveloituksen teksti (C3 + C4) jää Ended-riville — **todennettu tuotannossa 5.11.2026** ([löydös](findings/2026-10-01-turhat-ri-huomiot-kehitys.md) § Virhe 2) |
| T21 | Rekisteri-id 41345: työnantaja rekisterissä ≠ sopimusrivit (ri_creation-Warning 1.10.) — **ratkennut 22.10.2026** |
| T22 | B026614: kaksi peräkkäistä siirtoa, lopputulos oikein (30.09.) |
| T25 | Verovapaus T siirron jälkeen: 31 rekisteriä ja 14 lokakuun RI-riviä ([löydös](findings/2026-09-30-verovapaus-siirroissa.md)) — **tehty 9.10.2026** |
| T24 | 1196 käsittelee saman pyörän CR:t ilman järjestystä — **siirretty 9.10.2026** |
| T23 | Kaksi muutosta samassa kuussa tuottaa tuplarivin (juurisyy, 8893) — **siirretty 9.10.2026** |
| T16 | B044504 ja B044271: asiakaspalvelun CR (lokakuu) — **tehty 22.10.2026** |
| T17 | Välikuukaudet sopimuksen loppuun: raportoinnin käsittely suunniteltava (B016051) — **tehty ja todennettu 5.11.2026** |
| T18 | OOMI RI-rivi fee 0: selvitä syy ([löydös](findings/2026-09-30-oomi-ri-rivi-fee-nolla.md)) — **tehty 9.10.2026** |
| T19 | Siivoa pyörärekisteristä vahinko- ja peruttujen tilausten tietueet — **tehty 22.10.2026** |
| T20 | B036939: kumpi hinta on oikea, 59,76 vai 79,68? — **tehty 22.10.2026** |
| T4 | S1c: maksujen poimintakysely uudelleen — **tehty 9.10.2026** |
| T15 | 95 status 2/3 -pyörää ilman `paid_at`:ia (erillinen tehtävä, päätetty 30.09.) — **suljettu 22.10.2026** |
| T5 | S3: täydentävä IC-CSV — **vanhentunut 9.10.2026** |
| T6 | Vanha status-sync pois ajastuksesta — **tehty 6.10.2026 (käyttäjä)** |
| T26 | Lokakuu: osan A viikkotarkistus CSV:llä, kunnes 2.0 on käytössä — **rauennut 21.10.2026** |
| T7 | `decided_at`-historia CSV:llä — **tehty 22.10.2026** |
| T8 | Poikkeuspäivät `subsc_end_date`:iin CSV:llä — **peruttu 21.10.2026 (tuoteomistaja)** |
| T9 | Staria-hyvitysskripti pois ajastuksesta — **tehty 9.10.2026** |
| T10 | 19 keskenkauden maksua ilman CR:ää, yksitellen — **siirretty 22.10.2026 cf-gbb-toolsin poikkeamaraporttiin** |
| T11 | Kirjasto: päättymisajankohta = `subsc_end_date` — **tehty ja todennettu kaikissa skripteissä 1.11.2026** |
| T12 | D9: 15 Fleet-päättynyttä Active-pyörää ilman selvitystapaa — **ratkaistu 25.09., ks. T1c** |
| T13 | Handlerin vaatimukset H1–H6 — **toteutettu, testattu ja tuotannossa todennettu 5.11.2026** |
| T54 | Rakenna ja ota käyttöön status-sync 2.0 (`netsuite-bike-redemption-status-sync`), **viimeistään 28.10.** — **tehty 12.10.2026** |
| T55 | Status-sync 2.0:n ensimmäisen ajastetun ajon tarkistus (pe 9.10.) — **tehty 12.10.2026** |
| T39 | Haun 797 ehdot (taloustiimi tai NetSuite-ylläpito) — **luettu 22.10.2026** |
| T40 | Status-sync 2.0: IC-vaihe ADR 0011:n mukaan — **yhdistetty T54:ään 7.10., suljettu 21.10.2026 (T54 valmis 12.10., T41 = 0)** |
| T41 | Käyttöönoton esiajo ja ensimmäinen ajo — **tehty 21.10.2026** |
| T42 | Päätettävä: laskurin varmistusajastus — **päätetty 7.10.2026: ei ajastusta** |
| T43 | 1479: ADR 0012:n lisäykset T37:ään (ennen 31.10.) — **valmis 13.10.2026** |
| T44 | Status-sync 2.0: tavan 2 kattavuus ADR 0012:n mukaan (K2) — **yhdistetty T54:ään 7.10., suljettu 21.10.2026 (PR #5 tuotannossa, T53 12/13)** |
| T45 | Avoimet loppulunastustilaukset tavoilla 2–4 perutaan — **päätetty 9.10.2026** |
| T46 | Tuleva: asiakaspalvelun raporttiskripti jälkiveloituspyörien avoimista tilauksista — **yhdistetty 9.10.2026** |
| T47 | Virheellisesti lähetetyt asiakaspalvelulle — **tehty 22.10.2026** |
| T48 | Haun 793 ehdot käyttöliittymästä — **luettu 22.10.2026** |
| T49 | Sokea piste: 176 ei-OOMI- ja 120 OOMI-pyörää ilman kauppakirjaa (N1, N5) — **korjattu ja modernisoitu 5.11.2026** |
| T50 | Kieltolippujen syyt (N7) ja tapa 8 -pyörät (N4) — **tehty 22.10.2026** |
| T58 | Oomin toukokuun 2026 laskujen tuloutuskausi (taloustiimi, ennen T59:n käyttöönottoa) — **suljettu 22.10.2026** |
| T59 | Lease fees check ADR 0016:n mukaan (omistava repo `netsuite-br-lease-fees-check`, erillinen istunto) — **tehty 22.10.2026 (T60 todennettu)** |
| T60 | Ensimmäisen ajon todennus T59:n jälkeen — **tehty 22.10.2026** |
| T65 | Puuttuvat ADR:t poikkeamaraportoinnin tarkistuksille (valmis 26.10.2026: ADR 0020–0023) |
| T53 | 14 jälkiveloituspyörää ilman loppulunastustilausta — **tehty 12.10.2026 (B010533 siirretty T34:ään)** |
| T79 | 1479: OOMI-pyörät maksulinkin piiriin — **tehty ja todennettu 1.11.2026** |
| T80 | `months_before` 1 → 2 — **tehty 4.11.2026: erä ajettu, 989 linkiä, 0 virhettä** |
| T81 | cf-gbb-tools: ML4 ja ML1 myös OOMI-pyörille, ML4:n `MONTHS_BEFORE` = 2 — **tehty 3.11.2026, todennettu 4.11.** |
| T82 | 17 marraskuun OOMI-pyörää: käsin tehty linkki ilman negatiivisen huoltosumman hyvitystä — **päätetty 1.11.2026** |
| T85 | ic-calculators: hankitun OOMI-pyörän poisto alkaa IC-kaupan päivästä — **tehty ja todennettu 29.10.2026** |
| T86 | ic-calculators: sama poistovirhe myös FAM-omaisuuserällisillä hankituilla OOMI-pyörillä — **tehty ja todennettu 30.10.2026** |
| P1 | D9: 15 Fleet-päättynyttä Active-pyörää ilman selvitystapaa — **päätetty 25.09.2026** |
| P2 | Neljä CR:ää, joiden `cr_created_date` on aiempi kuin CR:n todellinen luontihetki — **tehty 9.10.2026** |
| P3 | Staria-hyvitysskripti pois ajastuksesta nyt vai lokakuussa — **tehty 9.10.2026** |

---

# TASKS

Päivätyt työtehtävät. Tämä on **tehtävälista**: mitä tehdään ja milloin. Tilannekuva ja mittarit
ovat [`docs/lunastus-tilanne.md`](docs/lunastus-tilanne.md):ssä ja säännöt
[`docs/lunastuksen-kenttasaannot.md`](docs/lunastuksen-kenttasaannot.md):ssä.

Kun tehtävä on tehty, merkitse se `[x]`, kirjaa päivä ja tulos, ja päivitä tilannedokumentti.
Poista tehtävä vasta kun se on ollut tehtynä viikon.

---

## Tilannekatsaus 9.10.2026 — kiireelliset ensin

Tarkistettu 9.10. seitsemällä agentilla ja deployment-exportilla (generatedAt 2026-10-09T10:24Z, tili 9771141).
Exportissa ovat status ja deployed-tieto. **Parametrit ja toistuvuus puuttuvat**, joten ne on katsottava käyttöliittymästä.

| Skripti | Export 9.10. | Loki (`scriptnote`) | Toimenpide |
|---|---|---|---|
| 1480 status-sync 2.0 | `SCHEDULED`, deployed | ajastettu ajo 9.10. 00:31 = `tila=dry_run` | **Dry run pois 9.10. (käyttäjä).** Ensimmäinen live-ajo 10.10. 00:30, tarkistus T55 |
| 1479 maksulinkki (`customdeploy_send_redemption_link`) | `SCHEDULED`, deployed | viimeinen 7.10. 02:44 | **Korjattu 9.10. (käyttäjä):** päivittäin klo 8:00, `months_before` = 1, dry run pois. Tarkistus 10.10. (T30) |
| 1437 extension (`customdeploy_gbb_sub_extension`) | **`NOTSCHEDULED`** | viimeinen 1.10. 01:02 Helsingin aikaa | **Tarkoituksella pois (käyttäjä 9.10.)**, koska ajot menivät väärin. 1.11. ratkaistava (T61) |
| 1199 CR-käsittelijä | **molemmat** deploymentit `SCHEDULED` (`customdeploy1` + `_hdl_2` MONTHLY) | ajaa, viimeinen 9.10. | Tarkista, etteivät toistuvuudet osu päällekkäin (T62) |
| 966 Staria mid-life redemption | molemmat `NOTSCHEDULED` | viimeinen 9.10. 13:01 Helsingin aikaa | Tehty (T9). Tarkista 10.10., ettei uusia rivejä tullut |
| 1440 vanha status-sync | `NOTSCHEDULED` | — | Kunnossa (T6) |
| 1458, 1196, 1424/1426/1427, 1432, 1433 | `SCHEDULED` | 1458, 1196 ajavat | Ei toimenpiteitä |
| 1451/1452/1453 kuukausiraportointi | `TESTING` | — | Ajetaan käsin, kuten ennenkin |

### [x] T75 — cr-scripts: jälkiveloituksessa osarivi ohitetaan rivien ulkopuolella, hinnat sentin tarkkuudella — **valmis 7.12.2026**

ADR 0023 k. 4 (tarkennus 7.12.2026) ja k. 5. Määritelty grill-with-docs 7.12.2026 (sanasto: **jälkiveloitus**, **osarivi**, **pidennys**).
Todennettu koodista 7.12. (`main` 08140f6): `handler_jalki.js:374` ei suodata `isinactive`:a, hinnat verrataan tarkasti, ja vaihe 3
hinnoittelee OOMI-pyörän rivien jälkeisen kuukauden osarivin hinnalla (koodin oma kommentti `:300-303`).
- `handler_jalki.priceForMonth`: rivin tilaa eikä passiivisuutta rajata ("vain aktiiviset rivit" kumottu 7.12.: laskutusmoottori
  passivoi jokaisen päättyneen rivin, ADR 0023 k. 4). Osarivi
  (`custrecord_gbb_ca_row_partial_month` = T) kelpaa vain kuukauden kattavana rivinä (vaihe 1); seuraavaksi alkavaa (vaihe 2) ja
  viimeksi päättynyttä (vaihe 3) etsittäessä se ohitetaan. Jos riviä ei jää, Error.
- Molemmat käsittelijät (`priceForMonth`, `priceForBilledMonth`): hinnat samat, jos samat senteiksi pyöristettyinä (k. 5,
  tarkennus 7.12.); asiakirjalle ensimmäisen rivin oma arvo. `handler_hyvitys` lukee edelleen myös passiiviset rivit (k. 2).
- **Kenttä** `custrecord_gbb_ca_row_partial_month` luotu 7.12. (valintaruutu; SuiteQL 7.12.: 116 833 riviä, kaikki NULL;
  koodi tulkitsee NULLin ja F:n ei-osariviksi). Uusien rivien arvo todennetaan 7.12. jälkeen luoduilta riveiltä.
- **Kertaimportti ennen tuotantoon vientiä:** OOMI-pyörä, `subsc_end_date` ei kuun viimeinen päivä, päättymiskuun item 30/31 -rivi,
  ei pidennysrivi. Sääntö ja hintapohjainen tunnistus täsmäävät 9 115 pyörällä; 33 eroavaa pyörää käyttäjän käsin tarkistettavaksi
  ennen merkintää. Importin jälkeen määrän todennus. CSV tehty 7.12.: 16 635 riviä (item 30: 8 318, item 31: 8 317), 8 317 pyörää;
  33:sta 13 on T135:n kloonipäällekkäisyyksiä (osarivi aito, mukana importissa), 2 ilman rivejä, B039174 ja 17 lunastettua
  (`subsc_end_date` siirretty kuun loppuun) eivät ole mukana.
- **Tarkistukset** HY4 ja SR4 (`docs/poikkeamaraportointi-vaatimukset.md`), toteutus [cf-gbb-tools #63](https://github.com/GobybikeFinland/cf-gbb-tools/issues/63).
  Vanhoja osarivihinnalla tehtyjä jälkiveloituksia ei korjata automaattisesti.

**PR:** cr-scripts [#18](https://github.com/GobybikeFinland/netsuite-subscrption-cr-scripts/pull/18) (86afc92, npm test 121/121), avattu 7.12.
HY4/SR4 kirjattu #63:een 7.12.
PR #18 yhdistetty 7.12. **Import ajettu 7.12.** (16 635/16 635 onnistui). Todennettu SuiteQL:llä 7.12.: merkittyjä item 30: 8 318, item 31: 8 317,
8 317 pyörää; SR4-tyyppinen tarkistus 0 väärin merkittyä ja 0 merkitsemätöntä. Merkitsemättömät rivit ovat NULL (import ei kirjoita F:ää).

**Valmis kun** import on tehty ja todennettu ja korjaus on tuotannossa.

**Tuotannossa 7.12.2026:** `handler_jalki.js` (File Cabinet id 183788, 26 948 t) ja `handler_hyvitys.js` (182582, 21 362 t) ladattu,
koot täsmäävät paikalliseen `main`iin 6a952e5. Jatko: ensimmäinen OOMI-pyörän tyypin 7 CR vaiheessa 2/3 hinnoiteltuna todentaa käytöksen;
vanhat osarivihinnalla tehdyt jälkiveloitukset näkyvät HY4:ssä (cf-gbb-tools #63).

### [x] T111 — Huoltohyvitys käytetään lunastuksessa ja näkyy Paylink-tilauksen Hyvitys-rivinä — **valmis 2.12.2026**

**Liiketoimintapäätös (12.11.2026):** lunastuksessa hyvitys kulutetaan NetSuitessa ja Paylink-tilaukseen lisätään hyvitysrivi,
joka näyttää, paljonko alkuperäisestä summasta hyvitettiin. Negatiivinen `custrecord_sta_maintenance_sum` kasvaa hyvitetyn
verran (enintään lunastushinta, ei koskaan positiiviseksi); positiivinen summa nostetaan laskun portaan ylärajaan.

**Ehdotus (kaizen, ei uutta kenttää):** 1479 (`netstuite-send-end-redemption-payment-link`) kirjoittaa käytetyn hyvityksen
olemassa olevaan huoltosummaan samassa kohdassa kuin `stampSent` / tapa 3. Uudelleenlaskenta antaa sen jälkeen 0, joten
tuplahyvitys estyy ilman tilakenttää. Paylink-tilaukseen kaksi riviä: lunastus (alkuperäinen brutto) ja *Huoltohyvitys*
(negatiivinen, = alkuperäinen brutto − maksettava brutto, jolloin summa täsmää sentilleen). Kaava on jo `lib_gbb_redemption_price.js`:ssä.

**Löydetyt riskit (koodista, ei todennettu NetSuitessa):**
- `sta_ue_bike_register_hook.js:1197` (Staria) lisää pidennysrivejä, kun summa muuttuu positiiviseksi, myös XEDITissä.
  Kirjoitus on tehtävä `submitFields(..., { ignoreTriggers: true })`, kuten `sta_ss_monthly_maintenance_budget.js:44` tekee.
- `sta_ss_monthly_maintenance_budget.js` vähentää kuukausibudjettia: jos se käsittelee lunastettuja pyöriä, käytetty hyvitys
  syntyy uudelleen. Valintaehto tarkistamatta.
- Ostolaskut (`sta_mr_vendor_bill_logic.js:330`) lisäävät inkrementtinä: kirjoitus säilyy.
- Lukijat, joiden sääntö on käytävä läpi: 1480 status-sync, `gbb_ext2_paatos.js`, IC-laskuri, cf-gbb-tools (T83-paneeli näyttää käytön jälkeen 0).
- Brevon `kayttamaton_huoltobudjetti` (ADR 0014 k24) on laskettava ennen kirjoitusta. KS § 11 "ei tallenneta rekisteriin" kumoutuu → uusi ADR.

**Testi 16.11.2026 (todennettu tuotannossa): Paylink hyväksyy negatiivisen rivin.** Tilaus 55232 (id 366989) luotiin API:lla
1479:n payload-muodolla: *Loppulunastus* 30000 snt + *Huoltohyvitys* −5000 snt, `fi_standard` → HTTP 201. Paylink jakoi rivit itse
(239,04 + 60,96 / −39,84 − 10,16), yhteensä 250,00, sis. ALV 50,80. Maksusivu ja PDF näyttävät rivit ja ALV-yhteenvedon oikein,
`info_before` näkyy rivien yläpuolella. Hyvitysrivi lasketaan bruttojen erotuksena, jolloin summa täsmää sentilleen. PDF:n
"Yks. hinta" on veroton (Paylinkin oma, ei säädettävissä).
- [x] **Testitilaus 55232 poistettu 17.11.2026** (käyttäjä; Paylink estää poiston 24 h maksusivulla käynnin jälkeen).
- [ ] **Paytrail-varapolku (päätelty, 17.11.):** `Paylink/paytrail_settlement_import.ss2.js:108` yhdistää rivien nimet →
  kahden rivin tilaus saa tuotenimen "Työsuhdepyörän loppulunastus, Hyvitys", jota `paylink_ns_processor.ue.js:316` ei tunnista
  → Error. Vain kun maksu ei tule Paylink-synkin kautta. Seuraa; korjaa, jos tapaus syntyy.
- [ ] **Vaihe A toteutettu 16.11.2026** (PR #8, merge `19cc3a0`, ladattu File Cabinettiin 16.11.). **Jälkitarkistus ensimmäisen
  maksetun kahden rivin tilauksen jälkeen:** sen `customrecord_payment_requests`-rivillä `product_name` = *Työsuhdepyörän
  loppulunastus* (paylink-order-tracking lukee `items[0].title`; S4 ja prosessorin reititys riippuvat siitä), `amount_total` =
  maksettu brutto ja `ns_status` käsitelty. Rivijärjestyksen säilyminen Paylinkissä on päätelty, ei todennettu.

**Avoimet kysymykset:** ~~1) negatiivinen rivi~~ ratkaistu 16.11. (kyllä); 2) koskeeko myös keskenkauden
lunastusta (ADR 0024 K9 = pelkkä näyttö)? 3) positiivisenkin hyvityksen katto = lunastushinta? 4) kuukausibudjettiskriptin valinta.
**Seuraava askel (päätös 16.11.):** vaiheistetaan. **A ensin:** 1479 lähettää kaksi riviä (lunastus + hyvitys), ei kirjoitusta
NetSuiteen, määrittely `/grill-me`. B (hyvityksen kulutus huoltosummaan) myöhemmin `/grill-with-docs` (ADR 0014/0024/0026).
**B määritelty 17.11.2026: [ADR 0027](docs/adr/0027-huoltohyvityksen-kaytto-lunastusmaksupyynnossa.md).** Avoimet kysymykset 2–4
ratkaistu siinä (2: vain kauden loppu, T113; 3: min(hyvitys, hinta); 4: kuukausibudjettiskripti vain OOMI). Seuraavaksi uusi kenttä
NetSuiteen ja kolmen repon toteutus järjestyksessä lukijat → 1479.
**B tuotannossa 17.11.2026:** kenttä luotu; vaihe 1 (kirjasto PR #9, 1437 PR #3, 1480 PR #6) ja vaihe 2 (1479 PR #10 + #11,
merge `9af19de`) ladattu, koot täsmäävät (1479: 45 471 t). Kulutus alkaa 1479:n seuraavasta ajosta.
- [ ] **Ensimmäisen ajon jälkeen:** `scriptnote` (1479) → `CREDIT_WRITE_FAILED`-rivit; lokirivin `kulutus_*`-kentät; T112 (S10).
  **Tarkistettu 20.11.2026:** ajot 18.–20.11. lähettivät 18 linkkiä, 0 virhettä, mutta **kaikki OOMI-pyöriä** (hyvitys 0, ADR 0026),
  joten kulutusta ja kahden rivin tilausta ei ole vielä syntynyt (`eredem_payable_net` täytetty 0 pyörällä). 1480: 196 AUDIT, 0 ERROR.
  Toista tarkistus, kun ensimmäinen ei-OOMI-pyörä, jonka huoltosumma ≠ 0, saa linkin.
  **Lähetyspäivät (23.11., 1479:n valintaehdoin + ADD_MONTHS(end, −2)):** **ma 30.11.2026: 97 pyörää** (kaikki positiivinen summa →
  nostetaan portaan ylärajaan → Staria-hook ajetaan 97 kertaa, T112), 31.12.: 121 (5 neg., 116 pos.), 31.1.2027: 110 (8 neg., 102 pos.).
  **Tarkistettu 1.12.2026:** ajastettu ajo 29.11. 22:01 (loki) oli **DRY RUN** (783 + 7 tapa 3, ei kirjoituksia). Oikea ajo
  käsin 30.11. (loki 05:09–06:00): 8 testBikeId-ajoa + koko ajo `SENT=776 SETTLED_DOWN_PAYMENT=7 unhandledMapErrors=0`.
  Kulutus **97 pyörällä** (ennuste piti), joista 4 S10 (B013263, B014779, B024438, B026530), **0 `CREDIT_WRITE_FAILED`**,
  0 ERROR-riviä; `eredem_payable_net` täytetty 97 pyörällä. Uusia sopimusrivejä näille pyörille ei syntynyt. **Yksi IC-laskupari**
  *Huollot vuokrasopimus pidentävä* 127,50 € (INVGBB1017427, `custbody_report_timestamp` 30.11. 05:57:59 = ajon aikana), muistio
  käsin "AIHEETON … PIDENNYSTÄ EI OIKEASTI TEHTY" → T112. Pyörää ei löytynyt laskulta (ei pyöräviitettä). Maksetun kahden rivin
  tilauksen `payment_requests`-tarkistus vielä tekemättä.
  **Suljettu 2.12.2026:** 20 hyvityksellistä linkkiä maksettu 30.11.–1.12. Kaikilla `payment_requests` Completed,
  `amount_base` = `eredem_payable_net` (±0,01 € bruttopyöristys), myyntitilauksella yksi *Lunastus*-rivi samalla netolla,
  `redemption_paid_at` täytetty; Paylinkin raakadatassa Hyvitys-rivi 97/97 tilauksella. `settled_at` tyhjä on oikein (loppukuu 1/2027).
  PR #4 (netsuite-manager) mergetty 1.12. Jatko: T112 (INVGBB1017427, S10), T113.

### [x] T109 — Maksulinkki 1479: OOMI-pyörän huoltohyvitys aina 0 (ADR 0026) — **tehty 11.11.2026**

**Päätös 11.11.2026:** [ADR 0026](../docs/adr/0026-oomi-pyoralla-ei-huoltohyvitysta.md). Kumoaa ADR 0014 k. 22:n.
- [x] 11.11. Käyttäjä hyväksyi ehdot (5 kpl).
- [x] 11.11. Esivaihe: `graphify-out/` commitoitu repoon (PR #3, `ab62ae2`).
- [x] 11.11. sibling-change: PR #4 (commit `85367d6`), 52 testiä läpi, katselmointi 1 kierros ilman löydöksiä. Yhdistetty (`ae90c8c`), sync tehty.
- [x] 11.11. `src/lib_gbb_redemption_price.js` ladattu File Cabinetiin (käyttäjä). Sisältöä ei verrattu NetSuitesta.
- Avoinna (käyttäjän päätettävä): vanhentuneet OOMI-rajausmaininnat repon `docs/DEPLOYMENT.md`:ssä (309, 327, 338), `docs/NETSUITE_REFERENCE.md`:ssä (174, 209) ja `gbb_mr_send_end_redemption_paylink.js:5`:ssä.

### Toimintalistat (koottu 9.10.2026)

**A. Tarkistukset la 10.10. (Claude, agenteilla)**
1. T55: 1480:n ensimmäinen live-ajo (kohdat 1–5), K2-rajaus ja tila 6 2.0:n koodissa (T54).
2. T30/T52: 1479:n klo 8 ajo ilman `RUN ABORTED`ia (ja su 11.10.).
3. T9: ei uusia `scriptnote`-rivejä skriptille 966.
4. Joukkokorjautumiset 2.0:n jälkeen: T1b (73 OOMI-pyörää → 0), T53 (13 pyörää tapa 2), T38 (`liab_settled_at` 336 → 1, valmis 12.10.), T15 (`paid_at` 575 → ?), T41 (IC-kysely → 0), T35 (B012880).

**B. Käyttäjän ajettavat importit ja UI-toimet (README:t kansioissa)**
1. `imports/2026-10-09-p2-cr-luontipaivat/` → sitten T7 `imports/2026-09-25-decided-at-historia/01-decided-at-2026-10-09.csv`
2. ~~T8 `imports/2026-09-25-poikkeuspaivat-subsc/01-subsc-end-date-2026-10-09.csv`~~ **peruttu 21.10.2026, ei ajeta**
3. ~~`imports/2026-10-09-pyorapaatokset/` (01 tavat, 02 CR 4692 Cancelled, 03 B023403)~~ **ajettu ja todennettu 22.10.2026** (B046675:n `liab_settled_at` 01.09.2026 asetettu käsin)
4. ~~Inaktivoi B046830, B046739, B046740, B004339 ja B046741~~ **tehty 22.10.2026 (käyttäjä), todennettu: kaikki `isinactive` = T.**
5. ~~T20: B036939:n `curr_subs_rent` → 59,76.~~ **tehty 22.10.2026.**
6. T48: haun 793 ehdot UI:sta **ennen T59:n latausta**.

**C. Kehitysistunnot omistavissa repoissa ennen 1.11. (työohjeet valmiina)**
| Repo | Tehtävät | Työohje |
|---|---|---|
| `netsuite-subscription-extension` | T61 extension 2.0 (ajo 10.11.) | `docs/extension-2-vaatimukset.md` |
| `netsuite-monthly-reporting` | T28, T29 | `docs/monthly-reporting-korjaukset-t28-t29.md` |
| `netsuite-subscrption-cr-scripts` | T13 H1–H6, T11 COALESCE pois | `docs/cr-scripts-h1-h6-tyoohje.md`, `…-t28-t29.md` § T11 |
| `netstuite-send-end-redemption-payment-link` | ~~T43 K2-rajaus~~ **valmis 13.10.** | TASKS T43 |
| `netsuite-bike-redemption-status-sync` | T54 jäännökset: K2-rajaus, `cr_2_10` tila 6 | TASKS T54 |
| `netsuite-br-lease-fees-check` | T59 ADR 0016 + 0018 (live odottaa T58:aa) | `docs/lease-fees-check-adr0016-tyoohje.md` (uusittu 12.10.) |
| `cf-gbb-tools` | T51 raportointinäkymä (ei takarajaa) | `docs/poikkeamaraportointi-vaatimukset.md` |

**D. Muut tahot:** T64.

### [x] T62 — CR-käsittelijällä (1199) on kaksi ajastettua deploymenttia — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** ajot eivät osu päällekkäin, eikä muutoksia tarvita.
> - `customdeploy1` ajaa 6 tunnin välein, Helsingin aikaa klo 04, 10, 16 ja 22 (lokissa 18, 00, 06 ja 12).
> - `customdeploy_gbb_change_request_hdl_2` (MONTHLY) ajaa **kuun 1. päivänä klo 01:33**. Käyttäjän mukaan se on tarkoituksellinen kuunvaihteen ajo: jos jokin
>   järjestelmä luo CR:n puolenyön aikaan, ajo käsittelee sen ennen kuukausiraportointia, jotta muutos näkyy raportoinnissa.
> - Väliä lähimpään 6 tunnin ajoon (klo 04) on 2,5 h. MONTHLY-ajo 1.10. (lokissa 30.9. klo 15, 333 riviä) valmistui ennen seuraavaa ajoa.

`customdeploy1` ([GBB] Change request handler) ja `customdeploy_gbb_change_request_hdl_2` (MONTHLY) ovat molemmat
`SCHEDULED`. Inventory 2.10. sanoi `customdeploy1` = Testing. Tarkista toistuvuudet käyttöliittymästä. Jos ne osuvat samaan aikaan, sama
Pending-CR voi käsittyä kahdesti, ja tuloksena on tuplalasku tai -hyvitys.

### [x] T63 — Päivitä `schemas/script-inventory.md` ja CLAUDE.md exportin mukaan — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** inventory, CLAUDE.md ja muistin id-lista on päivitetty käsin. Regenerointi pyyhki käsin kirjoitetut osiot, joten se peruttiin.
> SuiteQL varmisti 1479:n id:t (`customscript_send_redemption_link`). `tools/export-schemas.mjs scripts` ei vie skriptejä, joiden id on automaattinen
> (`customscript1199`, 1191–1200, 1458 …) eikä 1479:ää, koska nimisuodatin ei osu niihin. Rivin `customscript1463` (RI ended backfill) olemassaolo on tarkistamatta.
> `schemas/script-inventory.json` on uusi tiedosto, jonka työkalu loi (untracked).

1479:n script-id on `customscript_send_redemption_link` / `customdeploy_send_redemption_link`, ei `..._eredem_paylink` /
`..._eredem_test`. 1437 ja 966 ovat `NOTSCHEDULED`, ja 1199:llä on kaksi `SCHEDULED`-deploymenttia. 1480 puuttuu inventorysta.
Aja `node tools/export-schemas.mjs scripts` ja diffaa ennen committia.

### [x] T64 — Kysymykset muille tahoille (koottu 9.10.2026) — **kaikki vastattu 23.10.2026**

Yksi lista kaikista kysymyksistä, jotka odottavat taloustiimiä tai asiakaspalvelua. Merkitse vastaus tähän ja siirrä se tehtävään.

**Taloustiimi**
- [x] **T1d ProMet Oy (konkurssi):** **22.10.: tehty (lokakuun RI-rivit Ended, todennettu). Taloustiimi: raportointia ei korjata, saatavia ei valvota.** B023198, B024587 ja B024908. Kenen hallussa pyörät ovat, mistä päivästä raportointi lopetetaan, ja valvotaanko saamiset? Varasuunnitelma: RI-rivit 104318–104320 Endediksi ennen 1.11.
- [x] **T35 B031422:** **22.10.: SO poistettu (käyttäjä), todennettu. Maksulinkkiskripti (1479) valitsee pyörän 23.10. klo 8 ajossa: hinta 100,81 € netto, huoltosumma 0.** SO SOGBB0000529, 1 171,01 € (Netvisor-siirto 30.9.2025, "Lunastukset (loppuvastuut)", Vaasan kaupunki / Isla Varpula). Mitä summa sisältää, ja onko se voimassa?
- [x] **T34 B029420** (Päijät-Hämeen hyvinvointialue): **päätetty 22.10.2026 (käyttäjä): mitään ei hyvitetä, ellei asiakas pyydä hyvitystä.** Mitkä laskut hyvitetään? Keskenkauden lunastusta ei koskaan maksettu, ja sopimuksen olisi pitänyt päättyä 31.08.2025. Laskuja 1.9.2025 jälkeen on 11, yhteensä noin 1 653 € brutto. Niistä 6 tavallista vuokralaskua 12/2025–5/2026 (1 072 €, maksettu) ja 5 jälkiveloituslaskua 6–10/2026 (116,21 € kpl, joista 9/2026 ja 10/2026 avoinna, yhteensä 233 €). Erittely: `findings/2026-10-09-b029420-hyvitettavat-ja-b036939.md`.
- [x] **T58** (suljettu 22.10.) Oomin toukokuun 2026 laskujen tuloutuskausi 2025-05 → 2026-05: 332 laskua. **11 avointa korjattu 22.10. (käyttäjä)**, joten 321 maksettua jää, ja ne eivät estä. **Kiireellinen:** kaksi väärää lippua ja kauppakirjaa 17.10. (B038995, B045780). ~~Kaksoislasku INVGBF1043393?~~ **Ratkaistu 22.10.:** uudelleenlaskutus Oomille, alkuperäinen hyvitetty 28.9.

- [x] **T39** ja **T48** hakujen ehdot luettu 22.10. (käyttäjä). Ks. tehtävät. **797:n päivä 30.09. on vaihdettava 31.10.:ksi ennen 29.10. IC-ajoa.**

**Asiakaspalvelu**
- [x] **T35 B011223:** **22.10.: linkki pidetään avoinna, SO poistettu 21.10.; B036396:n SO poistettu 22.10.** SO SOGBB0002659 1 040 € (10.12.2025, Kattava Oy / Toni Leinonen, maksamaton). Siirto-CR 5748 tehtiin 27.8.2026. Onko keskenkauden lunastus rauennut? Samasta erästä maksamatta myös B036396 (Jani Saarinen, 750,98 €) ja Huy Nguyen (1 667 €).
- [x] **T16 B044504:** muutospyyntö keskenkauden päättymisestä (Paylink-tilauksen mukaan). **23.10.: hoidettu (T16 tehty 22.10., todennettu uudelleen): CR:t 7165 (2C) ja 7166 (hyvitys) Done, status 2, tapa 1, päättyy 31.10., RI lokakuu Active ja marraskuu Ended.**
- [x] **T21 rekisteri-id 41345:** **ratkennut 22.10.: Serres** (siirto-CR 6888, laskutus Serresille 1.11. alkaen).
- [x] **T34 B046667:** maksulinkki alennetulla summalla. **Hoidettu: 166 € maksettu 15.10.**
- [x] **T10** siirretty cf-gbb-toolsin KL2-raporttiin (T69 aukko). **T47** hyväksytty. **T50** nykytila riittää. (22.10.)

---

## 12.11.2026 (to) — T69 arkistoitu

### [x] T69 — KL2 ei näe työnantajan laskulla maksettua keskenkauden lunastusta — **tehty 11.11.2026** (cf-gbb-tools PR #24, commit 1af8ed0, julkaistu automaattisesti 11.11.; uusi haara löysi tuotannossa B046429:n, Paylink-haara ennallaan 44 riviä; B046429:n näkyminen työkalussa ja sen CR jäävät auki)

Löydetty 22.10. T10:n siirrossa. KL2 (`cf-gbb-tools/src/app/lib/tools/netsuite-reporting/checks/kl2.ts`) hakee maksun vain `customrecord_payment_requests`:sta
(`kesken kauden` ja `ns_status` = 3). Keskenkauden lunastus voidaan maksaa myös työnantajalle tehdyllä laskulla (esim. B046429, INVGBB1009935,
2M-IT Oy, 1 172 €, maksettu 10.06.2026, `custbody_sta_bike_id` = pyörä). Silloin pyörällä on `paid_at`, mutta KL2 ei listaa sitä.
**Tehtävä cf-gbb-toolsissa:** lisää KL2:een toinen maksulähde (maksettu `CustInvc`, jolla `custbody_sta_bike_id` = pyörä ja keskenkauden lunastuksen nimike),
tai lue pyörän `custrecord_gbb_redemption_paid_at`. Tarkista nimikkeen id ennen toteutusta. **Valmis kun** KL2 listaa B046429:n (tai sen CR on tehty).

## 10.11.2026 (ti) — T52 ja T61 arkistoitu

### [x] T52 — 1479:n loki käsin jokaisen ajon jälkeen — **tehty 10.11.2026** (ML4 yhdistetty masteriin: c294abc, PR #21; ML4:n kysely täsmäsi 10.11. ajon lokiin)

> [!NOTE]
> **Tilanne 9.10.2026:** 1479 ei ole ajanut 7.10. jälkeen (ks. T30). 7.10. tuli kaksi RUN ABORTEDia: `months_before` oli ensin tyhjä ja sitten 3.
> **Käyttäjä 9.10.:** ajastus on päivittäin klo 8:00, `custscript_gbb_eredem_months_before` = 1 ja dry run on pois päältä. Seuraava ajo on la 10.10. klo 8:00. Lue sen `selection`- ja `run complete` -rivit.

> [!NOTE]
> **Luettu 21.10.2026 (ajot 14.–21.10. Helsingin aikaa, 8 kpl):** kaikissa `dryRun=false`, `months_before=1`, `selected=1` ja
> `run complete` = `SKIP_LINKED_SO=1 unhandledMapErrors=0`. ERROR-, ABORT-, `STAMP_FAILED`-, `EMAIL_FAILED`- ja `NOT_PRICED`-rivejä ei ole.
> Linkkejä ei lähtenyt, koska marraskuun kohortin lähetyspäivä ei ole vielä tullut (`suodatettu lahetyspaiva=0`). Seuraava merkittävä ajo on kohorttiajo 31.10.

> [!NOTE]
> **Luettu 23.10.2026 (ajo 23.10. klo 8, lokissa 22.10. 22:02):** `dryRun=false`, `selected=1`, `run complete` = `SENT=1 unhandledMapErrors=0`.
> **B031422 sai linkin** (T35): `hinta_netto=100.81 huoltosumma=0 hyvitys=0`, linkki 126,52 € brutto, eräpäivä 31.10., Paylink 358177/18438, Brevo ok, `eheys` tyhjä.
> Rekisteri: status 1, `eredem_link_sent` = T, tapa tyhjä, päättyy 31.10.2026. ERROR- ja muita poikkeusrivejä 0.

> [!NOTE]
> **Luettu 4.11.2026 (ke 4.11. klo 8 ajo, `months_before` = 2 ensimmäistä kertaa).** Tulosrivit T80:ssä. Loppucheckit:
>
> 1. **Eheysjakauma.** 1 003 rivistä 981 tyhjää, **17 `HYVITYS_YLI_PORTAAN`** (13 `SETTLED_MAINT_BUDGET` + 4 `SENT`),
>    **3 `S9,S10`** ja **2 `S10`**, kaikki `SENT`. Pistokokeet laskevat oikein, esim. B002193 116,33 − 88,45 = 27,88 netto → 34,99 brutto
>    ja B004274 192,02 − 177,29 = 14,73 hyvitys → 149,52 brutto. Neljä `SENT`-riviä `HYVITYS_YLI_PORTAAN`illa ovat oikein:
>    hyvitys ylittää leveimmän portaan mutta jää alle hinnan, joten linkki lähtee erotuksesta.
>    **T80:n odotus “S9/S10 odotettavissa 139 pidennetyllä” oli väärin, eikä ero ole vika.** S9 ja S10 ovat ristiriitalippuja,
>    eivät “on pidennetty”-lippuja: `gbb_mr_send_end_redemption_paylink.js:581` nostaa S9:n vain, kun
>    `(extensionMonths > 0) !== hasProlongationRows`, ja `lib_gbb_redemption_price.js:188` S10:n vain, kun portaan
>    `prolongMonths` > myönnetyt kuukaudet. Huoltopidennetyllä pyörällä molemmat todistajat ovat samaa mieltä, joten lippua ei tule.
> 2. **Tuplatilaukset: ei vielä tarkistettavissa, uusitaan to 5.11.** Lokin sisällä tuplia ei ole (1 003 riviä, 1 003 eri pyörää).
>    `customrecord_payment_requests` **laahaa yhden vuorokauden**: Paylink-tilaukset 362477+ eivät ole vielä taulussa
>    (suurin löytyvä 362291, sync luo rivit n. klo 09:30 Helsinkiä seuraavana päivänä — 30.10. erän 788 riviä syntyi 31.10.).
>    Kohortissa (päättyy 4.11.2026–7.1.2027, `link_sent` = T) **0 pyörää, jolla olisi kaksi loppulunastustilausta**;
>    kaksi kahden rivin pyörää eivät ole tuplia (B016051 kaksi vuokratilausta, B046778 käsiraha + 30.10. lunastus).
> 3. **Rekisterikirjoitukset täsmäävät 14/14.** 13 pyörää tapa 3 (B038843, B039360, B040320, B041481, B041687, B043000,
>    B043341, B044478, B045146, B045479, B045699, B046021, B046156) ja B037136 tapa 4 (hinta 0, ITSEHANKINTA).
>    Kaikilla `liab_settled_at` = 04.11.2026, `paid_at` tyhjä, `link_sent` = F, status 1 ja päättyminen joulukuussa
>    (B043000 1.1.2027) — 1480 lunastaa ne päättymiskuun alussa.
> 4. **Kohortin kokonaiskuva:** ikkunassa 20 pyörää ilman linkkiä ja tapaa (= 19 lähetyspäivää odottavaa + 1 rajattu tilaus),
>    15 tapa 3 ilman linkkiä (tämän päivän 13 + 1.11. kaksi).

> [!NOTE]
> **Luettu 10.11.2026 (ajot 6.–10.11., lokissa 5.11. 22:02 – 9.11. 22:01):** kaikissa `dryRun=false`, `months_before=2`. Valitut ja `SENT`-rivit täsmäävät:
> 6.11. 6 (`SENT=6`), 7.11. 4 (`SENT=4`), 8.11. 6 (`SENT=6`), 9.11. 11 (`SENT=9`, `SETTLED_MAINT_BUDGET=2`, B045171 ym.), `unhandledMapErrors=0`, `usage left 10000`.
> ERROR-, ABORT-, `STAMP_FAILED`-, `EMAIL_FAILED`- ja `NOT_PRICED`-rivejä ei ole. 10.11. ajo: `selected=7` ja 7 `SENT`-riviä (B038048, B038865, B039419, B040482, B043244, B044713, B045134),
> mutta **`run complete` -riviä ei saatu luettua**: `totalResults` näyttää sen olevan, mutta `ns_runCustomSuiteQL` ei palauta viimeisintä riviä (sama oire 9.11.:n `SETTLED_MAINT_BUDGET`-riveillä). Lue uudelleen myöhemmin.

A-julkaisu poistaa digestin. Lue jokaisen ajon jälkeen `scriptnote` (`scripttype = 1479`): `log.error`-rivit (`ERROR`, `STAMP_FAILED`, `EMAIL_FAILED`),
`NOT_PRICED`, `SKIP_*`, sekä rivit, joilla `eheys` ei ole tyhjä. Lokin säilytys on noin 30 päivää. Rakenna kysely `queries/`-kansioon A:n ensimmäisen ajon jälkeen.
**Valmis kun** tarkistus ML4 on tuotannossa netsuite-reporting-työkalussa (Q26, 9.10.2026).

### [x] T61 — Extension 2.0: jälkiveloitusskripti (1437) kirjoitettu uudelleen — **tehty 10.11.2026** (ajettu tuotannossa 4.11., 164 CR:ää; ajastus siirretty T108:aan)

**Käyttäjän päätökset 9.10.2026:**
- `customdeploy_gbb_sub_extension` on otettu pois ajastuksesta tarkoituksella.
- **Vaihtoehto A:** skripti kirjoitetaan uudelleen. Käsin tehtävää varasuunnitelmaa (CSV) **ei** tehdä.
- **Viat:**
  1. Väärä ajankohta: ajo kuun 1. päivänä klo 01:00 ehtii ennen kuin maksut on kirjattu.
  2. Valinta vaatii, että tallennettu haku (`subsc_end_date` = eilen) ja ajastus kohtaavat. Siksi skriptiä ei voi ajastaa
     esimerkiksi kuun 7. arkipäivälle.
- **Korjausperiaate:**
  - Valinta on ajopäivästä riippumaton: päättymispäivä edellisessä kuussa, eikä vielä tyypin 7 CR:ää sille kuulle.
  - Ajo on idempotentti, joten myöhästynyt ajo kirii kiinni.
  - Säännöt ovat samat kuin maksulinkissä: tapa asetettu tai hinta 0 = ei pidennystä, kattavuus M1.

Mittakaava: lokakuussa päättyy 481 ei-OOMI-pyörää, joilla ei ole tapaa (465 sai linkin). Elo–lokakuussa jälkiveloitus-CR:iä syntyi 137, 127 ja 91.
Vaatimukset: [`docs/extension-2-vaatimukset.md`](docs/extension-2-vaatimukset.md). Toteutus tehdään omistavassa repossa erillisessä istunnossa.

**Lisäpäätökset 9.10.** (vaatimusten § *Päätökset avoimiin kysymyksiin*):
- CR:n nimi säilyy samana.
- Myöhästynyt kuukausi kirii kiinni: yksi CR kattaa kaikki laskuttamattomat kuukaudet.
- **Ajo kuun 10. päivä klo 03:00** (vastaa 7. arkipäivää ilman viikonpäiväsääntöä).
- Error- ja Needs Review -tilainen CR estää uuden.
- Ei tiedostolokia.
- Pyörä, jolla ei ole linkkiä eikä aiempaa jälkiveloitusketjua, ohitetaan, ja ihminen ratkaisee.
- Hinta 0 ilman tapaa 4 ohitetaan. Molemmat ohitusryhmät nostetaan netsuite-reporting-työkaluun (EX1, EX2).
- Kiinnikurominen ei tuota yllätyksiä: ennen lokakuuta päättyneitä Active-pyöriä ilman tapaa on vain 2 (molemmat ennen 2026, ei linkkiä eikä ketjua), joten ne ohitetaan.
- Ensimmäinen ajo on **ti 10.11.**
Tähän on yhdistetty osion *Auki, ei päivää* kohta "Jälkiveloitusketju kirjoitetaan uudelleen". T54:n oletus extension-ajosta 1.11. klo 03:00 raukeaa.

> [!NOTE]
> **12.10.2026:** sisarrepossa ei vielä toteutusta (viimeisin commit 15.9.). Vaatimukset yhtenäistetty 9.10. päätösten ja koodin mukaisiksi
> (`docs/extension-2-vaatimukset.md` § *Yhtenäistetty 12.10.2026*). Tärkein korjaus: `official_end_date` = CR:n `end_date`, koska
> `handler_jalki.js:153-154` kirjoittaa sen `subsc_end_date`:ksi (tuotannossa 339/339 näin). Muut korjaukset: ei alarajaa,
> ehto 5 CR:n loppupäivällä ja tiloilla 1/2/5/6, linkki- ja ketjuehto 5b K2:lla. Nykydatalla 367 ehdokasta, joista 4 ohitettaisiin ilman linkkiä.
> Hyväksymistestien tavoite on ma 19.10.
> **13.10.: päätöksen 7 tulkinta hyväksytty** (ohitetaan, jos ei linkkiä eikä K2-rajattua Done-pidennys-CR:ää). Määrittely on valmis
> rakennettavaksi extension-repon istunnossa. B010533 ei ole marraskuun ehdokas (`subsc_end_date` siirretty käsin 30.11.:een 12.10.).
> **13.10. toteutettu ja tarkistettu.** Määrittely muuttui samana päivänä ([ADR 0019](docs/adr/0019-extension-2-ei-kiinnikurontaa.md)): ei kiinnikurontaa,
> vaan virherivi `MISSED_MONTHS`, ja tilalle tulivat testausparametrit (Q15). Sisarrepo `netsuite-subscription-extension` master `0115cac`
> (`mr_subscription_extension.js` + `gbb_ext2_paatos.js`). Paikalliset testit 68/68 ok.
> - *Koodista todettu:* SQL, ohitussäännöt 1–14, CR:n kentät (`official_end_date` = `end_date`) ja lokitus vastaavat määrittelyä.
>   Ehdon 6 fragmentit tarkistetaan testissä merkki merkiltä 1480:tä vasten.
> - *NetSuitesta todettu:* File Cabinetin tiedostot 372442 ja 505980 (13.10.) ovat tavuilleen samankokoiset kuin repossa, ja
>   hintakirjastot ovat 1479:n kansiossa 40451. Testideployment `customdeploy_gbb_sub_extension_test` on olemassa. Molemmat deploymentit ovat `NOTSCHEDULED`.
>   Dry run 13.10. lokakuun ikkunalla tuotti `ehdokkaita=0, ohitettu_ei_linkkia=2`, mikä täsmää omaan kyselyyn (B023198, B024908).
> - **Aukko:** lokakuussa yksikään pyörä ei läpäise ehtoja 1–6. Siksi map-vaihetta (hinnoittelu, `record.create`, päivämääräkentät)
>   ei voi ajaa NetSuitessa ennen marraskuuta, ei myöskään `bike_id`-rajauksella. Ne on todennettu vain paikallisessa simulaatiossa (350 CR:ää).
>   Ehdotus: aja dry run testideploymentilla ma 2.11. (marraskuun ikkuna). Aja sen jälkeen yhden pyörän oikea ajo, esim. ma 9.11., pyörälle,
>   jonka maksamattomuus on tarkistettu, ja seuraa sen CR 1199:n läpi. Tuotantoajo on 10.11.
> - **Ennen 10.11.:** tuotantodeploymentin ajastus Monthly, päivä 10, klo 03:00, parametrit tyhjinä. Neljän vanhan parametrin
>   poistoa ei voitu tarkistaa SuiteQL:llä, joten se tarkistetaan UI:sta.

**Valmis kun** uusi skripti on ajanut marraskuussa ja jokaisella lokakuussa päättyneellä maksamattomalla ei-OOMI-pyörällä on tyypin 7 CR, eikä
yksikään pyörä, jolla on tapa tai hinta 0, ole saanut CR:ää.

> [!NOTE]
> **Valmistelu tehty 4.11.2026 (Claude). Dry run ajettu 4.11. klo 11:10 Helsinkiä (käyttäjä) — tulos alla, täsmää ennusteeseen.**
>
> **0. Dry runin tulos 4.11.2026 (`scriptnote` 1437, lokissa 4.11. klo 01:10), testideployment `customdeploy_gbb_sub_extension_test`:**
> `mr_subscription_extension: summary (DRY RUN)` →
> `selection: ikkuna=ennen 2026-11-01, ehdokkaita=167, ohitettu_avoin_cr=0, ohitettu_ei_linkkia=2, ohitettu_maksettu=0;`
> `would_create=167, ohitettu_hinta0_ei_tapaa=0, ohitettu_katettu=0, NOT_PRICED=0, NO_EMPLOYER=0, MISSED_MONTHS=0, END_NOT_MONTH_END=0, virheet=0`
> — **täsmälleen alla ennustettu rivi**, ei `EI_TASMAA`-päätettä, ei `luotu=`-laskuria.
> 168 lokiriviä, kaikki AUDIT: 167 `WOULD_CREATE` + yhteenveto. **0 ERROR-riviä.**
> **Mitään ei kirjoitettu:** tyypin 7 CR:iä on luotu 3.–4.11. neljä, kaikki ihmisen tekemiä (3 Serres-paketin *2A - jälkiveloitus*
> ja 1 *CR7396 - Jälkiveloitus 2*), eikä yksikään ole ext2:n nimimallia *… - pidennys - jälkiveloitus*.
> Pistokokeet hinnoittelusta: B018829 `hinta_netto=131.45, huoltohyvitys=0, maksettava_netto=131.45`, B020745 87,10 ja B026850 129,03 —
> samat kuin rekisterin hinnat, huoltosumma 0 → ei hyvitystä (säännöt 9–10 oikein).
> **Tämä on ensimmäinen kerta, kun kartoitusvaihe (hinnoittelu ja päätös) on ajettu NetSuitessa** — 13.10. lokakuun ikkunalla
> ehdokkaita oli 0, joten vaihe jäi todentamatta. Kirjoitusten osuus (`record.create`, päivämääräkentät) on yhä ajamatta: se on 9.11.
>
> **1. Todennettu ennen ajoa**
> - **Testit 68/68 läpi nykyisillä kirjastoilla.** `test/run_tests.js` lataa oikeat sisartiedostot, ei kopioita:
>   `lib_gbb_redemption_price.js` ja `lib_gbb_helsinki_date.js` 1479:n reposta (`b2fb0a6`, **julkaisu C 27.10.**) ja
>   `gbb_mr_redemption_sync2.js` 1480:n reposta (`58a1bdd`, K2). Edellinen testiajo 13.10. oli vielä julkaisua C
>   edeltävää kirjastoa vasten, joten tämä on uusi tieto: **ext2 on yhteensopiva nykyisen hinnoittelukirjaston kanssa**
>   ja ehto 6:n SQL-fragmentit täsmäävät yhä 1480:een merkki merkiltä (testi vertaa ne).
> - **File Cabinet vastaa repoa.** 372442 `mr_subscription_extension.js` 14 144 tavua ja 505980 `gbb_ext2_paatos.js`
>   22 083 tavua, molemmat 13.10. klo 15:26 — tavulleen samat kuin repon tiedostot, ja repo on muuttumaton 13.10. jälkeen.
> - **Deploymentit:** `customdeploy_gbb_sub_extension` ja `customdeploy_gbb_sub_extension_test` molemmat `NOTSCHEDULED`,
>   `isdeployed` = T. Parametreja ei voi lukea SuiteQL:llä.
>
> **2. Ennuste marraskuun ikkunalle (skriptin omat kyselyt tuotantodataa vasten 4.11., `kk_alku` = 2026-11-01)**
>
> | Kohta | Arvo |
> |---|---|
> | Ehdot 1–4 läpäisevät (`perus`) | **169** |
> | − `ohitettu_avoin_cr` (ehto 5) | **0** |
> | − `ohitettu_ei_linkkia` (ehto 5b) | **2** |
> | − `ohitettu_maksettu` (ehto 6) | **0** |
> | **= `ehdokkaita`** | **167** |
> | Kartoitus: `would_create` / `luotu` | **167** |
> | `ohitettu_hinta0_ei_tapaa`, `ohitettu_katettu`, `NOT_PRICED`, `NO_EMPLOYER`, `MISSED_MONTHS`, `END_NOT_MONTH_END` | **0 kaikki** |
>
> Kaikilla 167:llä `subsc_end_date` = **31.10.2026** (= `edKkLoppu`, ehdot 12–13 läpi), hinta > 0, työnantaja asetettu,
> ja vain yhdellä on negatiivinen huoltosumma. Odotettu yhteenvetorivi:
> `selection: ikkuna=ennen 2026-11-01, ehdokkaita=167, ohitettu_avoin_cr=0, ohitettu_ei_linkkia=2, ohitettu_maksettu=0; would_create=167, …, virheet=0`
> **ilman `EI_TASMAA`-päätettä.** Vertailu: elo–lokakuussa CR:iä syntyi 137, 127 ja 91; 167 on isompi, koska lokakuussa ei ajettu lainkaan.
>
> **3. Dry run (käyttäjä, UI) — aja tämä ensin**
> 1. `customdeploy_gbb_sub_extension_test`: `custscript_gbb_ext_dry_run` = rasti päälle, `custscript_gbb_ext_bike_id` **tyhjä**.
> 2. Save and Execute.
> 3. Lue `scriptnote` (`scripttype = 1437`) ja vertaa yllä olevaan riviin. Dry runissa ei saa olla `luotu=`-laskuria eikä yhtään CR:ää.
>
> **4. Yhden pyörän oikea ajo (ma 9.11.) — ehdotus `custscript_gbb_ext_bike_id` = `20745` (B020745)**
> LVI-Aitta Oy, hinta 87,10 € netto, huoltosumma 0, `subsc_org_end_date` = `subsc_end_date` = 31.10.2026, linkki lähetetty,
> ei aiempaa pidennys-CR:ää eikä tyypin 2/10 CR:ää. **Maksamattomuus todennettu:** Paylink-tilaus 351621 (1.10. erä) on yhä `pending`.
> Vaihtoehdot samoilla ehdoilla: B018829, B021044, B023554, B026850.
>
> **5. Ennen 10.11.** Tuotantodeployment `customdeploy_gbb_sub_extension`: Monthly, päivä 10, klo 03:00, molemmat parametrit tyhjinä,
> ja neljän vanhan parametrin poisto tarkistettava UI:sta.
>
> **Sivuhavainto, ei T61:n este (oma selvitys):** näiden viiden ehdokkaan 1.10. maksulinkki on **noin 80 € brutto pienempi**
> kuin rekisterin nykyinen `end_redemption_price` × 1,255 (B020745: linkki 29,19 €, hinta 87,10 € netto → 109,31 €).
> Syy **ei** ole vanha hyvityslogiikka: 1.10. voimassa ollut kirjasto palautti pidentämättömälle pyörälle hyvityksen 0
> (`months === 0` → `source: 'no-extension'`). 1479:n loki 1.10. on jo pyyhitty (säilytys ~30 vrk), joten ero on selvitettävä
> rekisterin hintakentän historiasta. Koskee koko 1.10. kohorttia, ei vain näitä viittä.

## 2.11.2026 (ma) — RI-rivin vuokrakauden alkupäivä ([ADR 0025](docs/adr/0025-ri-vuokrakauden-alkupaiva.md))

Palkka-CSV:n sarake 8 *"Vuokrakausi alkanut"* näyttää alkuperäisen sopimuksen alkupäivän myös siirretyillä
pyörillä. Oikea päivä kirjoitetaan vain siirtokuukauden riville; 27.08.2026 korjatut **497 syyskuun riviä
palautuivat kaikki** lokakuun ajossa. Todisteet:
[löydös](findings/2026-11-02-ri-vuokrakauden-alkupaiva-palautuu-siirron-jalkeen.md).
Työohje: [`docs/ri-vuokrakauden-alkupaiva-tyoohje.md`](docs/ri-vuokrakauden-alkupaiva-tyoohje.md).

Kenttä `custrecord_gbb_employer_lease_start` on **luotu 2.11.2026 (käyttäjä)** ja todennettu SuiteQL:ssä
(46 771 pyörää, 0 arvoa).

## 1.11.2026 (su) — kuukausiajon esitarkistus (Claude, klo 00:25–00:35 Helsinkiä, vain luku)

Ajettu [`queries/kuukausiajo-tarkistuslista.md`](queries/kuukausiajo-tarkistuslista.md) kohta 0 ja lähtötilanne **ennen** yöajoja.
NetSuiten kello oli 1.11. klo 00:23, lokikello 31.10. klo 15:23 (**ero on nyt 9 h**, ei 10 h, koska Suomen kesäaika päättyi 25.10.).
1480 (00:30), 1479 (08:00) eikä 1452/1453 ollut vielä ajanut: `scriptnote`-rivejä 31.10. lokipäivästä eteenpäin ei ollut yhtään,
ja 1.11. raportointipäivällä oli vain 472 UE:n etukäteen luomaa RI-riviä (massa-ajossa niitä tulee ~33 000).

**Kunnossa ennen ajoa**

| Kohta | Tulos |
|---|---|
| 0 koodi File Cabinetissa | 394006 = 88 959 B, 394008 = 106 538 B (21.10. 13:41), 470259 = 21 949 B (21.10. 16:34). **Täsmää.** |
| 6 tuplarivit 1.11. | **0** |
| T67 luokka C | 10 Ended-riviä olemassa, 0 lipulla (lippu tulee ri_updaten vaiheessa 1c). Odotus ajon jälkeen **10/10 LIPPU**. |
| T84 / B033466 | Rivi 153082 status 6 (Deleted), rivi 155084 Active, `lease_fee_vat0` **tyhjä**. Rekisterissä `curr_subs_rent` = 80,64541833. Odotus: 1b täyttää 80,64541833. |
| T34 / B010533 | RI 126605 Active, 79,6812749, ei lippua. Tapa 2, päättyy 30.11. Odotus: pysyy Activena. |
| T20 / B036939 | `curr_subs_rent` = 59,76095618. **Korjaus voimassa.** |
| T1d / ProMet | B023198, B024587, B024908: ei 1.11. riviä. Odotus: ei synny. |
| OOMI marraskuu ilman tapaa (ADR 0009 2a) | **221** — täsmälleen 26.10. ennuste. Odotus 1480:n ajon jälkeen **0**. |
| Kohta 1 joukko | 154 marraskuussa päättyvää pyörää, joilla on tapa (22.10.: 80). Kasvaa yöllä noin 221:llä. |

### Aamun tarkistus klo 12:15 — yöajot läpi, kuukausiajo yhä ajamatta

**1452 ja 1453 eivät ole ajaneet** (`scriptnote`-rivejä 0). Ne ovat `TESTING`-tilassa ja ajetaan käsin, joten kuukausiajo on yhä edessä,
ja tarkistuslistan kohdat 1–4, 6, 7 ja T67:n lippukysely ajetaan vasta sen jälkeen.

| Ajo | Tulos |
|---|---|
| **1480** 1.11. klo 00:31–00:42 | `tanaan=2026-11-01`, `gbb_lunastus_lib=1.2.0`, `kirjoitettu=536`, `virheet=0`. `tapa1=236 tapa_oomi=145 tapa2=0 paid_at=20 liab_settled_at=457 status2=534 status3=1 ic_asetettu=381`. |
| **1479** 1.11. klo 08:01 | `selected=6` → `SENT=4 SETTLED_MAINT_BUDGET=2 unhandledMapErrors=0`, ERROR-rivejä 0. |

**Todennetut yksittäistapaukset**

| Pyörä | Tulos | Odotus täyttyi |
|---|---|---|
| B046669 (T79) | status 2, tapa 1, `settled` 01.11., `paid_at` tyhjä, IC 30.11. | ✓ ADR 0009 sääntö 2a |
| B010533 (T34) | status 2, tapa 2, `settled` 16.09., IC 30.11. | ✓ |
| B033466 (T84) | status 1, ei tapaa, IC tyhjä | ✓ perumisen jälkeinen tila pitää |
| B042805, B046441 | tapa 3, `eheys=HYVITYS_YLI_PORTAAN`, ei linkkiä | ✓ julkaisu C tuotannossa |
| OOMI marraskuu ilman tapaa | **221 → 0** | ✓ |

**Yhä auki ennen 1452:ta:** CR-jono on ennallaan 22 CR:ää (18 × tyyppi 7 Needs Review, 4 Error) — 1199:n MONTHLY-ajo klo 01:33 ei käsitellyt
niitä uudelleen, mikä on odotettua. **Pending-CR:iä ei ole yhtään**, joten mikään ei muutu kesken ajon. Kolme Warning-riviä (153877–153879)
ovat yhä tilassa 5 — ne ratkeavat vasta ri_updatessa.

### [x] T87 — 18 jälkiveloitus-CR:ää Needs Review -tilassa, lasku jo luotu (30.10.) — **tehty 3.11.2026**

> **Tulos 3.11.2026 (todennettu SuiteQL:llä).** 18/18 CR:ää tilassa 2 Done, laskujen ja hyvitysten täsmäys
> verified (17 sentilleen, pyörän 12572 5,00 € on hallintomaksun ero), juurisyy korjattu ja tuotannossa
> (cr-scripts PR #14), CR 7465 Cancelled ja CR 7591 Done. **CR-jono tiloissa 1/5/6 on nyt 2 riviä:**
> vain vanhat tyypin 13 Errorit 4652 ja 7399 (T73). Yksityiskohdat alla, älä avaa uudelleen.

Tarkistuslistan kohta 0 (CR-jono) palautti **22 CR:ää** tiloissa 1/5/6, kun 22.10. baseline oli 1. Uutta:
- **18 tyypin 7 CR:ää Needs Review** (7560, 7593, 7596, 7599, 7602, 7605, 7608, 7611, 7614, 7617, 7620, 7623, 7626, 7629, 7632, 7635, 7638, 7641),
  kaikki luotu 30.10. Jokainen **loi laskun** (INVGBF1047162–INVGBF1047179) ja jäi sitten tilaan 6 varoituksella
  *"WARNING: subscription line(s) for bike N already have billing history for period(s) 2026-11."*
- Lähde: **17 konsernisiirtopakettia** (tyyppi 13, CR 7561–7577, kaikki Done 30.10.) + Notion-1675 - 2A (CR 7558). Jokaisessa paketissa on
  pari: hyvitys (tyyppi 11, **Done**) ja siirto konserni (tyyppi 9, **Done**). Sama kuvio kuin T78:ssa (CR 7447), jossa hyvitys kumosi laskun
  ja CR päätyi Doneen — **nyt CR jää Needs Review'hun**. Selvitettävä, miksi lopputila eroaa T78:sta ja onko hyvitys kattanut laskun euroilleen.
- Raportointiin nämä eivät tuota rivejä kahdesta syystä: tila ei ole Done, eikä `altname` sisällä sanaa `pidennys` (CLAUDE.md, nimipohjainen reititys).
  Laskut ovat silti olemassa.
- Lisäksi uusia Error-tilaisia: **CR 7465** (tyyppi 2, Notion-1128 - 2C, 26.10.) ja **CR 7591** (tyyppi 3, Notion-1737 - 2H, B044250, 30.10.).
  Vanhat tyypin 13 Errorit 4652 ja 7399 ovat yhä käsittelemättä (T73).

**Valmis kun** 18 CR:n lopputila on selvitetty, laskujen ja hyvitysten täsmäys on todennettu, ja CR 7465 ja 7591 on käsitelty tai kirjattu.

> **Selvitetty 3.11.2026. Jäljellä vain CR 7465 (käyttäjän päätös).**
> Löydös: [`findings/2026-11-03-jalkiveloituksen-laskuvahti-ei-katso-asiakasta.md`](findings/2026-11-03-jalkiveloituksen-laskuvahti-ei-katso-asiakasta.md).
>
> 1. **Lopputila:** kaikki 18 ovat tilassa **2 (Done)**, siirretty **käsin 2.11.2026 klo 13:18–13:30**
>    (`lastmodifiedby` sama henkilö kaikissa). Skripti 1199 ei koskenut niihin — sen loki 1.–3.11.
>    sisältää vain CR 7644/7645:n. CR-jono on nyt **0 Pending, 0 Needs Review, 3 Error** (7465, 4652, 7399).
> 2. **Täsmäys todennettu:** 18 paria, lasku uudelle työnantajalle + hyvitys vanhalle, kaikki tositepäivällä
>    30.10.2026, kausi 1.–30.11.2026. **17 täsmää sentilleen.** Ainoa ero on pyörä **12572**: lasku 120,00 €
>    (Eagle System) vs hyvitys 115,00 € (Rauanheimo) = **5,00 €**, joka on kokonaan hallintomaksun ero
>    (15,94 € vs 11,95 € netto, vuokra sama 79,68 €) — vastaanottavan työnantajan oma hinta, ei virhe.
> 3. **Ero T78:aan oli näennäinen.** CR 7447:n lokissa on **sama varoitus** samalle kuukaudelle; se vain
>    siirrettiin Doneksi käsin jo 27.10. Juurisyy on `cr_invoice_guard.js:95-118`: `checkNoDoubleBilling`
>    hakee pyörän **kaikki** sopimusrivit asiakkaasta riippumatta (sisarfunktio `checkWasBilled` rajaa
>    asiakkaalla), joten siirrossa vanhan työnantajan laskutushistoria laukaisee varoituksen aina.
>    `handler_jalki.js:163-176` ajaa vahdin **vasta laskun luonnin jälkeen** → `needsReview` → tila 6.
>    **Jokainen konsernisiirtopaketti tuottaa jatkossakin yhtä monta Needs Review -CR:ää kuin siinä on
>    pyöriä, lasku jo lähetettynä.**
>    **Korjaus tehty 3.11.2026 (agentti), PR auki `main`iin:** [cr-scripts PR #14](https://github.com/GobybikeFinland/netsuite-subscrption-cr-scripts/pull/14),
>    haara `fix/invoice-guard-customer-scope`, commit `644a7ee`. `npm test` 98/98 (sama kuin lähtötaso).
>    `checkNoDoubleBilling` saa asiakasparametrin ja käyttää `checkWasBilled`in kyselyä; asiakas tulee
>    `handler_jalki`n jo lukemasta `custrecord_cr_next_billto_customer`:ista, ei uutta hakua. Tyhjä asiakas →
>    vanha pyörätasoinen kysely, ei heittoa. Päivitetty myös `CHANGELOG.md`, `docs/scripts/cr_invoice_guard.md`,
>    `docs/scripts/handler_jalki.md` ja `README.md`:n backlog-kohta 10. Testejä ei lisätty: moduuli on AMD ja
>    pelkkää `N/query`/`N/record`-kutsua, eikä rajaus ole puhtaassa saumassa — stub-harness olisi ollut
>    keinotekoinen (n. 40 riviä, tehtävissä jos halutaan).
>    - ✅ **Mergetty ja viety tuotantoon 3.11.2026 (käyttäjä), todennettu SuiteQL:llä:** `cr_invoice_guard.js`
>      (tiedosto 197626) **9 337 B** klo 11:36:46 ja `handler_jalki.js` (183788) **25 380 B** klo 11:37:06 —
>      molemmat täsmälleen paikallisen tiedoston kokoisia ja 20 s sisällä toisistaan, eli pariehto täyttyi.
>      Paikallinen repo synkronoitu `main`iin (`d7ec80d`), koot ennallaan. **Koodia ei ole vielä koeponnistettu:**
>      1199:n viimeinen ajo oli ennen latausta (Helsinki 10:01), Pending-CR:iä on 0 eikä yhtään tyypin 7 CR:ää ole
>      jonossa, joten seuraava ajo klo 16:01 lokittaa vain `Found 0 pending CR(s)`. Ensimmäinen todellinen testi on
>      seuraava konsernisiirtopaketti tai extension 2.0:n (T61) tuottama jälkiveloitus-CR — **lue silloin CR:n
>      `custrecord_cr_automation_logs`: oikea lopputulos on lasku ilman varoitusriviä ja CR Done, ei tila 6.**
>    - ⚠ **Latausjärjestys:** `cr_invoice_guard.js` ja `handler_jalki.js` on vietävä File Cabinettiin **yhdessä**.
>      Signatuuri muuttui, joten vanha handler uutta vahtia vasten välittäisi `crStartDate`:n asiakkaaksi,
>      ei osuisi yhteenkään riviin eikä varoittaisi koskaan.
>    - **Avoin päätös:** `handler_jalki.js:273-284` `assertNotAlreadyBilled()` tekee saman tarkistuksen samalla
>      rajauksella **ennen** laskua ja **heittää**. Korjauksen jälkeen `checkNoDoubleBilling` on lähes
>      redundantti — se voi laueta vain, jos jokin muuttuu näiden kahden välissä, tai `parseHistory`n
>      rikkinäisen JSONin polulla. Poisto on oma päätöksensä, ei osa tätä PR:ää.
> 4. **CR 7591** (tyyppi 3, B044250) on **Done 1.11. klo 15:27**, ja tauko näkyy riveissä: vuokrarivi 108124
>    katkaistu 30.11.2026, uusi rivi 116723 1.6.2027–31.7.2028. Hallintomaksurivi 108125 jatkuu tauon yli
>    ja on laskutettu 12/2026 — **tämä on tarkoituksellista**, `cr_pause_plan.js:92` tauottaa itemin 31 vain
>    kun CR:n `serviceFeePaused` on päällä. Ei toimenpiteitä.
> 5. **CR 7465 → Cancelled 3.11.2026 klo 11:13 (käyttäjä).** CR-jono on nyt **0 Pending, 0 Needs Review,
>    2 Error** — jäljellä vain tyypin 13 Errorit **4652 ja 7399** (T73), molemmissa sama syy:
>    *"No currently active agreement rows found for bike … — cannot determine old customer"* (pyörät 39986 ja 26067).

### ⚠ Kohta 4 (D8): kolme Warning-riviä kolmelle oikealle työnantajalle

Odotus oli *vain Testi Yritys Oy*. 1.11. riveillä on ennen ajoa:

| RI | Pyörä | Työnantaja | Huomio |
|---|---|---|---|
| 153877 | B003043 | The Qt Company Oy | *Vuokrakauden päättymispäivä on muuttunut: 30.09.2026 → 31.10.2026.* |
| 153878 | B011060 | Metsäliitto Osuuskunta, Metsä Wood | sama |
| 153879 | B003650 | Stora Enso Veitsiluoto Oy | sama |

Teksti on T29:n C4-lause, ja pyörät päättyivät 31.10. eli edellisessä kuussa. Odotus: ri_update kääntää rivit Endediksi ja T29:n
`stripProlongationTexts` poistaa C4:n, jolloin Warning häviää. **Jos rivit ovat ajon jälkeen yhä tilassa 5, kolmen työnantajan koko
palkka-aineisto puuttuu CSV:stä — pysäytä ennen 1451:tä.**

> **Toteutui: rivit olivat ajon jälkeen yhä tilassa 5.** C4-lauseen poisto ei lauennut, ja korjaus tehtiin käsin.
> Katso seuraava osio *kuukausiajo ajettu*.

## 1.11.2026 (su) — kuukausiajo ajettu kokonaisuudessaan: 1452 → 1453 → 1451

**Lokikellon ero vaihtui kesken päivän.** Klo 00:25 kirjattu "ero on nyt 9 h" piti silloin paikkansa, mutta
Yhdysvaltain kesäaika päättyi 1.11., joten noin klo 11:00 Helsinkiä jälkeen **ero on taas 10 h**. Päivän
lokirivejä luettaessa: loki 05:59 = Helsinki 15:59. Sama merkintä on väärinpäin
`queries/kuukausiajo-tarkistuslista.md` § 5:ssä ja `docs/laskutusmoottori-701.md` § 7:ssä — **korjattava**.

### Ajojärjestys ja suoritusajat

| # | Skripti | Helsinki | Lokikello | Kesto | Lopputulos |
|---|---|---|---|---|---|
| 1 | **1480** status-sync 2.0 | 00:31–00:42 | 31.10. 15:31–15:42 | 11 min | `kirjoitettu=536 virheet=0` |
| 2 | **1199** CR-käsittelijä (MONTHLY) | 01:33 | 31.10. 16:31 | — | ei Pending-CR:iä, jono ennallaan 22 |
| 3 | **1479** Payment Link | 08:01 | 31.10. 23:01 | ~10 s | `selected=6` → SENT=4, SETTLED_MAINT_BUDGET=2 |
| 4 | **1452** ri_creation | **15:59:04–18:13:15** | 05:59:04–08:13:15 | **2 h 14 min** | `scanned=46650 created=32806 mapErrors=0` |
| 5 | **1453** ri_update | **18:28:14–18:37:03** | 08:28:14–08:37:03 | **8 min 49 s** | `mapErrors=0 reduceErrors=0` |
| 6 | **1451** palkka-CSV | **19:28:48–19:33:05** | 09:28:48–09:33:05 | **4 min 17 s** | `warningRows=0 blockedEmployers=0 totalRIs=33263 filesWritten=3` |
| 7 | **701** laskutusmoottori | **20:31:42–2.11. 02:13:44** | 10:31–16:13 | **5 h 26 min** | 3 529 myyntitilausta, 0 virhettä |
| 8 | **968** SO→lasku | **2.11. 02:14:11–06:53:09** | 16:14–20:53 | **4 h 39 min** | 3 555 laskua / 3 521 680,66 €, 28 `RCRD_HAS_BEEN_CHANGED` |

1452 ja 1453 ajettiin käsin (deploymentit ovat `TESTING`-tilassa, mikä on näillä normaali tila).
**Kumpikaan ei saanut parametreja**: `custscript_gbb_ri_reporting_date` tyhjä → `day < 7` → 1.11.2026,
testipyörä tyhjä, lokikansio ennallaan. Kummassakaan ei ollut `⚠ TEST SCOPE` -riviä.

### 1452 ri_creation — `summarize | done`

```
gbb_lunastus_lib=1.2.0 | scanned=46650 created=32806 converted=47 mapErrors=0
```

| Portti | Tulos |
|---|---|
| `gbb_lunastus_lib` | **1.2.0** — ensimmäinen tuotantoajo 1.2.0:lla, **T11 todennettu** |
| `mapErrors` | 0 |
| `scanned` | 46 650 (1.10.: 46 626) |
| `error`-ämpäri | ei ole |
| ERROR/EMERGENCY-rivit | 0, kaikki AUDIT |

**Ämpärit täsmäävät pyörä pyörältä** — tärkein yksittäinen tarkistus, koska kirjaston heitto kadottaisi
rivin hiljaa ilman lokimerkintää (CLAUDE.md, avoin kohta 2):

| Ämpäri | Määrä |
|---|---|
| active_created_continuing 31 808 + _contract_ended 155 + _new 23 + _warning 4 + ended_created 610 + ended_created_late 206 | **= created 32 806** |
| ended_converted 46 + ended_converted_late 1 | **= converted 47** |
| active_already_exists_continuing 42 + _other_active_status 61 + active_no_start_date 1 (B046850) + active_skipped_paused_exists 22 + ended_already_reported 13 671 | **= 13 797** |
| **32 806 + 47 + 13 797** | **= 46 650 = scanned** |

`created` on 1 056 pienempi kuin lokakuussa (33 862). Selittyy `ended_already_reported=13671`:llä ja lokakuun
lopun kausipäättymisillä, mutta **todettu tietoisesti**, koska tarkistuslista käyttää lokakuun lukua vertailuna.

### 1453 ri_update — `summarize | finished`

```
gbb_lunastus_lib=1.2.0 | mapErrors=0 | reduceErrors=0
1b updated=9 unchanged=32502 | 1c flagged=69 | 1d flagged=0
3a groups=33213 multiRow=53 deleted=0 warned=0 transferPairsProtected=50
employerCheck flagged=3 noEndedRow=0 groupsExemptedFrom3a=3 rowsWarned=3
```

**`1c flagged=69`, kun 1.10. se oli 285 ja niistä 202 oli vääriä (T28). T28-korjaus purri.**
`resolvePendingMarkers | scanned=0` — yhtään `[To-add:`-merkkiriviä ei ollut.

### 701 laskutusmoottori + 968 SO→lasku — todennettu 2.11.2026

Deployment 1363 ajastettiin lopulta **20:30** (ei 22:00). `summaryContext` kertoo työn alkaneen
`2026-11-01T18:31:42Z` = **Helsinki 20:31:42**, eli ajastus laukesi ajallaan — ensimmäinen *lokirivi*
tuli vasta 20:47, koska `getInputData` vei ~16 min. **Kesto `seconds=19588` = 5 h 26 min**,
`yields=18`, `concurrency=1`, `usage=183548`.

| Portti | Tulos |
|---|---|
| 701 lokirivit | 17 652, **kaikki AUDIT — nolla ERROR-riviä** |
| Myyntitilaukset | **3 529** (`reduce END` 3 529 = `Row IDs` 3 529 = `saveSO END` 3 529) |
| Tositepäivä | 01.11.2026 kaikilla; laskutusjakso 1.–31.12.2026 |
| Tallennushäiriöt | 2 kpl, **molemmat itsekorjautuivat** |
| 968 laskut | **3 501 onnistumisriviä + 28 `RCRD_HAS_BEEN_CHANGED`** |
| Laskuja trandate 1.11.2026 | **3 555 kpl / 3 521 680,66 €** |
| Myyntitilausten tila | 3 555/3 555 **Billed** — yksikään ei jäänyt laskuttamatta |

**Kaksi 701:n tallennushäiriötä eivät tuottaneet tuplia.** 12:35:33 `UNEXPECTED_ERROR` → skripti tarkisti
olemassaolon ja löysi `SO already created despite error = 813375`, eli tilaus oli syntynyt eikä sitä luotu
uudelleen. 13:53:39 `SSS_CONNECTION_TIME_OUT` → `Retrying SO save | Attempt 2`, joka onnistui.

**968:n 28 virhettä eivät kadottaneet yhtään laskua.** `sta_mr_transform_agreement_so_to_invoice.js:40-55`
nielee virheen eikä yritä uudelleen, joten riski oli todellinen — mutta kaikki 3 555 myyntitilausta ovat
tilassa **Billed**, ja laskuja on täsmälleen yhtä monta kuin tilauksia. Tilaus ei voi olla Billed ilman
laskua, joten tuplia tai puuttuvia ei ole kumpaankaan suuntaan. Syy on kilpailutilanne: laskuhistorian
kirjoitus muutti samoja tietueita samaan aikaan (61 626 sopimusriviä päivittyi klo 02–07), mikä on juuri
`RCRD_HAS_BEEN_CHANGED`:n aiheuttaja.

**Laskuhistoria päivittyi**, vaikka skripti 967 ei lokittanut mitään: 61 626 sopimusriviä, joilla
`custrecord_sta_ca_row_invoicehistory` sisältää `2026-12`, on muokattu 2.11. klo 02–07.

**Huomio, ei este: laskutus laski lokakuusta.**

| | 1.10.2026 | 1.11.2026 | Muutos |
|---|---|---|---|
| Laskuja | 3 864 | 3 555 | **−309 (−8,0 %)** |
| Summa | 3 719 993,90 € | 3 521 680,66 € | **−198 313,24 € (−5,3 %)** |
| Keskilasku | 962,73 € | 990,63 € | +2,9 % |

Keskilasku **nousi**, joten pudotus on asiakasmäärässä: 309 työnantajaa vähemmän sai laskun. Se on linjassa
`created`-luvun 1 056 pudotuksen kanssa (kausipäättymiset lokakuun lopussa), mutta **lukua ei ole
todennettu työnantajatasolla** — tee vertailu ennen kuin käytät sitä mihinkään.

---

## Ajojen välissä tehty

### Ennen 1452:ta — esitarkistukset

Kirjattu yllä omissa osioissaan (klo 00:25 ja 12:15). Lopputulos: **ei estettä**. Koodikoot täsmäsivät,
Pending-CR:iä ei ollut yhtään (mikään ei muutu kesken ajon), 1480 ja 1479 olivat ajaneet, tuplarivejä 0,
OOMI 221 → 0. Lisäksi todettiin **ennen ajoa**, että Serres Oy:n kolme pyörää tulevat tuottamaan Warning-rivit.

### 1452 → 1453 — porttitarkistus

`summarize`-riviltä todennettiin ennen 1453:n käynnistystä: kirjastoversio, `mapErrors=0`, `scanned`
oikeaa kokoluokkaa, ei `error`-ämpäriä, ei ERROR/EMERGENCY-rivejä, ei TEST SCOPE -rajausta.

> **SuiteQL-ansa, joka maksoi useita kyselyitä.** `scriptnote`-taulun `summarize`-riviä **ei saa ulos
> tavallisella rivikyselyllä** — kysely palauttaa 0 riviä, vaikka `totalResults` väittää rivin olevan
> olemassa. Aggregaatti lukee sen ongelmitta:
> `SELECT MAX(title), MAX(SUBSTR(detail,1,400)) FROM scriptnote WHERE scripttype = 1452 AND date >= ...`
> Myös `GROUP BY TO_CHAR(date,'HH24:MI:SS')` toimii, kun pitää paikantaa milloin rivi syntyi.
> Lisättäväksi `queries/suiteql-tuki.md`:hen.

### 1453 → 1451 — seitsemän Warning-riviä käsiteltiin yksitellen

Ajon jälkeen Warning-rivejä oli **7 viidellä työnantajalla**, ja D8:n takia ne pidättivät **245 Active-riviä
eli 19 674,25 € (alv 0)** koko palkka-aineistosta. Kaikki seitsemän käsiteltiin; **CSV ajettiin 0 Warning-rivillä.**

| RI | Pyörä | Työnantaja | Tehty | Peruste |
|---|---|---|---|---|
| 153877 | B003043 | The Qt Company Oy | Pari-rivin **153779** *lease period end date* → 31.10.2026, rivi → **Deleted** | Samalle pyörälle kaksi riviä: Ended-rivi vanhalla päättymispäivällä ja C4-Warning. Oikea tieto Ended-riville, päällekkäinen pois. |
| 153878 | B011060 | Metsäliitto, Metsä Wood | Pari-rivin **153782** päättymispäivä → 31.10.2026, rivi → **Deleted** | Sama kuvio. |
| 153879 | B003650 | Stora Enso Veitsiluoto Oy | → **Deleted** | Sama C4-kuvio. |
| 172974 | B027115 | Esperi Care Oy | Warning → **Paused** | Pyörää ei laskuteta marraskuusta alkaen; Paused pitää raportoinnin ja laskutuksen yhdenmukaisina. **Syy ei kuitenkaan ole tauko — ks. T93.** |
| 183921 | B041290 | *Serres Oy* → **Paree Group Oy** | Tila → **Active**, vuokra **79,6813** | Ks. Serres-päätös alla. |
| 183922 | B041292 | *Serres Oy* → **Paree Group Oy** | Tila → **Active**, vuokra **80,6454** | " |
| 184719 | B042213 | *Serres Oy* → **Paree Group Oy** | Tila → **Active**, vuokra **80,6454** | " |

**Vanha odotus ei toteutunut.** Aamun kirjauksessa odotettiin, että ri_update kääntää rivit 153877–153879
Endediksi ja T29:n `stripProlongationTexts` poistaa C4-lauseen, jolloin Warning häviää. **Kaikki kolme olivat
ajon jälkeen yhä tilassa 5**, ja korjaus tehtiin käsin. C4:n poiston laukeamattomuus näillä riveillä on oma
selvitettävä asiansa T29:n yhteydessä.

#### Serres Oy — päätös ja peruste

Rekisterin työnantaja vaihdettiin käsin Paree Group Oy → Serres Oy **13.10.2026**, mutta **muutosilmoitusta ei
koskaan tehty** eivätkä sopimusrivit siirtyneet. Siksi `lease_fee_vat0` oli 0 ja rivit menivät Warningiin
(sama mekanismi kuin **T21**).

Harkittiin siirtopaketin tekemistä samana iltana ennen 701:tä. **Hylättiin**, koska: **T87** on kaksi päivää
vanha ja selittämätön (30.10. tehdyt 17 siirtopakettia tuottivat 18 tyypin 7 CR:ää, jotka loivat laskun ja
jäivät Needs Review'hun varoituksella *"already have billing history for period(s) 2026-11"* — sama kuukausi,
jota paketti korjaisi); 1199:n seuraava ajastettu ajo oli vasta 23:01 eli 701:n jälkeen; verovapaus pitäisi
kääntää käsin; **eikä se olisi poistanut illan CSV-estettä**, koska olemassa olevat Warning-rivit eivät muutu
siirrosta ja UE loisi uudet `[To-add:]`-rivit, jotka vaatisivat ri_updaten uudelleenajon.

**Valittu ratkaisu: raportoidaan kuten lokakuussa.** Lokakuun rivit (147611, 147612, 148439) olivat kaikki
Paree Group Oy:llä Active-tilassa hinnoilla 79,6813 / 80,6454 / 80,6454 — rekisteri vaihdettiin vasta 13.10.
eli lokakuun ajon jälkeen. Illan 701-ajo laskuttaa joulukuun sopimukselta **5238, asiakkaana Paree Group Oy**,
ja rivien hinnat täsmäävät senttilleen. **Laskutus ja raportointi ovat siis yhdenmukaiset.** Korjaus tehdään
takautuvasti siirtopaketilla (ks. T94).

> ⚠ **Älä aja ri_updatea uudelleen tämän kuukauden riveille.** `employerFieldCheck` merkitsi ajossa 3 riviä
> (`rowsWarned=3`) — nämä samat — joten uusi ajo kääntäisi käsin korjatut Serres-rivit takaisin Warningiksi.

### Laskutusmoottorin ajastus siirrettiin 19:30 → 22:00

Deployment `customdeploy_sta_mr_agreement_invoicing` (SuiteQL **`primarykey` 1363**, ei `id` —
`scriptdeployment.id` on skriptikohtainen juokseva numero, 701:llä 1 ja 2) asetettiin SingleEventinä
**1.11.2026 klo 22:00**. Syy: ri_update ja CSV saavat jonon rauhassa.

**Ajastuskenttä on Helsingin aikaa, ei lokikelloa.** Todiste: 1479 on ajastettu klo 08:00 ja sen lokirivit
ovat 30.10. ja 31.10. klo 23:01 lokiaikaa. `recurrence` ei näy SuiteQL:ssä, joten toistuvuutta ei voi todentaa
kannasta — vain status (SCHEDULED, versio 16).

Kaikki raportointideploymentit ja 701 ovat samassa altaassa (`processorpool` script, `queueid` 1,
`concurrencylimit` 1, `yieldaftermins` 60). **Prioriteetti eroaa: 701 = 1, raportointi ja laskutusketju = 2.**
Kumpi on korkeampi ei selvinnyt (`BUILTIN.DF` ei toimi tähän kenttään). Jos 1 on korkeampi, 701 ohittaisi
raportoinnin joka tunnin yield-kohdassa — lisäsyy pitää ajot erillään.

### Lopputila ennen 1451:tä

| Tila | Rivejä |
|---|---|
| 1 Active | 32 011 |
| 2 Active/New | 83 |
| 3 Paused | 23 |
| 4 Ended | 1 146 |
| **5 Warning** | **0** |
| 6 Deleted | 20 |
| **Yhteensä** | **33 283** |

Tuplarivitarkistus (kohta 6) samassa yhteydessä: **0 tuplaa** (sama pyörä + työnantaja, tilat 1/2).

### [x] T93 — B027115: aktiivinen kausi ilman vuokrariviä 1.11.2026 alkaen — **ratkaistu 1.11.2026**

> **Tulos 1.11.2026 (Notion 1211):** Kyseessä on Piia Nattilan palkaton jakso 1.10.2026–30.04.2027, joka
> kestää sopimuksen loppuun asti (`subsc_end_date` = 30.04.2027). Jatkoriviä ei tarvita (vastaa B016051 / T17).
> Toimenpiteet hallintamaksurivin sulkemisesta ja hyvityksistä siirretty **T91:een**.

### [x] T94 — Serres Oy: siirtopaketti tehtävä takautuvasti — **tehty 3.11.2026**

Kolme pyörää (**B041290, B041292, B042213**) on rekisterissä Serres Oy:llä 13.10.2026 alkaen, mutta
sopimusrivit ovat yhä **sopimuksella 5238, asiakkaana Paree Group Oy** (rivit 97538–97541, 97546–97549,
100842–100845, kaikki rivitilassa 1). Marraskuu 2026 raportoitiin ja joulukuu laskutetaan Paree Groupille.

Malli: **T21:n CR 6888** (sama Paree Group → Serres -tapaus): tyyppi 1 `start_date` = ensimmäinen laskuttamaton
kuukausi, parit tyyppi 11 (hyvitys) + tyyppi 7 (jälkiveloitus) korjaavat jo laskutetut kuukaudet.

Tehtävä paketti: tyyppi 1 **`start_date` = 01.01.2027** (joulukuu laskutetaan 1.11. ajossa, joten ensimmäinen
laskuttamaton kuukausi on tammikuu), parit 11 + 7 kattamaan ne kuukaudet, joilta siirto halutaan voimaan.
**Muista:** tyypin 1 Siirto TA:ssa `custrecord_gbb_verovapaa` on käännettävä T → F käsin sekä rekisteriin että
RI-riveille — mikään repo ei automatisoi sitä. **Selvitä T87 ensin**, koska sen 18 Needs Review -CR:ää syntyivät
juuri tästä mekanismista.

> **Tehty 3.11.2026 klo 16:01–16:03 (käyttäjä), todennettu SuiteQL:llä 3.11.**
>
> | Mitä | Tulos |
> |---|---|
> | CR:t | **7646–7654, kaikki Done.** Pyörää kohti tyyppi 1 (`start_date` 01.01.2027, `official_end_date` 30.09.2026, `end_date_of_old_sub` 31.12.2026) + tyyppi 11 ja tyyppi 7, molemmat kaudelle 01.10.–31.12.2026 |
> | Sopimusrivit | Pareen rivit (97538/97539, 97546/97547, 100842/100843) katkaistu **31.12.2026**; uudet Serres-rivit **116726–116731** alkavat 01.01.2027, rivitila 1, hinnat 79,6813 / 80,6454 / 80,6454 |
> | Raha | Hyvitykset Pareelle **CRMGBF0004277–0004279** (−352,20 / −348,57 / −352,20) ja laskut Serresille **INVGBF1050719 / 1050721 / 1050722** (360,00 / 363,63 / 363,63), kaikki tositepäivällä 03.11.2026 |
> | Summaero **selvitetty, ei virhe** | Pari pyörittäin: B041290 −348,57 ↔ 360,00, B041292 ja B042213 −352,20 ↔ 363,63. Ero on **joka parissa 11,43 € (3 × 9,12 € netto)** ja tulee kokonaan hallintomaksusta: Paree 12,9004 €/kk, Serres 15,94 €/kk. Vuokra on molemmilla puolilla sama sentilleen. Sama kuvio kuin T87:n pyörällä 12572 |
> | Verovapaus | `F` sekä rekisterissä (kaikki kolme) että RI-riveillä 183921, 183922, 184719 ja 188798–188803 — käsin kääntöä ei tarvittu |
> | Marraskuun rivit | 183921, 183922, 184719 yhä **Active**, vuokrat 79,6813 / 80,6454 / 80,6454. ⚠ Muistutus pysyy: **älä aja `ri_update`a uudelleen marraskuun riveille** — `employerFieldCheck` merkitsi juuri nämä (`rowsWarned=3`) |
>
> **Jälkiseuranta: T99.** UE loi samalla joulukuun RI-parit, ja New-rivien vuokra on väärä.

### [x] T99 — Siirtopaketin joulukuun RI/New-rivit hinnoiteltiin tynkärivistä — **korjattu ja todennettu 4.11.2026**

**Löydetty 3.11.2026** T94:n todennuksessa. Kun CR 7646/7649/7652 (tyyppi 1) meni Doneksi klo 16:01, UE loi
joulukuun raportointiparit: Ended vanhalle työnantajalle ja Active/New uudelle. **Ended-rivien vuokra on oikea,
New-rivien ei ole:**

| Pyörä | Ended (Paree) | New (Serres) | Rekisterin `curr_subs_rent` | Mistä New-rivin hinta tuli |
|---|---|---|---|---|
| B041290 | 188802, **79,6813** | 188803, **10,6242** | 79,6813 | rivi 97540, kausi **01.06.2028–30.06.2028** |
| B041292 | 188798, **80,6454** | 188799, **51,0754** | 80,6454 | rivi 97548, kausi 01.06.2028–30.06.2028 |
| B042213 | 188800, **80,6454** | 188801, **8,0645** | 80,6454 | rivi 100844, kausi 01.04.2028–30.04.2028 |

New-rivi on siis poiminut hinnan sopimuksen **viimeisen vajaan kuukauden tynkärivistä**, ei voimassa olevasta
vuokrarivistä eikä rekisteristä. Rivit ovat tilassa 2 (Active/New), huomio *"Sopimus alkanut takautuvasti."*

**Juurisyy selvitetty 4.11.2026:**
1. **Aikajänne-epäsuhta:** Uuden työnantajan (Serres) sopimusrivit luotiin alkamaan 01.01.2027 (koska joulukuu oli ehditty laskuttaa Pareelta 1.11.). Kun UE loi raportointirivin päivälle 01.12.2026, Serresillä ei ollut kyseisenä päivänä voimassa olevaa sopimusriviä.
2. **Päivämääräbugi `findLeaseFee`:ssä (`ue_reporting_item_transfers.js:215-216`):** Funktio käytti `new Date(startDate)` suomalaisiin `DD.MM.YYYY`-merkkijonoihin, mikä palauttaa `NaN`. Koska `endMs` oli `NaN`, `ongoing`-suodatus ei löytänyt mitään, ja lajittelu vertaili `NaN - NaN`, jolloin sort palautti ensimmäisen hakutuloksen (`allLines[0]`).
3. **Tynkärivi kärjessä:** Koska tynkärivin internal ID oli vanhempana rivinä pienempi kuin uuden 01.01.2027 alkavan rivin, se tuli hakutuloksessa ensimmäisenä ja sen hinta valittiin.
4. **Miksi ei korjaantunut itsestään:** Joulukuun kuukausiajoa (`ri_update`) ei ole vielä ajettu (tänään on 4.11.). `ri_update` vaihe 1b vertaa hintoja ja korjaisi tämän 1.12. ajossa, mutta odottaminen jättäisi kannan epäpuhtaaksi.

**Laajuus tarkistettu 4.11.2026:** Koko NetSuiten kannassa oli 01.12.2026 vain 10 Active/New-riviä, joista muilla 7:llä hinta on normaali (~80 €). Ongelma koskee vain näitä 3 riviä.

**Korjausvalmistelu:**
- CSV-importti ja ohje luotu: [`imports/2026-11-04-ri-joulukuu-serres-hinnat/`](imports/2026-11-04-ri-joulukuu-serres-hinnat/README.md) (`01-ri-joulukuu-serres-hinnat.csv`).

**Tehtävä**
1. [x] Aja hintakorjaus NetSuiteen (ajettu ja todennettu SuiteQL:llä 4.11.2026: 188803 = 79,6813, 188799 = 80,6454, 188801 = 80,6454).
2. [x] Päätä, kuuluuko joulukuu Serresille: Kyllä, raportointi ja laskutus pidetään samassa linjassa (laskutus siirrettiin Serresille hyvityksellä ja jälkivelotuksella T94:ssä).
3. [x] Etsi juurisyy omistavasta reposta (`ue_reporting_item_transfers.js` korjattu ja viety File Cabinetiin 4.11.2026).

**Valmis.** Kolmen rivin vuokrat ovat nyt oikein NetSuitessa, juurisyy on korjattu `netsuite-monthly-reporting`-repossa ja todennusajotehtävä T101 on luotu.

## 1.11.2026 (su) — laskutusmoottorin esitarkistuksen löydökset (T88–T91)

Tarkistettu laskutusmoottorin (701) ajon alla. Moottorin toiminta on nyt kuvattu
[`docs/laskutusmoottori-701.md`](docs/laskutusmoottori-701.md) — **lue se ennen kuin tartut näihin**,
erityisesti § 3 (rivitila 1 on laskutusportti) ja § 4 (tyhjä laskutushistoria laskuttaa takautuvasti).
T88 on rahakysymys, T89–T91 ovat alilaskutusta. **T89 ja T90 kannattaa korjata ennen illan ajoa**,
jolloin moottori hoitaa puuttuvat kuukaudet itse; T88 ja T91 vaativat ihmisen päätöksen.

### [x] T88 — B016922: maksettu loppulunastus ja kausi palautettu aktiiviseksi 31.1.2027 asti — **selvitetty ja kuitattu 5.11.2026**

Pyörä lunastettiin kauden lopussa ja **asiakas maksoi 27,01 € (brutto) 30.10.2026**: maksupyyntö
22414, `pl_status` *completed*, `ns_status` 3, SO **810542** + asiakastalletus **810543**, tuote
*Työsuhdepyörän loppulunastus*. Rekisterissä `liab_settle_method` = 1, `liab_settled_at` =
`redemption_paid_at` = 30.10.2026, `eredem_link_sent` = T, `end_redemption_price` 74,10 €.

> [!NOTE]
> **Selvitys ja todennus 5.11.2026:**
>
> 1. **Mitä tapahtui:** Niina Mouhu (Rinnekodit Oy) maksoi loppulunastuksesta 27,01 € brutto 30.10.2026.
>    1.11.2026 rekisterin `subsc_end_date` siirrettiin 31.1.2027:ään ja tila palautettiin 1:ksi (Active),
>    ja sopimusrivit 72566/72567 jatkuvat 31.1.2027 asti.
> 2. **Miksi tapahtui:** 6.5.2026 huoltopidennysskripti oli luonut huoltokertymän (266,93 €) perusteella
>    5 kuukauden pidennysrivit (72566/72567) ajalle 1.9.2026–31.1.2027, mutta rekisterin `subsc_end_date` oli
>    jäänyt päivittämättä ja luki virheellisesti 30.11.2026 (vain 3 kk pidennys). Tämän vuoksi skripti 1479
>    lähetti loppulunastuslinkin 30.10.2026 luullen sopimuksen päättyvän 30.11.2026.
> 3. **Lopputulos:**
>    - **Maksettu summa (27,01 € brutto) on täysin oikein:** se oli laskettu jo valmiiksi oikean 5 kk
>      huoltoportaan mukaan (porras 5 max 319,51 € − 266,93 € = 52,58 € hyvitys; 74,10 € − 52,58 € = 21,52 €
>      netto + 25,5 % ALV = 27,01 € brutto).
>    - **Ei toimenpiteitä NetSuitessa:** Asiakas vain maksoi lunastuksensa ennakkoon. Rekisteri pidetään nykyisessä
>      Active-tilassa ja kausi jatkuu 31.1.2027 asti.
>    - **Uutta linkkiä ei lähetetä:** `eredem_link_sent = T` ja maksupyyntö on *Completed*, joten skripti 1479 ohittaa pyörän.
>    - **Laskutus ja palkkavähennys:** Rinnekodit Oy:n normaali vuokralaskutus (ja työntekijän palkkavähennys) pyörii
>      31.1.2027 asti (marraskuu maksettu, joulukuu laskutettu laskulla `INVGBF1050419`, tammikuu laskutetaan 1.12.).
>    - **Päättyminen:** Status-sync 2.0 (1480) kääntää pyörän tilaan 2 (Redeemed) tammikuussa 2027, jolloin kauppakirja
>      lähtee asiakkaalle. Tehtävä valmis.

### [x] T89 — B023943: vakuutuslunastuksen perumisen korvaavat rivit ovat passiivisia — **korjattu 1.11.2026**

Vakuutuslunastus (tyypin 2 CR 5405 + hyvitys 5406) **peruttiin** tyypin 10 CR:llä 7152
(*Vakuutuslunastuksen peruminen*, Done). Tyypillä 10 **ei ole käsittelijää missään repossa**
(CLAUDE.md), joten rivit tehtiin käsin 8.10.2026:

| Rivi | Item | Kausi | Rivitila | `isinactive` |
|---|---|---|---|---|
| 116487 | 30 | 1.11.2026–31.8.2028 | 1 | **T** |
| 116488 | 31 | 1.11.2026–**31.8.2026** | 2 | **T** |

Molemmat ovat passiivisia, ja 116488:n loppupäivä on **ennen sen alkupäivää** (ilmeinen kirjoitus-
virhe 31.8.2028:sta); automaattinen rivien sulkeminen käänsi sen rivitilaan 2 jo 9.10. klo 03:01.
Vanhat rivit 13633/48338 päättyivät 30.9.2026. Pyörä on Active 31.8.2028 asti, mutta sillä ei ole
**yhtään laskutettavaa riviä** — mitään ei ole laskutettu 10/2026 alkaen.

Korjaus: 116488:n loppupäivä → 31.8.2028, rivitila → 1, `isinactive` → F; 116487 `isinactive` → F.
**Jos tämä tehdään ennen illan ajoa**, laskutushistoria on tyhjä ja catch-up laskuttaa sekä
marraskuun että joulukuun (`docs/laskutusmoottori-701.md` § 4). Lokakuu jää silti väliin, koska
rivit alkavat 1.11. — tarkista, kuuluuko lokakuu laskuttaa. **Valmis kun** rivit ovat aktiivisia
rivitilassa 1 ja seuraava ajo on tuottanut niille laskurivit.

> [!NOTE]
> **Tehty ja todennettu 1.11.2026 (käyttäjä).** 116487 aktivoitiin klo 13:55 ja 116488:n
> loppupäivä korjattiin 31.8.2028:ksi klo 14:08. Molemmat ovat nyt rivitilassa 1, aktiivisia,
> kausi 1.11.2026–31.8.2028. Välivaiheessa 116488:n loppupäivä oli vielä menneisyydessä, mikä
> olisi johtanut siihen, että 702 olisi sulkenut ja passivoinut rivin uudelleen yöllä klo 03:00 —
> **pelkkä aktivointi ei olisi riittänyt** (ks. T92).
>
> **Odotus illan ajosta:** laskutushistoria on tyhjä ja rivit alkavat 1.11.2026 eli ennen
> laskutettavaa jaksoa 1.12.2026, joten catch-up tuottaa molemmille kaksi riviä — 1.–30.11.2026 ja
> 1.–31.12.2026, yhteensä noin 185,20 € netto. Tarkista ajon jälkeen, että rivien
> laskutushistoriaan tuli `2026-12-01` (catch-up-kuukausi **ei** kirjaudu, ks.
> `docs/laskutusmoottori-701.md` § 4). **Avoin:** lokakuu 2026 jää yhä kattamatta — vanhat rivit
> päättyivät 30.9.2026 ja uudet alkavat 1.11.2026. Päätettävä erikseen, kuuluuko lokakuu laskuttaa.

### [x] T90 — B006288: sopimusrivit loppuvat 30.11.2026, vaikka kausi jatkuu 28.2.2027 — **korjattu 1.11.2026**

Rivit 79694 (item 30) ja 79695 (item 31) ovat rivitilassa 1 ja päättyvät **30.11.2026**.
Rekisterin `subsc_end_date` on **28.2.2027**. Jatkorivejä ei ole, eikä pyörällä ole **yhtään
CR:ää** (ei siis välikuukausitaukoa, joka selitti 19 muuta vastaavaa osumaa). Rivit on katkottu
aiemminkin käsin: 1.12.2025–28.2.2026 → 1.3.–31.8.2026 → 1.9.–30.11.2026 (viimeisen loi Ricardo
Oksa 15.6.2026).

Ilman jatkorivejä **joulu–helmikuu jää kokonaan laskuttamatta**, noin 92,60 € netto/kk eli ~278 €.

**Korjaustapa (päätetty 1.11.2026): siirrä rivien 79694 ja 79695 loppupäivä 28.2.2027:ään — älä
luo uusia rivejä.** Perustelut, todennettu koodista ja datasta:

- **Ei takautuvan laskutuksen riskiä.** Riveillä on laskutushistoria (9–11/2026), joten
  catch-up-ehto `!row.invoiceHistory` ei täyty (`invoice.functions.js:200`). Uudella rivillä
  historia olisi tyhjä, ja jos sen alkupäivä näppäiltäisiin vahingossa menneisyyteen, moottori
  laskuttaisi kaikki väliin jääneet kuukaudet kerralla.
- **Laskutushistoria pysyy yhtenäisenä yhdellä rivillä.** `handler_hyvitys` ja
  `cr_invoice_guard.checkWasBilled` etsivät kuukautta rivin historiasta; kauden pilkkominen
  useaksi riviksi on juuri se, mikä tekee hyvitysten hinnoittelusta vaikeaa (ADR 0023, T75).
- **Estää 702:n sulkemisen.** Loppupäivällä 30.11.2026 skripti 702 sulkee ja passivoi molemmat
  rivit **1.12.2026 n. klo 03:00**. Pidennys poistaa senkin.
- **Moottori hyväksyy rivin.** Haun ehto B vaatii loppupäivän olevan tätä päivää myöhemmin, ja
  `preProcessAgreementLines:693` vaatii, ettei loppupäivä ole ennen laskutettavaa jaksoa — 28.2.2027
  täyttää molemmat joulu-, tammi- ja helmikuulle.
- **Ei päällekkäisyyttä.** Pyörällä ei ole muita rivitilan 1 rivejä; aiemmat jaksot
  (20642/55347, 69759/69760) ovat suljettuja ja passiivisia.
- **Hinta ei muutu.** Kaikilla kolmella aiemmalla jaksolla on sama hinta (80,6454 ja 11,9522),
  joten pilkkominen ei ole koskaan kantanut uutta hintaa — uusi rivi ei toisi mitään, mitä
  nykyisellä ei jo ole.

Huom. käsittelijöiden loppupäivävartija ("rivin loppupäivää ei koskaan työnnetä eteenpäin") koskee
**CR-käsittelijöitä**, ei käsin tehtyä muokkausta, joten mikään automatiikka ei peru pidennystä.

**Valmis kun** 79694 ja 79695 päättyvät 28.2.2027 ja laskutusajo on tuottanut niille joulukuun
rivin (historiaan ilmestyy `2026-12-01`).

> [!NOTE]
> **Tehty 1.11.2026 klo 15:14 (käyttäjä), todennettu.** Molemmat rivit päättyvät nyt 28.2.2027,
> rivitila 1, aktiivisia, laskutushistoria ennallaan (9–11/2026). Jäljellä vain illan ajon
> jälkitarkistus.
>
> **Sivuvaikutus, joka kannattaa tietää:** tallennus käyttöliittymässä kirjoitti
> `custrecord_sta_ca_row_price_month` -kentän uudelleen arvoon `custrecord_sta_ca_row_price / 12`.
> 79694: 80,64541833 → **80,64583333**, 79695: 11,95219124 → **11,9525**. Sama tapahtui B033217:n
> riville 76654 aiemmin samana päivänä. Koskemattomilla riveillä (esim. 22039, 34818, 69523) on yhä
> vanha arvo, vaikka vuosihinta on sama. Ero on 0,0003–0,0004 €/kk eli pyöristyy senttiin
> identtisesti, joten laskuihin, raportointiin eikä käsittelijöiden senttitason vertailuun (T75) se
> ei vaikuta — mutta eksakti hintavertailu näkee eron, ja tämä selittää T78:ssa havaitun
> "desimaaliongelman". **Muokatun rivin muuttunut kuukausihinta ei siis ole merkki siitä, että joku
> olisi muuttanut hintaa.**

### [x] T92 — Sopimusrivit, joiden loppupäivä on ennen alkupäivää (4 pyörää) — **tehty ja todennettu 1.11.2026**

**Kuka sulkee rivejä ja miksi** (todennettu lähdekoodista 1.11.2026):
`sta_mr_agreement_product_inactivate.js`, skripti **702**
(`customdeploy_sta_mr_agreement_prod_in_sc`, SCHEDULED, **päivittäin n. klo 03:00 Helsinkiä** —
`scriptnote` 18:01 lokiaikaa). Se lataa parametrin `custscript_sta_agrmnt_prod_in` osoittaman
tallennetun haun ja katsoo **vain rivin loppupäivää**:

| Ehto | Teko |
|---|---|
| loppupäivä **ennen tätä päivää** | `custrecord_sta_ca_row_status` = 2 **ja `isinactive` = T** |
| loppupäivä **tänään** | `custrecord_sta_ca_row_status` = 2 (rivi jää aktiiviseksi) |

Alkupäivää se ei katso lainkaan. Siksi B023943:n rivi 116488 (alku 1.11.2026, loppu **31.8.2026**,
kirjoitusvirhe 31.8.2028:sta) suljettiin ja passivoitiin **9.10.2026 klo 03:01**, päivä sen jälkeen
kun rivi oli luotu. Sama skripti sulki B027115:n vuokrarivin 71520 1.11.2026 klo 03:06 — siinä
tapauksessa oikeutetusti, koska kausi oli aidosti ohi.

**Rivit, joilla loppupäivä on ennen alkupäivää, pyörä on Active ja rivi on yhä rivitilassa 1:**

| Rivi | Pyörä | Item | Kausi | `subsc_end` | Tila |
|---|---|---|---|---|---|
| 116488 | B023943 | 31 | 1.11.2026 → **31.8.2026** | 31.8.2028 | **Korjattava nyt**, ks. T89 |
| 72784 | B016051 | 30 | 1.1.2027 → 31.12.2026 | 31.12.2026 | **Tiedossa ja tarkoituksella**, T17: välikuukaudet laskutetaan sopimuksen loppuun, joten vuokraa ei kuulu laskuttaa |
| 79760, 79761 | B007284 | 31, 30 | 1.2.2029 → 31.1.2029 | 31.1.2029 | Tarkistettava |
| 79037 | B022319 | 30 | 28.2.2029 → 31.12.2028 | 28.2.2029 | Tarkistettava |

> [!NOTE]
> **Kaikki neljä pyörää käsitelty 1.11.2026, todennettu SuiteQL:llä.** 116488:n loppupäivä
> korjattu 31.8.2028 (T89), B022319:n rivi 79037 korjattu kaudeksi 1.1.–28.2.2029, B007284:n
> rivit 79760/79761 passivoitu klo 14:55 (rivitila 2, `isinactive` T). B016051 on **ok
> tarkoituksella**: laskutustauko (välikuukaudet) päättyy samana päivänä kuin sopimus, joten
> tyhjä kausi on oikea lopputulos (T17).
>
> Tarkistuskysely (loppu < alku, pyörä Active, rivitila 1, aktiivinen) palauttaa nyt **vain
> B016051:n rivin 72784**, ja joulukuun päällekkäisyyskysely **0**. Avoinna on enää alla oleva
> käsittelijävartija.

#### B007284 — analyysi 1.11.2026: rivit 79760/79761 ovat tyypin 9 käsittelijän jäänne

**Oikeat sopimusrivit ovat jo olemassa**, eikä niihin tarvitse koskea:

| Rivi | Item | Kausi | Hinta (netto) | Laskutushistoria |
|---|---|---|---|---|
| 69523 | 30 Vuokra | 1.12.2025–31.1.2029 | **79,6812749** | 12 kautta, 12/2025–11/2026 |
| 34818 | 31 Hallintamaksu | 1.12.2025–31.1.2029 | **11,95219124** | 12 kautta, 12/2025–11/2026 |

Molemmat ovat sopimuksella **5411 (Luxury Winter Oy)**, rivitilassa 1, ja täsmäävät rekisteriin
riviltä riville: `curr_subs_rent` = 79,6812749, `curr_subs_admin` = 11,95219124,
`subsc_end_date` = `subsc_org_end_date` = **31.1.2029** (eli jälkiveloitus ei ole koskaan
siirtänyt päättymispäivää). Ne kattavat koko kauden loppuun asti ja laskuttuvat normaalisti.

**Rivit 79760 (item 31) ja 79761 (item 30), kausi 1.2.2029–31.1.2029, pitää poistaa käytöstä**
(passivointi + rivitila 2). Laskutushistoria on tyhjä, mitään ei ole laskutettu niiltä, eikä
niitä voi laskuttaa: loppupäivä on ennen alkupäivää, ja oikeinkin päin kausi alkaisi vasta
sopimuksen päätyttyä.

**Mistä ne tulivat.** `handler_konserni` loi ne **29.6.2026 klo 07:02** käsitellessään
**CR 4002** (*CR3962 - Siirto konserni*, tyyppi 9, **ainoa Done-tilainen CR tällä pyörällä**),
jonka `custrecord_cr_start_date` oli **1.2.2029** ja `custrecord_cr_end_date_of_old_sub`
**31.1.2029** — eli siirto oli päivätty sopimuksen päättymistä seuraavaan päivään. Käsittelijä
sulkee alkaneet rivit vanhan tilauksen loppupäivään ja kloonaa jäljelle jäävän kauden
`start_date`:sta alkaen; kun jäljelle jäävää kautta ei ole, kloonista tulee mahdoton. Alkuperäisiä
rivejä se ei koskenut lainkaan (niiden `lastmodified` on vain laskutusmoottorin 2.10.) eikä
uudelleenohjannut niitä, koska ne olivat jo kohdesopimuksella 5411.

**Muutosilmoitusten note-kentät kertovat loput.** Pyörällä on kuusi CR:ää, joista viisi on
Cancelled:

| CR | Nimi | Tyyppi | Tila | Note |
|---|---|---|---|---|
| 4000 | CR3962 - Jälkiveloitus | 7 | 7 | *"Vuokrakuukausia noussut sopparin päättymiseen saakka. Lasku/hyväri poistettava. Riku ajaa huomenna uudestaan uusilla tiedoilla."* |
| 4001 | CR3962 - Hyvitys | 11 | 7 | sama |
| **4002** | **CR3962 - Siirto konserni** | **9** | **2 Done** | **tyhjä** |
| 4119 | M58173280178 - 2F | 9 | 7 | *"Tein raportoinnin vuoksi muutosilmot Hubariin, mutta niiden change requestit on turhia tuplia, koska samat syntyy jo suoraan Hubista."* |
| 4120 | M58173280178 - 2F - hyvitys | 11 | 7 | sama |
| 4121 | M58173280178 - 2F - jälkiveloitus | 7 | 7 | sama |

Ensimmäinen paketti (CR3962) havaittiin vääräksi: jälkiveloitus olisi kattanut 1.7.2026–31.1.2029
eli 31 kuukautta, mikä on juuri se mitä note tarkoittaa. Rahapuolen CR:t 4000 ja 4001 peruttiin
**29.6. klo 07:06 — neljä minuuttia sen jälkeen kun 4002 oli jo käsitelty klo 07:02**. Siivous
siis perui laskut ja hyvitykset mutta jätti käsittelemättä sen CR:n, joka oli jo ehtinyt
kirjoittaa rivit. Toinen paketti (4119–4121, oikeat päivät: siirto 1.9.2026, vanha tilaus päättyy
31.8.2026, virallinen loppu 30.6.2026) peruttiin tuplana. **Hubista tulleita CR:iä ei tällä
pyörällä kuitenkaan ole** — nämä kuusi ovat kaikki. Lopputulos on silti oikea, koska rivit olivat
jo valmiiksi Luxury Winter Oy:llä, joka oli molempien pakettien kohdeasiakas.

**Korjattavaksi omistavaan repoon (cr-scripts, sama perhe kuin T71 / ADR 0021 k. 11):**
`handler_konserni` ei saa luoda kloonia, kun `start_date` on vanhan tilauksen loppupäivän jälkeen
eli jäljelle jäävä kausi on tyhjä. Yleisemmin: yksikään käsittelijä ei saa kirjoittaa riviä, jonka
loppupäivä on ennen alkupäivää.

**Valmis kun** rivit 79760/79761 on passivoitu, ja kun on päätetty, lisätäänkö mahdottoman kauden
esto käsittelijöihin. Laajempi kuva: aktiivisen rivikannan ulkopuolella samaa virhettä on 1 058
rivillä, mutta ne ovat passivoituja tai päättyneiden pyörien rivejä eivätkä vaikuta laskutukseen.

## 26.10.2026 (ma) — konsernisiirron tuplarivit ([löydös](findings/2026-10-26-konsernisiirto-tuplarivit.md), ADR 0021 k. 11, ADR 0022)

### [x] T72 — B033217: item 31 -pidennysrivin alkupäivä ja marraskuun tuplahallintamaksu — **tehty ja erittely korjattu 5.11.2026**

Rivi 76654 alkoi aiemmin 31.10.2026 (item 30 -pari 76653 alkaa 1.9.2027). Marraskuu 2026 laskutettiin sekä riviltä 22039 että 76654 (11,95 € netto / 15,00 € brutto, lasku `INVGBF1045716` 1.10.2026, Enfo Oy).

> **Todennus ja toimenpiteet (5.11.2026):**
> 1. **Alkupäivä korjattu:** Rivi 76654 alkaa 1.9.2027, päättyy 31.10.2027. Joulukuuta 2026 ei laskutettu riviltä 76654 (laskutettiin vain riviltä 22039 laskulla `INVGBF1049325`). SR2-päällekkäisyys on poistunut.
> 2. **Excel-laskuerittely korjattu:** Tiedostosta `G:\Shared drives\GoByBike\06 RAPORTOINTI\02 LASKUTUS\ERITTELYT\2026-10\2026-10 Enfo Oy - Laskuerittely.xlsx`
>    poistettu Mika Hannikaisen ylimääräiset rivit (vanha lokakuun jakso 2026-10-01 sekä marraskuun tuplatoimistomaksu).
>    Erittely sisältää nyt tasan 50 riviä (25 pyörää × 2 riviä) kaudelle 2026-11-01, kokonaissumma **2 897,99 € brutto (2 309,18 € netto)**.
> 3. **Hyvitettävä erotus:** NetSuiten laskun `INVGBF1045716` (2 912,99 €) ja oikean erittelyn (2 897,99 €) välinen erotus
>    on täsmälleen **15,00 € brutto (11,95 € netto)**, joka hyvitetään Enfo Oy:lle. Tehtävä valmis.

### [x] T74 — Selvitys: item 30 -rivi päättyy pyörän `subsc_end_date`:n jälkeen (7 774 pyörää) — **selvitetty 5.11.2026**

> **Tulos 5.11.2026 (SuiteQL-todennus):** Ilmiö on 100 % rakenteellinen eikä kyseessä ole virheellinen ylilaskutus.
> Löydös: [`findings/2026-11-05-sopimusrivi-paattyy-sopimuskauden-jalkeen.md`](findings/2026-11-05-sopimusrivi-paattyy-sopimuskauden-jalkeen.md).
> 1. **OOMI-sopimukset (97,2 %, 7 150 pyörää):** Sopimus päättyy kesken kuukauden, ja viimeiselle kuulle on luotu
>    kuukauden loppuun ulottuva tynkärivi proratoidulla kuukausihinnalla (99,2 % päättyy täsmälleen saman kuukauden
>    viimeiseen päivään kuin `subsc_end_date`).
> 2. **Keskenkauden lunastukset (2,8 %, 206 pyörää):** Sopimus katkaistu edellisen kuun loppuun (esim. 31.10.),
>    mutta etukäteen laskutettu marraskuu katkaistiin 30.11.:een ja hyvitettiin tyypin 11 CR:llä. Skripti 702
>    sulkee nämä automaattisesti 1.12., eikä joulukuuta laskuteta.
> **Päätös:** Sääntöä ei lisätä ADR 0022:een eikä poikkeamaraportointiin. Tehtävä valmis.

## 26.10.2026 (ma) — hyvitykset ja jälkiveloitukset ([ADR 0023](docs/adr/0023-leasingmaksujen-hyvitykset-ja-lisaveloitukset.md))

### [x] T78 — CR 7447 (B023726, marraskuun jälkiveloitus): seuraava 1199-ajo — **tehty 28.10.2026**

> [!NOTE]
> **Tulos 28.10.2026 (SuiteQL):** CR 7447 **Done** (muokattu 27.10.) → **INVGBF1047147** 26.10., Vincit Oyj, 80,65 + 11,95 € netto, kausi 1.–30.11.2026.
> Lokin `WARNING … already have billing history for period(s) 2026-11` on 2A-paketissa odotettu: vanhat rivit 10222/44927 (Vincit Helsinki Oy, 12/2025–11/2026)
> on jo laskutettu marraskuulle, ja paketin hyvitys-CR 7448 (Done) hyvitti sen: **CRMGBF0004209**, Vincit Helsinki Oy, 80,65 + 11,95 €, sama kausi.
> CR 7449 (Siirto konserni) Done. Uudet rivit 116595/116596 (Active, 1.12.2026–31.1.2027, samat hinnat), korjatut 74515/74516 passiivisia.
> Rekisteri: status 1, `subsc_end_date` 31.01.2027. Tuplalaskutusta ei ole.

Tuoteomistaja korjasi rivit ja palautti CR:n Pendingiksi 26.10. **Tarkistettu 26.10.: passiivisen rivin 74516 hinta on 8064541833
(desimaalierotin puuttuu) ja 74515:n 11,9522 (klooni 11,95219124)**, joten CR kaatuu uudelleen ennen T75:tä. Korjaa molemmat kloonien
arvoihin (80,64541833 ja 11,95219124). **Myöhemmin 26.10.:** 74516 korjattu, CR ajettiin klo 16:02 ja kaatui item 31:een
(11,9522 vs 11,95219124). Jäljellä: 74515 → 11,95219124 ja CR takaisin Pendingiksi. **Tehty ja todennettu 26.10.:** kaikki neljä 1.12. alkavaa riviä
samoilla hinnoilla, CR 7447 Pending. Odottaa seuraavaa 1199-ajoa. **Valmis kun** CR on Done ja marraskuun lasku on syntynyt hinnalla 80,65 + 11,95 €.

## 22.10.2026 (to)

### [x] T66 — CR 7292 (B036379, keskenkauden lunastus 2C) käsittelyn tarkistus — **tehty 22.10.2026**

> [!NOTE]
> **Tulos 22.10.2026 (SuiteQL + `scriptnote` 1199/1480):**
> 1. CR 7292 **Done**, käsitelty 21.10. lokiajassa 06:01 (≈ 16:01 Helsinki). `automation_logs` tyhjä, ei Needs Review- tai Error-tilaa.
> 2. Pyörä: `subsc_end_date` 30.09.2026 (`org_end` 30.09.2027), status 2, tapa 1, `decided_at` = `liab_settled_at` = 21.10.2026,
>    `paid_at` 14.09.2026 (2.0 löysi maksun), `date_to_non_active` 21.10.2026 (1458). Sopimusrivit 16508/51213 suljettu 30.11.2026 (laskutettu marraskuuhun asti).
> 3. CR 7293 **Done** → CM **CRMGBF0004167** 21.10., Nordcloud Oy, −232,42 € (rent 80,65 + admin 11,95 × 10/2026 ja 11/2026 + ALV 25,5 %).
> 4. IC-päivä **30.09.2026** asetettu 2.0:n yöajossa 21.→22.10. (`ic_asetettu=6`). Lokakuun RI-rivi 143495 on Active (raportoitu 1.10.).
>    UE loi marraskuun rivin 154184 `Ended` (CR 7292, `lease_end` 30.09.2026). ~~Poikkeama~~ **Korjattu 22.10.:** tämä on suunniteltu polku.
>    `ri_update` 1c lisää marraskuun Ended-riville 1.11. tekstin *"Tarkastakaa työntekijän palkoista tehdyt vähennykset."*, ja työnantaja oikaisee
>    lokakuun. Todennetaan 1.11. ([löydös](findings/2026-10-22-raportoitu-paattymisen-jalkeen.md), luokka C).
> 5. Porttikvadrantti (tyypin 2 Done-CR:t 20.10. alkaen): 31 × status 2 ja 6 × status 3, kaikki "nyt tai mennyt". Solu "2/3 + tuleva" = **0**.
> 6. **1480:** yöajo 21.→22.10. (`tanaan=2026-10-22`) lokittaa `gbb_lunastus_lib=1.2.0`, `kirjoitettu=30` (19.10.: 18, 20.10.: 46), `virheet=0`.
>    ERROR-rivejä 1199:llä ja 1480:llä 20.10. jälkeen: 0. **1199:** CR 7292 ajettiin vielä kirjastolla **1.1.0**, koska se käsiteltiin ennen
>    latausta (File Cabinet 470259 muokattu 21.10. klo 16:34 lokiaikaa). Latauksen jälkeen ei ole käsitelty tyypin 2 CR:ää
>    (jonossa 1 × tyyppi 10 Pending, 1 × tyyppi 13 Error), joten 1199:n 1.2.0-todennus siirtyy T11:een. B036379:lla ei ole poikkeuspäiviä, joten versioero ei muuta tulosta.

Luotu 21.10., ja se oli silloin Pending. Hyvitys-CR 7293 on samassa paketissa. Virallinen päättymispäivä 30.09.2026 on menneisyydessä, ja pyörän
`subsc_end_date` on 30.09.2027. B036379 on T10:n pyörä (maksu 14.09., ei CR:ää aiemmin). Tarkista CR-käsittelijän (1199) ajon jälkeen:
1. CR 7292:n tila: Done, Needs Review (H1–H3) vai Error. Jos tila on 6 tai 5, lue `custrecord_cr_automation_logs`.
2. Pyörä: `subsc_end_date` = 30.09.2026, status 2, tapa 1, ja `decided_at` = `liab_settled_at` = 21.10.2026 (CR:n luontipäivä, ADR 0008).
   `paid_at` on 14.09., jos 2.0 on löytänyt maksun.
3. Hyvitys-CR 7293: tila ja syntynyt credit memo. Lokakuun laskutus kuuluu hyvittää, koska päättyminen on 30.9.
4. IC-päivä `LAST_DAY(30.09.2026)` asettuu 2.0:n yöajossa, ja lokakuun RI-rivi ei saa jäädä Activeksi.
5. Porttikvadrantin solu "2/3 + tuleva päättymispäivä" = 0.
6. **T11:** 1199:n `handler_lunastus`-AUDIT-rivillä on `gbb_lunastus_lib=1.2.0`. Lisäksi 1480:n yöajossa 21.→22.10. on sama versio, ERROR-rivejä on 0 ja kirjoitusmäärä on normaali.

**Valmis kun** kohdat 1–6 on kirjattu tähän, ja poikkeamat on viety T10:een tai T13:een.

### [x] T68 — Metsä Boardin konsernisiirto 1.10.: lokakuun vähennys raportoitiin vanhalle työnantajalle — **hyväksytty 22.10.2026**

> [!NOTE]
> **22.10.2026 (käyttäjä): ei toimenpiteitä.** Metsä Boardilla ja Metsä Fibrellä on yhteinen palkanlaskenta, joten lokakuun vähennys Metsä Boardin
> aineistossa on hyväksyttävä. Laskutus on jo oikein: lokakuu on hyvitetty Boardille ja laskutettu Fibreltä (esim. B007427: CRMGBF0004023 −115,46 € / INVGBF1043531 +115,46 €).
> 1.11. tarkistuslistan kohta 6 näyttää yhä, jääkö Boardille tuplarivejä marraskuulle.

Löydetty 22.10. tarkistuslistan todennuksessa ([havainto](queries/kuukausiajo-tarkistuslista.md#havainto-ei-tarkistus-metsä-boardin-konsernisiirto-kesken-lokakuun-ajon)).
8 pyörää (B007427, B008050, B008338, B008794, B009475, B010178, B026174, B034821) siirtyi Metsä Board Oyj → Metsä Fibre Oy tyypin 13 paketeilla, jotka käsiteltiin 1.10. klo 10.
Lokakuun palkka-CSV:ssä (04:03) oli vain Metsä Boardin Active-rivi. Ended-rivi (Board) ja New-rivi (Fibre) eivät lähteneet.
**Päätettävä:** tarvitaanko ilmoitus (sama konserni, voi olla harmiton)? **1.11.:** tarkistuslistan kohta 6 näyttää, jääkö Boardille tuplarivejä.

### [x] T67 — 20 pyörää: syyskuu raportoitu Active, päättymisestä ei tietoa työnantajalle — **tehty 22.10.2026**

> [!NOTE]
> **22.10.2026: kaikille 17 työnantajalle on ilmoitettu virheistä (käyttäjä).** Koodikorjausta ei tehdä. Jäljelle jää 1.11. tarkistus, joka on siirretty T28:aan.

[Löydös](findings/2026-10-22-raportoitu-paattymisen-jalkeen.md), luokka A. Pyörät päättyivät 30.06.–31.08.2026, mutta syyskuun Active-rivi on raportoitu.
Ended-rivi syntyi item Q -backfillissä 04.09., ja se pidettiin tarkoituksella pois asiakasaineistosta. Lokakuun riviä ei ole, ja mikään automaatio
ei tuota oikaisupyyntöä myöhemminkään. Syyskuun vähennykset ovat yhteensä 2 015,59 € brutto (CSV).
- **Päätettävä:** ilmoitetaanko työnantajille käsin ("tarkastakaa syyskuun vähennys"), vai korjataanko rivit monthly-reporting-istunnossa, niin että seuraava ajo kantaa viestin?
- ~~Tarkista ensin, olivatko työnantajat D8-pidätyksessä syyskuussa.~~ **Tarkistettu 22.10.: eivät olleet.** Yhdelläkään 17 työnantajasta ei ollut syyskuun Warning-riviä CSV-hetkellä (01.09. klo 03:10, RI-data + `systemnote`). Kaikki 20 riviä lähtivät siis palkka-aineistossa. **Todennettu itse CSV:stä** (Shared drive Archive `2026-09-01_03-10`): 20/20 `Kaikki_aktiiviset`-tiedostossa, yhteensä 2 015,59 € brutto, eikä yksikään esiinny lokakuun tiedostoissa. Työnantajakohtainen lista on löydöksessä (§ *Esitarkistus*). **Odottaa tuoteomistajan päätöstä.**
- **1.11.:** luokan C 11 marraskuun Ended-riviä saavat lipun (kysely löydöksessä), ja B020053 saa myöhästyneen Ended-rivin. Lisää T28:n todennukseen.

---

## 25.09.2026 (pe) — aamulla

### [x] T1 — Todenna S4:n statuskääntö — **tehty 25.09.2026**

> [!NOTE]
> **Tulos 25.09.: 34/34 status 2.** Sweep (1440) käänsi kaikki yöajossa, lokirivit
> `status -> 2 (settle method 1, …, tunnistuspäivä=2026-09-25)`, 0 virhettä. README:n
> jälkitarkistus palauttaa 0. Tapa 1 ja `liab_settled_at` 24.09. ovat ennallaan.
> `date_to_non_active` ja IC-päivä ovat vielä tyhjiä. Ensimmäisen täyttää 1458 viiveellä, ja IC-päivä
> tulee T2:ssa, joten kaikki 34 kuuluvat nyt S2-joukkoon.
>
> **Sivuhavainto samasta ajosta.** Vanha osa A kirjoitti tavan 1 (ilman `liab_settled_at`:ia) 9
> pyörälle, joiden päättymiskuu ei ole alkanut ja joilla ei ole tyypin 2/10 CR:ää. Tämä on
> ADR 0009:n kohdan 4 vastaista, sama ilmiö kuin K4:ssä:
> - **Ei-OOMI**, päättyy 2027–2028, todennäköisesti tulossa keskenkauden lunastus: B005039,
>   B015640, B035208, B036496
> - **OOMI**, päättyy 10–11/2026: B038685, B041552, B042831, B044476, B045266
>
> B021648 (päättyy 30.09., käännetty status 2) on oikein. B025076:lla on Done-CR 6618, joten
> tapa säilyi. Ks. T3.

S4 ajettiin 24.09. ([import](imports/2026-09-24-oomi-kauden-loppu/README.md)). Sweepin (1440) yöajo
kääntää 34 OOMI-pyörää statukseen 2.

```sql
SELECT custrecord_sta_bike_status, COUNT(*) FROM customrecord_sta_bike_register
WHERE id IN (40788,38578,46136,38234,42604,40191,41859,37626,43907,39891,38188,40155,38130,44755,
             40461,45363,45169,45371,44058,40679,45211,40368,45836,44907,43900,41608,45193,41761,
             39499,42580,43611,37743,46285,43395)
GROUP BY custrecord_sta_bike_status
```

**Valmis kun** kaikki 34 ovat status 2. Jos yksikin on yhä status 1, lue sweepin loki
(`scriptnote`, `scripttype = 1440`, aikaväli 24.–25.09.) ennen kuin jatkat. Tee S2 silti, koska
kääntymättömät pyörät siirtyvät S3:een.

### [x] T1c — D9: Fleet-päivä pois 15 pyörältä (käyttäjä ajaa, **ennen T1b:tä ja T8:aa**) — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** Kaikilla 15 pyörällä `exceptional_end_date` ja `oomi_exceptional_end_date` ovat tyhjät (SuiteQL 9.10.). Fleet-CSV:n maanantaivaroitus on voimassa T11:een asti.

P1 päätetty 25.09. Ilman CR:ää ei ole todistetta ennenaikaisesta päättymisestä, joten pyörät
raportoidaan lokakuussa Active-tilaisina. Jos päätös on väärä, lokakuussa tehdään CR.
[`imports/2026-09-25-d9-fleet-paiva-pois/`](imports/2026-09-25-d9-fleet-paiva-pois/README.md): ensin
testirivi B045304, sitten 14 riviä, asetuksena *Overwrite Missing Fields*. `SUM(id)` 629 149.
**Valmis kun** README:n jälkitarkistus palauttaa 0.

> [!WARNING]
> **Aja jälkitarkistus jokaisen maanantain Fleet-importin jälkeen (ensimmäinen 28.09.)**, kunnes
> T11 on tuotannossa. Fleet-CSV voi kirjoittaa päivän takaisin.

### [x] T1b — S4b: syyskuussa päättyneet OOMI-pyörät (käyttäjä ajaa, viimeistään 29.09., T1c:n jälkeen) — **tehty 12.10.2026**

> [!NOTE]
> **Tulos 12.10.2026 (SuiteQL):** README:n tarkistuskysely palauttaa **0**. Kaikki 259 syyskuussa päättynyttä aktiivista OOMI-pyörää ovat
> status 2/3, ja jokaisella on IC-päivä: status 2 tapa 1 251, tapa 7 6, tapa 8 1, status 3 tapa 5 1. Status-sync 2.0:n OOMI-haara hoiti joukon, eikä CSV:tä tarvittu.

> [!NOTE]
> **Tilanne 9.10.2026:** Tarkistuskysely palauttaa **73 riviä** (odotus 0). Kaikki 73 ovat status 1, ja IC-päivä on tyhjä. B041564 ja B044271 ovat jo status 2, joten ne poistetaan CSV:stä. **Päätös:** ajetaanko CSV, vai annetaanko 1480:n OOMI-haaran (dry run O=167) hoitaa nämä, kun se on livenä?
> **Päätös 9.10.2026:** CSV:tä ei tehdä. Status-sync 2.0:n OOMI-haara kääntää syyskuussa päättyneet OOMI-pyörät ADR 0009:n mukaan, ja ensimmäinen live-ajo on yöllä 9.→10.10. **Tarkista 10.10.:** README:n tarkistuskysely palauttaa 0. Jos jokin pyörä jää, se on 2.0:n virhe, ja syy selvitetään.

Löytyi 25.09. T1:n jälkeen. 77 syyskuussa päättyvää OOMI-pyörää on status 1 ilman selvitystapaa.
Ilman korjausta RI-luonti tekisi niille lokakuun Active-rivin. Tuoteomistaja vahvisti 25.09., että
ne käsitellään CSV:llä ADR 0009:n kohdan 6 mukaan.
[`imports/2026-09-25-oomi-syyskuu/`](imports/2026-09-25-oomi-syyskuu/README.md), 78 riviä
(77 + B044271 T1c:n perusteella), `SUM(id)` 3 311 692. Aja README:n tarkistuskysely juuri ennen importtia, ja vaihda
`loppuvastuut_hoidettu` ajopäiväksi. **Valmis kun** seuraavana aamuna kaikki 78 ovat status 2.
Tämän jälkeen T5 (S3) antaa niille IC-päivän 30.09.2026.

### [x] T2 — S2: IC-päivät CSV:llä — **vanhentunut 9.10.2026**

> [!NOTE]
> **9.10.2026:** ADR 0011 (6.10.) siirsi IC-päivät status-sync 2.0:lle (T41). Korvaus toteutuu vasta, kun 1480 ajaa livenä (ks. T54/T55).

> [!NOTE]
> **6.10.2026: [ADR 0011](docs/adr/0011-ic-paiva-velvoitteista.md) muuttaa tämän säännön.** Joukkoehto on nyt *velvoitteet
> hoidettu, ei done*, ei *status 2/3, IC-myyty*. Tehtävä korvautuu status-sync 2.0:n ensimmäisellä ajolla (T41). Aja CSV
> enää vain, jos taloustiimi tarvitsee päiviä ennen sitä, ja silloin uudella ehdolla.

Suunnitelma: [`docs/status-sync-2-tasmaytysajo.md`](docs/status-sync-2-tasmaytysajo.md) § Syyskuu,
rivi S2. Sääntö: `ic_redemption_dt = LAST_DAY(päättymisajankohta)` ([ADR 0007](docs/adr/0007-status-sync-2-tasmaytysajo.md),
[ADR 0009](docs/adr/0009-kauden-lopun-lunastus.md): jälkiveloitetulla pyörällä kyse on siirretystä
päättymisajankohdasta).

- Joukko: status 2/3, IC-myyty (`ic_sale_dt` tai `ic_sale_price` asetettu), `ic_redemption_dt`
  tyhjä, `ic_redemption_done` ≠ T ja `ic_redemption_pr` tyhjä. **24.09.: 1 366**, ja T1:n jälkeen
  noin +33.
- Päättymisajankohta = `COALESCE(exceptional_end_date, oomi_exceptional_end_date, subsc_end_date)`.
  Jos se puuttuu, pyörä listataan eikä sitä importoida.
- **D1 on auki** (taloustiimi): kirjoitetaanko IC-päivä myös IC-myymättömille (24.09.: 176)? Jos
  vastausta ei ole, ajetaan vain IC-myydyt.
- Tee kansioon `imports/2026-09-25-s2-ic-paivat/` CSV ja README, jossa on tarkistussumma (rivit,
  `SUM(id)`), samaan tapaan kuin aiemmissa importeissa.
- Anna CSV käyttäjälle ajettavaksi. **Älä kirjoita NetSuiteen itse.**

**Valmis kun** import on ajettu ja kysely *status 2/3, IC-myyty, ei IC-päivää …* palauttaa 0.
Kerro taloustiimille, että laskuri (`customdeploy_gbb_ic_redemption_pr`, Not Scheduled) on
ajettava ja `-1`-rivit käytävä läpi ennen 30.09.

### [x] T1d — Q4: neljä pysähtynyttä sopimusta taloustiimille (vastaus ennen 30.09.) — **tehty 22.10.2026**

> [!NOTE]
> **Taloustiimin päätös 22.10.2026:** ProMetin liikaa raportoituja kuukausia (syys- ja lokakuu) **ei korjata**, eikä saatavia konkurssipesältä **valvota**.
> Lokakuun RI-rivit ovat Ended (ks. alla). Ainoa jäljellä oleva toimenpide on 1.11. tarkistus, ettei marraskuun riviä synny (kuukausiajon tarkistuslista).

> [!NOTE]
> **22.10.2026 klo 13:38: tehty käyttöliittymästä ja todennettu (104318–104320 → Ended).** Jäljellä 1.11. tarkistus: ei marraskuun riviä näille pyörille.
> **22.10.2026: käyttäjä päätti, että ProMet-pyörät asetetaan Endediksi.** Import [`imports/2026-10-22-promet-ri-ended/`](imports/2026-10-22-promet-ri-ended/README.md):
> lokakuun RI-rivit 104318–104320 → Ended (3 riviä, `SUM(id)` 312 957). Peruste tarkistettu: rivit ovat Active, ja pyörät olivat syys- ja lokakuun palkka-CSV:ssä.
> Ilman muutosta 1.11. syntyisi uusi Active-rivi. Kysymykset 2–3 (liikaa raportoidut kuukaudet ja saatavien valvonta) jäävät taloustiimille.

> [!NOTE]
> **Tilanne 9.10.2026:** B016555 on hoidettu (CR 6488 Done 15.09., tyypin 7 CR 6944 Done 1.10.). ProMet-pyörät B023198, B024587 ja B024908 ovat yhä status 1/1/3 ilman tapaa. Ne odottavat taloustiimin päätöstä.
> RI-rivit 104318–104320 ovat yhä **Active** (luotu 4.9.), joten ProMet-pyörät raportoidaan palkkavähennyksiin joka kuukausi. **Takaraja ennen marraskuun palkka-CSV:tä (1.11.).** Taloustiimille esitetyt kysymykset (9.10.):
> 1. Kenen hallussa pyörät ovat? Palautettu → status 3 ja RI Ended. Työntekijä lunastaa → lunastuspyyntö henkilökohtaisesti, maksun jälkeen status 2. Konkurssipesän hallussa → vaaditaan takaisin, ja tila pysyy siihen asti.
> 2. Mistä päivästä raportointi lopetetaan (konkurssin alku vai sopimuksen loppu 30.11.2025)? Tarvitaanko korjauksia liikaa raportoiduista kuukausista?
> 3. Valvotaanko saamiset konkurssipesältä?
> **Varasuunnitelma:** jos vastausta ei tule ennen 1.11., RI-rivit 104318–104320 merkitään Endediksi ennen marraskuun palkka-CSV:tä. Tämän voi perua.

[Löydös](findings/2026-09-25-pysahtynyt-jalkiveloitus.md) ja [CSV](findings/2026-09-25-pysahtynyt-jalkiveloitus.csv):
B016555 (Fortaco), B023198, B024587 ja B024908 (ProMet Oy). Käyttäjä vie ne taloustiimille.
**29.09.:** ProMet Oy on konkurssissa, ja taloustiimi päättää sopimusten käsittelystä. **B016555 on
kunnossa:** lunastusta ei ole maksettu, joten laskutus jatkuu lokakuuhun 2026. CR-6488 (syyskuu,
Error, ei Fortacon sopimusrivejä) on korjattava ja käsiteltävä **ennen 1.10.**, jotta 1.10.
jälkiveloitusajo löytää pyörän. Muuten lokakuu tehdään käsin. **Huom.:** ProMet Oy:n lokakuun Active-rivit 104318–104320
on poistettava ennen palkka-CSV:tä, jos sopimukset todetaan päättyneiksi. Muuten Warning pidättää
koko työnantajan.

---

## 28.09.2026 (ma)

### [x] T3 — K4:n uusintatarkistus (B029495) — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** B029495: status 2, tapa 6, `paid_at` 22.09. Ennenaikaista tapaa 1 ei ole. Marraskuun OOMI-seuranta (2.11.) jatkuu T10:ssä.

> [!NOTE]
> **Ajettu 28.09.2026 — poikkeamia, odottaa tuoteomistajaa.** B029495 puhdas, B016666 odotettu (CR 6718).
> B010162, B024292, B026437, B027393, B046058 ja B042663 saivat tapa 1 + `liab_settled_at` 25.09., mutta
> **oikein**: kullakin Done-tyypin 2 CR luotu 25.09. (6795, 6783, 6796, 6778, 6791, 6785), ADR 0008. B010162
> poistuu siis T10:n listalta. B042663:n `paid_at` puuttuu yhä (S1c / 2.0). Laaja kysely 178 (25.09.: 9):
> 69 liab tyhjä (sallittu § 9, 66 OOMI 10–11/2026), 109 liab = paid_at (§ 9 korjattava, lastmodified 15./21.09.,
> todennäköisesti rajausero eikä kasvu). Uusia tapa 1 -kirjauksia 28.09.: B039230, B039648, B040641.
> T1c: B044271:n `exceptional_end_date` 31.07. yhä paikallaan. T1b ajamatta; poiminta 76, B041564 poistettava CSV:stä.

Vanhan status-syncin osa A voi kirjoittaa tavan 1 takaisin B029495:lle 27.09. asti. Kysely on
[importin README:ssä](imports/2026-09-24-s1-ennenaikainen-tapa/README.md) § Jälkitarkistus, ja
odotus on 0 riviä. Poikkeus: B016666 saa CR 6718:n arvot, jos CR on käsitelty.

**Laajennettu 24.09. ([ADR 0010](docs/adr/0010-keskenkauden-lunastus.md) kohta 2):** tarkista samalla
kaikki 19 keskenkauden maksun pyörää ilman CR:ää ([löydös](findings/2026-09-24-keskenkauden-maksu-ilman-cr.md),
luokat A1 ja A2). Onko jollekin ilmestynyt tapa 1 tai `liab_settled_at` 24.09. jälkeen? Odotus:
vain B013550, B029483, B040838 ja B041610 kantavat tapaa 1, kuten 24.09. Niihin ei kosketa, sillä
ne hoidetaan lokakuussa.

**Q3 päätetty 25.09.:** T1:n 9 pyörää jätetään ennalleen, ja ne ovat sallittu poikkeama
([kenttäsäännöt § 9](docs/lunastuksen-kenttasaannot.md#sallittu-poikkeama-tapa-1-ennen-päättymiskuuta-ilman-liab_settled_atia-25092026)).
Tuoteomistajan luokittelu: B005039, B015640, B035208 ja B036496 ovat keskenkauden lunastuksia, joiden
CR luodaan lokakuussa tai myöhemmin. B042831, B045266 ja B041552 ovat kauden lopun lunastuksia 10/2026,
B038685 ja B044476 kauden lopun lunastuksia 11/2026, ja kaikki viisi ovat maksaneet ajoissa.
**Seuranta:** 2.10. kolme lokakuun OOMI-pyörää ovat status 2, ja 2.11. kaksi marraskuun pyörää.
**2.10. todennettu:** B041552, B042831 ja B045266 ovat status 2 tavalla 1. Jäljellä on 2.11.
Neljälle keskenkauden pyörälle tulee tyypin 2 CR, ja niiden `liab_settled_at` = CR:n luontipäivä.

**Laajennettu 25.09. (T1:n sivuhavainto), aiempi muotoilu:** vanha osa A jatkaa ennenaikaisen tavan 1
kirjoittamista 30.09. asti (T6). Aja 28.09. ja uudelleen 30.09. ennen T6:ta kysely *status 1,
tapa 1, ei tyypin 2/10 CR:ää Pending/Done, päättymiskuu ei alkanut*. 25.09. tuloksena oli 9
pyörää (lista T1:ssä). **Tuoteomistaja päättää**, tyhjennetäänkö tapa K4:n tapaan CSV:llä.
OOMI-pyörät kääntyvät päättymiskuussaan joka tapauksessa oikein (kohta 6). Ei-OOMI-pyörillä
write-once-tapa estää tulevan CR:n arvot.

---

## Lokakuu 2026 — maksulinkin (1479) ensimmäisen ajon jälkityöt

Lähde: [löydös](findings/2026-10-02-maksulinkki-ensimmainen-ajo.md). Kaikki 87 pyörää havaintoineen:
[`findings/2026-10-02-maksulinkki-tutkittavat.csv`](findings/2026-10-02-maksulinkki-tutkittavat.csv).

**Ei kiireellinen. Takaraja on seuraava kohorttiajo 31.10.2026**, jolloin 30.11. päättyvä kohortti tulee 30 päivän ikkunaan.
Siihen mennessä pyörät on tutkittava ja ratkaistava, ja T37:n skriptikorjausten on oltava tuotannossa. Päivittäiset ajot jatkuvat
sitä ennen, mutta lokakuun kohortti on jo leimattu, joten väliajoissa näkyvät vain T34–T36:n pyörät. Päätökset tekee tuoteomistaja.
Korjaukset tehdään omistavassa repossa erillisessä istunnossa. (N) = todennettu NetSuitesta 2.10., (K) = laskettu tai päätelty.

### [x] T30 — Ajastuksen todennus — **tehty 12.10.2026**

> [!NOTE]
> **Tulos 12.10.2026 (`scriptnote`, `scripttype = 1479`):** kolme peräkkäistä ajastettua ajoa 10.10., 11.10. ja 12.10. klo 08:01–08:02
> Helsingin aikaa (lokissa edellisenä päivänä klo 22:01–22:02). Jokaisessa on `dryRun=false`, `months_before=1`, `selected=2`, `jalkiveloitus=2`, `cr_2_10=0`, ja
> `run complete` = `SKIP_IN_PROGRESS=2 unhandledMapErrors=0`. Yhtään RUN ABORTEDia tai ERROR-riviä ei ole. Kellonaika on Helsingin aikaa.

> [!NOTE]
> **Tilanne 9.10.2026:** **Ei läpi.** Export 9.10.: deployment `customdeploy_send_redemption_link` (internal 2188) on `SCHEDULED` ja deployed. Silti viimeinen lokirivi on 7.10. 02:44 (dry run), eikä 8.–9.10. ole yhtään ajoa. Toistuvuus ei näy exportissa eikä SuiteQL:ssä, joten **tarkista se käyttöliittymästä**. Script-id on `customscript_send_redemption_link`, ei `customscript_gbb_mr_eredem_paylink` kuten CLAUDE.md ja `schemas/script-inventory.md` väittävät (T63).
> **Käyttäjä 9.10.:** ajastus on päivittäin klo 8:00, `months_before` = 1 ja dry run on pois päältä. **Valmis kun** kahdesta peräkkäisestä ajastetusta ajosta (la 10.10. ja su 11.10.) on `selection`- ja `run complete` -rivit ilman `RUN ABORTED`ia.

1.10. klo 13:09 Helsingin aikaa jälkeen `scriptnote`:ssa ei ole yhtään ajoa (tilanne 2.10. klo 10:09). Repon päätös on
"päivittäin klo 08:00". Selvitä, onko kellonaika Helsingin vai runtime-aikaa, ja todenna ensimmäinen valvomaton ajo
(`scripttype = 1479`, rivit `selection` ja `run complete`). **Valmis kun** lokissa näkyy kaksi peräkkäistä ajastettua ajoa.

### [x] T31 — Kuusi liian pientä maksulinkkiä (yhteensä noin 720 €, K) — **tehty 9.10.2026**

> [!NOTE]
> **Päätös 9.10.2026:** Tuoteomistaja: **jätetään ennalleen.** Linkkejä ei peruta, eikä uusia lähetetä. Asiakkaat maksavat linkin hinnan, ja erotus (noin 720 €) jää perimättä. B023007:n maksettu käsitilaus on voimassa. Linkin 351659 poisto jää asiakaspalvelun harkintaan.

> [!NOTE]
> **Tilanne 9.10.2026:** B001767, B002022, B003047 ja B003243 ovat Active, `link_sent` = T. B006488 ja B023007 ovat status 2 / tapa 1. Odottaa asiakaspalvelua ja R7-päätöstä.

**Päätetty 2.10. (D-R1a, D-R1b):** kaikki kuusi = R1 + R3 ([käsittelyloki](findings/2026-10-02-maksulinkki-kasittelyloki.md)). Oikeat hinnat ja syy
on kirjattu lokin luovutustaulukkoon, ja **asiakaspalvelu hoitaa loput**. Huom. R3: maksetut jälkiveloitusvuokrat kattavat B001767:n, B003243:n
ja B006488:n lunastuksen kokonaan. Kattavuus = hinta − huoltohyvitys (M1, päätetty 2.10.). Jäljellä: luovutus asiakaspalvelulle.
**2.10. ilta (R7):** kaikilla kuudella on myös manuaalitilaus (31.07./31.08.), ja ne ovat 5/6 tapauksessa yhden bracketin pienempiä kuin R1:n hinta.
Päätettävä, kumpi hinta on viite. **B023007 maksoi manuaalitilauksen 2.10.**, joten sen uusi linkki 351659 poistetaan. Lisäksi B010348 (ei T31): manuaalitilaus
331600 (70 €) on vanhentunut, ja uusi linkki 33,28 € on oikea.

Linkki hinnoiteltiin bracketilla *huolto + jälkiveloitus* kk. Oikea summa on laskettu huoltosumman bracketilla. Päätä jokaiselle:
peruutetaanko Paylink-tilaus ja lähetetäänkö uusi, laskutetaanko erotus, vai kattaako maksettu jälkiveloitusvuokra sen (ADR 0009 k. 5)?

- [ ] **B001767** — linkki 9,96 €, oikea 169,96 €. Jälki-CR:t 6441 ja 6891. Paylink 2099, maksamatta
- [ ] **B002022** — 55,77 € / 135,77 €. CR 6893. Paylink 2101, maksamatta
- [ ] **B003047** — 111,07 € / 191,07 €. CR 6896. Paylink 2106, maksamatta
- [ ] **B003243** — 21,07 € / 181,07 €. CR:t 6451 ja 6898. Paylink 2107, maksamatta
- [ ] **B006488** — **maksanut 3,45 €** 1.10., oikea 163,45 €. CR:t 6473 ja 6924. Status 2 ja tapa 1 on jo kirjattu
- [ ] **B023007** — 68,41 € / 148,42 €. CR 6951. Paylink 1785266682739, maksamatta

**Valmis kun** jokaisella on päätös, ja mahdollinen uusi linkki tai lasku on lähetetty.

### [x] T32 — Neljä virheellistä tapa 3 -kirjausta (perimättä noin 598 €, K) — **tehty 9.10.2026**

> [!NOTE]
> **Päätös 9.10.2026 (korjattu samana päivänä):** **ADR 0012 pidetään.** `liab_settled_at` = sen jälkiveloituslaskun **luontipäivä**, jolla kattavuus ylittyi, eikä maksua vaadita. Kaikilla neljällä se on 1.10.2026, joten nykyinen arvo on oikein, eikä CSV:tä ajeta. (Aiempi 'maksupäivä'-kirjaus perustui virheelliseen suositukseen. Kaikki neljä kattavaa laskua INVGBF1043445/46/50/77 ovat vielä maksamatta.) Tapa 3 → 2 on tehty. **B002668:n INVGBB1014923** (50,39 €, open) on vanhan 31.7. manuaalilinkin (Paylink 330899, pending) kirjaus laskuksi, ei uusi veloitus. Tuoteomistaja: **jätetään ennalleen**. Jos asiakas maksaa, ylimääräinen maksu käsitellään erikseen.

> [!NOTE]
> **Tilanne 9.10.2026:** Tapa 3 → 2 on jo korjattu kaikilla neljällä (status 2, `liab_settled_at` 1.10.). Auki: pidetäänkö `liab_settled_at` 1.10. vai tyhjennetäänkö se, ja B002668:n INVGBB1014923.

**Selvitetty 2.10. = R2 + R3** ([käsittelyloki](findings/2026-10-02-maksulinkki-kasittelyloki.md)). Päätös: oikea tapa on **2** (ylimääräiset vuokrat),
ei 3. 598 € ei ole perimättä, koska se laskutetaan jälkiveloituksena. Auki: (1) `liab_settled_at` 1.10. vai tyhjä, kunnes kattava lasku on maksettu?
(2) Tapa 3 → 2 CSV:llä. (3) **B002668:lla on käsin tehty lunastuslasku INVGBB1014923 (50,39 €, *Operaatio GBB* 1.10.)**, joka on todennäköisesti tuplaveloitus.

Skripti kirjasi `redemption_maint_budget` (3) ja `liab_settled_at` 1.10., ja sweep käänsi statuksen 2. Huoltosumman bracketilla
hinta ei ole 0, ja kaikilla on Done-tilaisia jälkiveloitus-CR:iä. Päätä: tyhjennetäänkö tapa ja `liab_settled_at` CSV:llä ja palautetaanko
status 1 (K4:n malli)? Vai kattaako jälkiveloitus lunastuksen, jolloin oikea tapa on 2 (K2)? **Huom.:** status 2 lopettaa jälkiveloituksen
1.11. (extension ei näe pyörää), ja RI saa Ended-rivin 1.11. Päätös on siis tehtävä ennen 1.11.

- [ ] **B002668** — oikea hinta 129,93 €. Huolto 275,04 → 5 kk, pidennys 7 kk. CR:t 6445 ja 6894
- [ ] **B002729** — 200,07 €. Huolto 62,95 → 1 kk, pidennys 4 kk. CR:t 4740, 6446 ja 6895
- [ ] **B003264** — 137,26 €. Huolto 151,39 → 3 kk, pidennys 5 kk. CR:t 6452 ja 6899
- [ ] **B006941** — 131,17 €. Huolto 162,54 → 3 kk, pidennys 5 kk. CR:t 6475 ja 6926

**Valmis kun** jokaisen tapa, `liab_settled_at` ja status vastaavat päätöstä. B006956 (30.09. testiajo, tapa 3) on tarkistettu
oikeaksi: 5 kk huoltoa = 5 kk pidennystä, ei CR:iä.

### [x] T33 — Tapa 4 hinnasta 0 € — **tehty 9.10.2026**

> [!NOTE]
> **Päätös 9.10.2026:** Tuoteomistaja: **tapa 4 on oikein** ITSEHANKINTA-pyörille (B046508, B046755). B046508:n jälkiveloitusta (CR 6513 ja 6972, 2 × 120 € Storia Oy) **ei pureta**.

> [!NOTE]
> **Tilanne 9.10.2026:** B046508 ja B046755 ovat status 2 / tapa 4. Auki: tuoteomistajan vahvistus ja B046508:n 2 × 120 € jälkiveloituksen purku.

**Selvitetty 2.10.** ([käsittelyloki](findings/2026-10-02-maksulinkki-kasittelyloki.md) R5, R6): molemmat ovat ITSEHANKINTA-pyöriä. Niillä hinta 0 on
tuotteen normaali (269/405, käsiraha Paylinkissä 223:lla), joten tapa 4 on oikein. **Vahvistettava.** B046508:n jälkiveloitus (2 × 120 € Storia Oy +
2 RI-riviä) on silloin aiheeton (R6: extension ei tarkista hintaa 0), ja se puretaan.

Skripti tulkitsee tallennetun hinnan 0 € käsirahaksi, eikä mikään automaatio ylläpidä hintaa (repon oma tekninen velka).

- [x] **B046508** — *päätetty 9.10.2026: ratkaistu T33:ssa (tapa 4 oikein, ei purkua).* — — tapa 4 1.10., status 2. Done-tilaiset tyypin 7 CR:t 6513 ja 6972, `org_end` 31.08. Pyöräkohtainen kysymys
  *"onko hinta oikeasti 0 vai puuttuuko se?"* on auki (*Jälkiveloituksen kattavuus*). Jos hinta puuttuu, tapa 4 on väärin
  ja jälkiveloitus on pysähtynyt.
- [ ] **B046755** — tapa 4 1.10., status 2. Ei CR:iä eikä SO:ta, päättyy 31.10. Todenna käsiraha sopimuksesta tai myyntitilauksesta.

### [x] T34 — NOT_PRICED: poikkeavat pyörät — **suljettu 23.10.2026**

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** (1) Lisätään sääntö **"vain alkuperäisen päättymispäivän jälkeen alkavat pidennys-CR:t ovat jälkiveloitusta"** T61:n ja kattavuuslaskennan vaatimuksiin (K2-rajaus). (2) **B010533:** pidennys pidetään sellaisenaan. Sopimuksen olisi kuulunut päättyä jo ensimmäisen jälkiveloitus-CR:n jälkeen. Ei toimenpiteitä. (3) **B046667:** vakuutuskorvauspyörä, sopimus 2 kk. Maksulinkki jäi lähtemättä, ja lisäksi tehtiin pidennys-CR (+1 kk). **Oikea ratkaisu:** maksulinkki alennetulla summalla, ja maksu varmistetaan ennen seuraavaa pidennystä (extension 2.0, 10.11.). Lisätty listaan *Kysymykset muille tahoille*. (4) **B016555:** vain kaksi pidennys-CR:ää, ja ne ovat oikein (alkuperäinen loppu 8/2026, lunastusta ei maksettu). CR-6107 on *Jälkiveloitus - Poikkeus*, ei pidennys. Avoin Paylink-tilaus 337869. Ei toimenpiteitä. (5) **B029420:** keskenkauden lunastus, jota ei koskaan maksettu. Päättymisen olisi pitänyt olla 31.08.2025. **Taloustiimille raportoidaan, mitkä jälkiveloituslaskut hyvitetään** (agentti kokoaa listan). (6) **B015132:** loppulunastus maksettiin 1.10.2026 klo 22:50, ja pidennys-CR ehdittiin tehdä sitä ennen. Ei muutosta, kaikki ok.

> [!NOTE]
> **Tilanne 9.10.2026:** B010533, B046667, B016555 ja B029420 ovat Active ilman tapaa. B015132 on status 2 / tapa 1, ja sen maksu tuli muuta kautta kuin linkillä, joten tarkista lähde.

- [x] **B010533** — *23.10.2026: tapa 2 käsin, päättyy 30.11., Ended 1.12. (tarkistuslistalla).* — **12.10.2026 (T53):** status-sync 2.0 ei kirjoittanut tapaa 2. Syy on todennäköisesti `NETTO_0`, koska huoltohyvitys ≥ hinta 49,40 €. Pyörä jää Activeksi 31.10. jälkeen. **Päätettävä ennen 1.11.:** tapa 3 käsin (huoltobudjetti kattaa) vai muu ratkaisu. — huoltosumma 265,93 € edellyttää 5 kk pidennystä. Pidennys on 4 kk = 2 kk huoltoa (2 pidennysriviä) + 2
  jälkiveloitus-CR:ää. Puuttuuko huoltopidennyksestä 3 kk (`sta_ue_bike_register_hook`), vai onko summa väärin? Hinta 49 €.
  **23.10.2026: tuoteomistaja: oikea lopputulos on tapa 2.** Syy todennettu: hintakirjasto antaa huoltosummalla 265,93 € portaan 6 (yläraja 319,51), hyvityksen 53,58 € > hinta 49,40 €,
  joten nettohinta on 0. `gbb_rss2_paatos.js:298` palauttaa silloin `NETTO_0` ennen pidennys-CR:ien laskemista. Ajatus oli, että netto 0 kuuluu 1479:n tavalle 3, mutta
  1479 ohittaa jälkiveloituspyörät (`jalkiveloitus`-rajaus, K-c). **Kumpikaan skripti ei siis kata tapausta "netto 0 + Done-pidennys-CR".** Nykyisistä Active-pyöristä ainoa on B010533
  (4 muuta huolto + jälkiveloitus -pyörää: netto > 0). Pidennys-CR:t 6480 (suljettu 16.09.) ja 6931 (01.10.). Päättyy 30.11., joten 1480 arvioisi tapaa 2 vasta 1.11. alkaen.
  **23.10.: korjaus A tehty (käyttäjä), todennettu:** tapa 2, `liab_settled_at` 16.09.2026, status 1.
  **Raportointi:** RI 126605 (1.11., Active, CR 6931) muuttuu Endediksi 1.11. ajossa vain, jos `subsc_end_date` ≤ 31.10. Raportointi ei lue statusta (vaihe 3), vaan
  `ri_creation` päättää: velvoitteet hoidettu **ja** raportointipäivä > `subsc_end_date` → `processEndedBike` → sääntö A5 `convertActiveRowToEnded` muuntaa saman päivän Active-rivin
  (T29 poistaa C3/C4-tekstin). Päivällä 30.11. rivi pysyy marraskuussa Activena ja Ended tulee 1.12. Sopimusrivit päättyvät 31.08., ja jälkiveloitus kattaa 9–10/2026,
  joten marraskuuta ei laskuteta. ~~**Ehdotus:** `subsc_end_date` → 31.10.2026~~ **Päätetty 23.10. (käyttäjä): 30.11. pidetään**, joten Ended-rivi raportoidaan 1.12.2026, ja prosessit hoitavat loput.
  Tarkistukset on lisätty `queries/kuukausiajo-tarkistuslista.md`:hen: 1.11. status 2 (1480) ja RI 126605 Active ilman lippua, 1.12. Ended-rivi.
- [x] **B046667** — *22.10.2026: maksettu. Loppulunastus 166 € (Paylink 20616, SO SOGBB0015689 type 4) 15.10., status 2, tapa 1, `paid_at` = `liab_settled_at` 15.10. Alennetun linkin pyyntö (T64) on hoidettu.* — pidennys 1 kk, mutta Done-tilaisia tyypin 7 CR:iä on 2, ja huoltosumma on tyhjä. Onko toinen CR tupla, vai puuttuuko päivän siirto?
- [x] **B016555** — *23.10.2026: suljettu. T53 (12.10.) todensi: status 2, tapa 2, K2-rajattu kattavuus 2 × 63,75 € ≥ 84,46 €. Tuoteomistaja 9.10.: ei toimenpiteitä.* — pidennys 2 kk, Done-tilaisia tyypin 7 CR:iä 3 (Fortaco, T1d, CR-6488 korjattu). Täsmääkö laskutus pidennykseen?
- [x] **B029420** — *päätetty 9.10.2026: ratkaistu T34:ssä (taloustiimi päättää hyvitykset, T64).* — — 5 kk jälkiveloitusta, hinta 110 €, kattavuuslistalla 185,20 € ≥ 110 €. Päättyykö tavalla 2 (K2)?
- [x] **B015132** — NOT_PRICED 1.10., nyt status 2 tapa 1. Mikä maksu kirjattiin ja millä summalla, kun linkkiä ei lähetetty? **22.10.2026:** Paylink 19037 *Työsuhdepyörän loppulunastus* 164,97 € completed 2.10. (SO SOGBB0015264 type 4), `paid_at` 1.10. ⚠ `liab_settled_at` on tyhjä, vaikka tapa on 1. Sama ilmiö kuin vanhan osan A tapa ilman päivää. Lisätään 1.11. tarkistukseen.

### [x] T35 — Ohitetut pyörät, joilla on vanha SO (ei linkkiä eikä omistajaa) — **tehty 22.10.2026**

> [!NOTE]
> **22.10.2026 (käyttäjä, todennettu SuiteQL:llä):** SOGBB0000526 (B001876) ja SOGBB0002663 (B036396) poistettu, eikä pyörillä ole enää myyntitilauksia.
> Molemmat ovat jo päättyneet tavalla 2. B031422:n SO poistettiin aiemmin, ja linkki lähtee 23.10. B011223:n avoin maksulinkki (161 €, Paylink 20907) **pidetään avoinna** (käyttäjä).
> B019460 ja B012880 kunnossa. Kaikki kohdat käsitelty.

> [!NOTE]
> **Tilanne ja päätökset 9.10.2026:**
> - **B031422** (SO 1 171,01 €, Netvisor-siirto 30.9.2025, "Lunastukset (loppuvastuut)", Vaasan kaupunki / Isla Varpula, maksamaton): **kysytään taloustiimiltä**, mitä summa sisältää ja onko se voimassa. Pyörän oikea hinta on 100,81 € netto, ja sopimus päättyy 31.10.
> - **B011223** (SO 1 040 €, 10.12.2025, Kattava Oy / Toni Leinonen, maksamaton): ei konkurssi. 10.12.2025 tuotiin kerralla 24 Paylink-tilausta, ja niistä 3 on yhä maksamatta (B011223, B036396 / Jani Saarinen 750,98 €, Huy Nguyen 1 667 €). Pyörällä on työnantajasiirto-CR 5748 (Done 27.8.2026), joten lunastuksen sijaan tehtiin todennäköisesti siirto. **Kysytään asiakaspalvelulta** ennen SO:n sulkemista.
> - B012880, B001876, B019460 ja B036396: tarkistetaan **10.10.** status-sync 2.0:n ensimmäisen live-ajon jälkeen (B012880 maksuhaara, muut tapa 2 / T53).

> [!NOTE]
> **Tilanne 9.10.2026:** **B012880 on kiireellisin:** Active ilman tapaa, vaikka `paid_at` on 7.9. ja `link_sent` = T. Aja CSV ennen 1.11.

`end_red_so_created = T` tai linkitetty SO estää linkin pysyvästi. Selvitä jokaiselta, onko SO yhä voimassa oleva lunastusvaatimus
ja kuka perii sen. Jos se ei ole voimassa, SO suljetaan, lippu tyhjennetään, ja pyörä saa linkin.

- [x] **B012880** — *korjaantunut, todettu 21.10.2026: status 2 / tapa 1 / `liab_settled_at` = `paid_at` 7.9. / IC 31.10. Status-sync 2.0 hoiti, CSV:tä ei tarvita.* — **maksettu**: Paylink 5765 completed, SO type 4 SOGBB0014688 tila G, `paid_at` 7.9. Silti **status 1 ilman tapaa**
  (osa A ohitti, vrt. maksuikkunalöydös 23.09.). `subsc_end` siirtyi 30.9. → 31.10. ilman CR:ää. Tarvitsee tavan 1 ja `liab_settled_at`:in
  (S1-malli), ja päivän siirron syy on selvitettävä.
- [x] **B001876** — *22.10.2026: SO poistettu (käyttäjä), pyörä päättynyt tavalla 2.* SO type 4 SOGBB0000526, tila B, 30.9.2025. Jälki-CR:t 4738, 6442 ja 6892, `org_end` 30.4.2026.
- [x] **B019460** — *22.10.2026: ei toimenpiteitä. Pyörä on päättynyt tavalla 2 (status 2, `liab_settled_at` 1.10.), joten linkkiä ei enää tarvita.* SO type 4 SOGBB0000535, tila H (suljettu), 30.9.2025. Jälki-CR:t 6490 ja 6947. Suljettu SO estää silti linkin.
- [x] **B031422** — SO type 4 SOGBB0000529, tila B, 30.9.2025 (Netvisor-siirto, 1 171,01 €). Päättyy 31.10.2026. **22.10.2026: SO poistettu (käyttäjä).** Rekisterissä `end_red_so_created` F, `link_sent` F, ei tapaa, ei muita SO:ita. 1479 ohitti pyörän 21.10. asti tilalla `SKIP_LINKED_SO`, joten 23.10. klo 8 ajo lähettää linkin (eräpäivä = päättymispäivä 31.10.).
- [x] **B011223** — *22.10.2026: avoin maksulinkki 20907 pidetään avoinna (käyttäjä).* **21.10.2026:** asiakaspalvelu teki keskenkauden CR:n 7250 (*Notion-555 - 2C*, Done 20.10.). Pyörä on nyt status 2 / tapa 1 / `liab_settled_at` 20.10.
  Auki ovat yhä SO 1 040 € ja 13.10. lähetetty maksulinkki 161 €. **Päätettävä:** suljetaanko ne, ettei asiakas maksa kahdesti.
  **21.10.: käyttäjä poisti SO:n SOGBB0002659** (todennettu: tranid ei enää löydy). Maksulinkki on yhä auki: pyyntörivi 20907, `pl_status` = `pending`,
  `ns_status` = 6 *Pending payment*. Päätettävä: perutaanko linkki Paylinkissä. — SO type 3 (keskenkauden) SOGBB0002659, tila B, 10.12.2025. Ei tyypin 2 CR:ää, päättyy 31.10.2026. Kuuluuko T10:een?
- [x] **B036396** — *22.10.2026: SO poistettu (käyttäjä), pyörä päättynyt tavalla 2.* SO type 3 SOGBB0002663, tila B, 10.12.2025. Jälki-CR:t 4772, 6509 ja 6970.

B026671 (SKIP_LINKED_SO) on kunnossa: maksettu 30.9., status 2, tapa 1.

### [x] T36 — 64 jälkiveloituspyörää ilman huoltoa (NOT_PRICED joka päivä) — **vanhentunut 9.10.2026**

> [!NOTE]
> **9.10.2026:** ADR 0014 A2 ohittaa jälkiveloituspyörät valinnassa (1479:n dry run 7.10.: `jalkiveloitus=14` ohitettu), ja `link_sent`-täyttö on ajettu 7.10. (61/61). Tätä ei ole todennettu pyörä kerrallaan.

Status 1, ei tapaa eikä huoltopidennystä. Pidennys on Done-tilaisten tyypin 7 CR:ien määrä. Pyörät ovat vanhan manuaaliprosessin
kohortteja (`org_end` 31.7.–30.9.2026), jotka tulivat ikkunaan, kun `handler_jalki` siirsi päivän 31.10.:een. **Päätettävä kerralla:**
saavatko jälkiveloituspyörät maksulinkin, ja millä hinnalla (koko `end_redemption_price` vai K2-kattavuuden jälkeinen erotus)? Vai hoidetaanko
ne pelkällä jälkiveloituksella ja K2:lla?

B003230, B003462, B003531, B003679, B003698, B003714, B003747, B004076, B004121, B004271, B004475, B004513, B004531,
B004543, B004566, B004630, B004667, B004852, B004857, B005057, B005224, B005300, B005359, B006263, B006432, B006728,
B007218, B007263, B007326, B009045, B010681, B010817, B011244, B012132, B013198, B014017, B014671, B014826, B015501,
B016491, B016535, B016591, B017920, B020339, B021401, B022581, B023015, B023763, B024260, B025070, B025313, B026058,
B026345, B029068, B029828, B030349, B030615, B030725, B033147, B033376, B033546, B035615, B036062, B036435.

**Valmis kun** päätös on kirjattu ja T37:n korjaus toteuttaa sen.

### [x] T37 — Skriptikorjaukset ennen 31.10. (omistava repo `netstuite-send-end-redemption-payment-link`) — **tehty 9.10.2026**

> [!NOTE]
> **Päätös 9.10.2026:** Julkaisut A ja B (ADR 0014, K-a…K-h) on yhdistetty ja ladattu 7.10. Jäännökset siirretään: tuotantoajon todennus T30:een, ohitus 4 (CR 2/10) T43:een ja 30.10. tarkistus T52:een.

> [!NOTE]
> **Tilanne 9.10.2026:** PR #1 ja #2 yhdistettiin 7.10. (c973391; e5cb675 ankkuri = huoltosumma; 35164ba ohitukset). Tuotantoajoa ei ole tullut (T30).

**7.10.: A ja B yhdistetty (PR #1, #2) ja ladattu. Dry runit läpi:** yksittäiset pyörät (L2, S5, leima), koko 30.11. kohortti (816 pyörää: hinta, ohitukset ja lokimuoto 0 poikkeamaa) sekä B1–B3 (`months_before` 3 → keskeytys, 1 → 2 pyörää, 2 → 816 pyörää ja eräpäivä = päättymispäivä). **Live 7.10. arvolla `months_before` = 1** (tuoteomistaja). Ensimmäiset ajot: odotus 0 linkkiä ja 2 `SKIP_IN_PROGRESS` (B011223, B031422). Marraskuun kohortti (noin 813 linkkiä ja B046661 tapa 4) lähtee **30.10.**, joulukuun kohortti (776) 30.11. **Jäljellä:** ensimmäisen ajastetun ajon todennus ja 30.10. ajon tarkistus ja tuplatilauskysely (T52).

Tehdään repon omassa istunnossa sen sääntöjen mukaan. Tuoteomistaja päättää jokaisesta kohdasta. Testaus: dry run ja `test_bike_id`.

**Päätetty 7.10.: [ADR 0014](docs/adr/0014-maksulinkin-korjaus-ja-yksinkertaistus.md), toteutusmäärittely
[`docs/maksulinkki-1479-muutosspeksi.md`](docs/maksulinkki-1479-muutosspeksi.md) (julkaisut A ja B, rivitason muutokset, hyväksymiskriteerit).**
Se ratkaisee: K-a = A1, K-b = A2 (S4, S5 ja ohitus 4 valinnassa), K-c = A3 (`SKIP_EXTENSION_RUNNING`), K-d = digesti poistetaan (A5),
K-e = testiympäristöä ei käytetä (A4), K-f = ei muutosta (T35 käsin), K-g = tuotenimi vakio (A4), K-h = ADR 0012. K-b0 tehdään ennen A:ta (A6).

**Määrittely 5.10.: [logiikkavirheet ja tavoitetila](findings/2026-10-05-maksulinkki-logiikkavirheet-ja-tavoitetila.md)**: tavoitekaava, skenaariot S1–S13,
korjauskohdat L1–L8 ja hyväksymiskriteerit. Korjaukset toteutetaan tämän mukaan.

**Lähtöaineisto 3.10.:** [hintapoikkeamat](findings/2026-10-03-maksulinkki-hintapoikkeamat.md) (kaikki 748 linkkiä sääntöä 1 vasten, logiikkavirheet L1–L8,
marraskuun simulointi) ja [ylimääräiset viestit](findings/2026-10-03-maksulinkki-ylimaaraiset-viestit.md) (7 pyörää). Uusi virheluokka L2: negatiivinen
huoltosumma ilman pidennystä ei hyvity (3 linkkiä lokakuussa, 3 marraskuussa). **Päätetty 5.10.: negatiivinen summa vähennetään kokonaan** (126 aktiivista,
42:lla alle −64,53). Hyvitys = (summan bracketin yläraja tai 0) − summa.

- [ ] **K-a Pidennyksen ankkuri — päätetty 2.10.: hyvitys lasketaan `custrecord_sta_maintenance_sum`:sta** (bracket summasta, ei pidennyksestä; muu 14.9. kaava ennallaan) (`gbb_mr_send_end_redemption_paylink.js:359-365, 477-492`). Jälkiveloituskuukaudet eivät saa kasvattaa
  huoltohyvitystä. Vähennä Done-tilaisten *pidennys – jälkiveloitus* -CR:ien määrä `extension_months`:ista, tai laske huoltopidennys
  pidennysrivien kausista. Testitapaukset: T31 ja T32, joiden lasketut hinnat on toistettava.
- [x] **K-b0 `link_sent`-täyttö (päätös 2.10., R3) — ajettu ja todennettu 7.10.: 61/61 ei-OOMI-pyörää = T, ehdokkaita 0.** CSV ja rajaus: [`imports/2026-10-07-link-sent-kertataytto/`](imports/2026-10-07-link-sent-kertataytto/). Merkitse `custrecord_gbb_eredem_link_sent = T` jokaiselle pyörälle, joka sai linkin manuaaliprosessissa.
  **Riippuu paylink-order-tracking-muutoksesta (tuoteomistaja tekee 2.10.):** kaikki Paylink-tilaukset NetSuiteen, käsittely vasta maksun jälkeen.
  Sen jälkeen täyttö tehdään SuiteQL:llä (`notes` = `externalid`). Tämä poistaa myös T36:n 64 pyörää digestistä, ja samalla tarkistetaan T31:n mahdolliset tuplatilaukset.
- [ ] **K-b Valinta / lattia.** **Työnkulku 2.10.: linkki ennen jälkiveloitusta, jälkiveloitus vain, jos linkkiä ei makseta** (R3). Varmistus: ohita pyörät, joilla on Done-tilainen jälkiveloitus-CR. `not_before` rajaa liikkuvaa `subsc_end_date`:a. Toteuta T36:n päätös: joko jälkiveloituspyörät rajataan pois
  (ja ne jäävät K2:lle), tai ne hinnoitellaan oikein.
- [ ] **K-c Settlementin vartija.** Tapaa 3/4 ei kirjoiteta, jos pyörällä on Done-tilainen jälkiveloitus-CR. Pyörä listataan silloin digestiin.
  Muuten jälkiveloitus pysähtyy hiljaa (T32, B046508).
- [ ] **K-d Digestin toisto.** Samat NOT_PRICED-pyörät listataan joka päivä. Listataanko vain ensimmäisellä kerralla, vai leimataanko ne?
- [ ] **K-e Testiajon kirjoitukset.** Live-ajo `test_bike_id`:llä Paylink-testiä vasten kirjoitti silti oikean tavan 3 (B006956 30.09.).
  Estä tai dokumentoi.
- [ ] **K-f Vanhat SO:t** (T35). Sääntö sille, milloin vanha type 3/4 SO tai `end_red_so_created` ei enää estä linkkiä.
- [ ] **K-g Tuotenimi.** `custscript_gbb_eredem_item_title` on reititysavain `paylink_ns_processor.ue.js:28`:n `PRODUCT_MAP`:iin.
  Lukitse arvo tai varoita poikkeamasta.
- [ ] **K-h Huoltohyvityksen yläraja** (R4, [käsittelyloki](findings/2026-10-02-maksulinkki-kasittelyloki.md)). Tuoteomistaja 2.10.: hyvitys ≤ noin 64,54 € netto.
  Repon 14.9. ankkuripäätös (B021054: 163,34 €) on ristiriidassa tämän kanssa. B021054:n oikea hyvitys on 35,06 € (2.10.). Ehdotus: hyvitys =
  (summan bracketin yläraja tai 0) − summa. Auki: voittaako katto, jos hyvitetty summa on > 64,54 € (B000928, −79,68)?
  *(2.10. aiempi K-h "vähennä jälkivuokrat hinnasta" on peruttu: linkki lähtee ennen jälkiveloitusta, joten oikea korjaus on K-b:n rajaus.)*

**Valmis kun** korjaukset ovat tuotannossa, ja 30.11. kohortin koko dry run (`days_before` väliaikaisesti ≥ 30) ei näytä yhtään pyörää,
jonka hinnassa on jälkiveloituskuukausia. Löydöksen jälkitarkistus palauttaa silloin vain ratchet-hyvityksiä.

### [x] T38 — 215 maksettua linkkiä ilman `liab_settled_at`:ia (osa T26:ta) — **valmis 12.10.2026**

> [!IMPORTANT]
> **Tarkistus 12.10.2026: ei korjaantunut. Kysely palauttaa yhä 336.** Status-sync 2.0 ei täydennä näitä, koska sen vastuuvaihe
> (tapa ja `liab_settled_at`) koskee vain status 1 -pyöriä (Q28, `gbb_rss2_paatos.js` vaihe 2, ja joukko V vaatii statuksen Active).
> Erittely:
> - **335** on status 2 kauden lopun pyöriä (päättyvät 10/2026, `paid_at` 1.–5.10.2026, `SUM(id)` 5 457 579). Yksi niistä on order type 1 (B037265).
> - **B035208** on status 1 ja päättyy 31.7.2027. Se on sallittu poikkeama (Q3, keskenkauden lunastus, jonka CR tulee myöhemmin), joten se **rajataan pois**.
>
> Tyypin 2/10 CR:ää ei ole yhdelläkään. **Korjaus: CSV, jossa `liab_settled_at` = `paid_at`, 335 riviä** (kenttäsäännöt § 9). Valmis kun kysely palauttaa vain B035208:n.
>
> **Valmis 12.10.2026: import ajettu ja todennettu 335/335.** T38-kysely palauttaa vain B035208:n. Importoiduilla 335:llä `liab_settled_at` = `paid_at`, tapa 1, status 2 ja päättyminen 31.10. ennallaan (`SUM(id)` 5 457 579).
> CSV: `imports/2026-10-12-t38-liab-settled-at/` (testirivi B000988 + 334,
> `SUM(id)` 5 457 579). Todennettu: 335/335:n `paid_at` = Paylinkin `custrecord_pl_paid_at`, päiväkohtaiset summat täsmäävät.

> [!NOTE]
> **Tilanne 9.10.2026:** 336 pyörää (`link_sent` = T, tapa 1, `paid_at` asetettu) on ilman `liab_settled_at`:ia.

Vanha osa A kirjoitti 1.10. tavan 1 ja `paid_at`:in, mutta `liab_settled_at` jäi tyhjäksi (N). Kenttäsääntöjen § 9 vaatii maksupäivän.
Tämä on mekaaninen täydennys, ei pyöräkohtainen selvitys: CSV kyselyn pohjalta T26:n viikkotarkistuksessa.

```sql
SELECT br.id, br.name, TO_CHAR(br.custrecord_gbb_redemption_paid_at, 'DD.MM.YYYY') AS liab_settled_at
FROM customrecord_sta_bike_register br
WHERE br.custrecord_gbb_eredem_link_sent = 'T' AND br.custrecord_gbb_liab_settle_method = 1
  AND br.custrecord_gbb_liab_settled_at IS NULL AND br.custrecord_gbb_redemption_paid_at IS NOT NULL
```

**3.10.:** laajuus on koko erä, ei vain 215. Kaikilla **279** status-2-pyörällä on tapa 1, ja `liab_settled_at` on tyhjä ([löydös](findings/2026-10-03-maksulinkki-ylimaaraiset-viestit.md)).
Tarkista samalla `custrecord_sta_end_red_so_created`: se oli F kaikilla 215:llä vielä 2.10. klo 10. Onko paylink-post-processor ajanut?
**Valmis kun** kysely palauttaa 0.

---

## 29.09.–1.10.2026 — lokakuun kuukausiraportointiajo

### [x] T14 — Kuukausiajo 1.10. ilman vääriä rivejä — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** Käyttäjä vahvisti, että lokakuun palkka-CSV (1451) on ajettu ja lähetetty. RI-tarkistukset olivat läpi (ks. tilanne alla).

> [!NOTE]
> **Tilanne 9.10.2026:** Lokakuun RI on kunnossa: 0 Active/New-riviä, joilla fee 0. Warning-rivit (2) ovat testipyörän B017530. `ri_creation`/`ri_update` 1.10. mapErrors=0. **Merkitään tehdyksi, kun käyttäjä vahvistaa, että palkka-CSV (1451) on ajettu.**

Suunnitelma: [`docs/kuukausiajo-2026-10-suunnitelma.md`](docs/kuukausiajo-2026-10-suunnitelma.md).
E1: **valmis 30.09.** Asiakaspalvelu teki 2A-paketit (CR 6859 B009498 → Nautor 1.6., CR 6862 B010548 → Pirkan 1.9.). 29.09. suunnitelman suunta oli väärin päin, ja rekisteri oli jo oikein ([§ 6](findings/2026-09-30-kuukausiajo-rekisteri-riski.md)). 27 muuta hoitaa 1196. E2: **tehty 29.09.** — B046737, B046742 ja
B046832 lokakuun rivit 117974–117976 käsin (Active, todennettu); 1.10. tarkistetaan, ettei tullut tuplaa. E3 **peruttu 30.09.**: B046830 on vahinkotilaus (oikea pyörä B043367), eikä sille aseteta statusta (T19).
E5 (extension-parametrit UI:sta). **30.09. päivällä E1b: 1196
käsin + tarkistus** — ajastettu ajo ei kirjoittanut elokuun lopussa. 30.09.: **E6 päätös T6:sta — sen sammutus pysäyttää sweepin koko
lokakuuksi.** 1.10.: Q1–Q3, testirajaus pois deploymentista, ri_creation → ri_update → CSV.
**Valmis kun** Q3:n tarkistukset menevät läpi ja CSV on ajettu.

> [!NOTE]
> **1.10.2026: ri_creation ja ri_update ajettu, Q3 läpi** ([löydös](findings/2026-10-01-ri-creation-tarkistus.md)).
> ri_creation `scanned=46626 created=33862 mapErrors=0`, ri_update `mapErrors=0 reduceErrors=0`, Warning 0.
> **Huomiotekstit korjattu CSV:llä ennen palkka-CSV:tä:** 202 *Ended retrospectively* -riviä
> ([import](imports/2026-10-01-turhat-palkkahuomiot/README.md)) ja 32 Ended-riviä, joilla oli jälkiveloituksen
> teksti ([import](imports/2026-10-01-myohassa-teksti-ended/README.md)), molemmat todennettu. Skriptikorjaukset:
> T28 ja T29. **Tuoteomistajan päätökset 1.10.:** ProMet Oy:n rivit 104318–104320 menevät raportille, ja
> 35 konsernisiirron Active/New-riviä pitävät huomionsa. Jäljellä: palkka-CSV (1451).

**Tarkistettu 30.09. illalla (rekisteririskin CSV, [§ 6](findings/2026-09-30-kuukausiajo-rekisteri-riski.md)):**
R2:n 5 OOMI-riviä korjattu (fee 79,6813), R3:n päällekkäiset item 30 -rivit inaktivoitu, B044271:n ja
B044504:n `oomi_exc` tyhjennetty. **Q3:een 1.10. lisätään:** (a) B043367: lokakuu kuuluu raportoida Rainmaker Telepalvelu Oy:lle (tuoteomistaja 30.09.). RI 117171 Active/New on siis oikein. Rekisterissä on yhä Rainmaker Contact (CR 6777 alkaa 1.11.), joten tarkista, ettei ri_creation tee Warningia tai toista riviä. (b) B044504: `exceptional_end_date` tyhjennetty 30.09. (todennettu). (c) Yksikään Active-rivi ei saa olla `lease_fee_vat0` = 0. (f) Sweep kääntää 1.10. klo 00:30 noin 162 lokakuussa päättyvää pyörää, joilla on jo tapa, tilaan 2. **Jokaisella pitää silti olla lokakuun Active-rivi, ei Ended- eikä Warning-riviä.** Ended tulee vasta 1.11. (ADR 0002:n sopimusankkuri, todennettu 21.09. pyörällä 37874). Tarkistus tehdään T27:ssä.

**Puhdas riskiarvio 30.09. illalla** ([löydös](findings/2026-09-30-kuukausiajo-1-10-puhdas-riskiarvio.md), kolme auditoijaa ilman aiempia löydöksiä):
1196 ajoi 30.09. 08:22 lokiaikaa, 66/66 CR:ää, 0 virhettä (todennettu `scriptnote`). Ennuste oli kaksi
tuotannon Warningia. **Rekisteri-id 8893 / RI 117683 (ri_update D11, Joen Diesel Oy) korjattu 30.09. (käyttäjä).**
Syynä oli kaksi muutosta samassa kuussa, pidennys ja ennenaikainen lunastus (T23). Jäljelle jää
rekisteri-id 41345 (T21). **Q3:een 1.10. lisätään:** (d) tuotannon Warning-rivejä on korkeintaan 1 (41345),
(e) 8893:lla on lokakuussa vain yksi elävä rivi.

### [x] T27 — 1.10.2026: 162 sweepin kääntämää lokakuun pyörää raportoidaan Active ([lista](findings/2026-09-30-lokakuussa-paattyvat-162-sweep.md)) — **tehty 1.10.2026**

> [!NOTE]
> **Tulos 1.10. ri_updaten jälkeen (03:42 Hki): 162/162 pyörällä yksi lokakuun Active-rivi**, ja rekisterissä
> niiden status on 2. Mukana 45 Done-tyypin 2 CR:n pyörää (marraskuun Ended-rivi valmiina). B046434 sai uuden
> rivin 152076, eikä B037874:lle tai B038677:lle syntynyt tuplaa.
> [Löydös](findings/2026-10-01-ri-creation-tarkistus.md).

**Päivä: 1.10.2026, ri_creationin ja ri_updaten jälkeen, ennen CSV:tä (1451).** 162 pyörän kausi päättyy lokakuussa, ja niillä on
jo lunastustapa. Sweep kääntää ne 1.10. klo 00:30 tilaan 2/3. **Lokakuun rivin pitää silti olla Active**, ja Ended tulee
vasta 1.11. (ADR 0002). Aja löydöksen tarkistuskysely br_id-listalla, koska status 1 -rajaus ei enää toimi 1.10. jälkeen.
**Valmis kun** 162/162 pyörällä on tasan yksi lokakuun rivi, joka on Active (ei Ended, Warning tai puuttuva) ja sweep on kääntänyt statuksen.
Katso erityisesti:
- **45 pyörää, joilla on Done-tilainen tyypin 2 CR ja valmis marraskuun Ended-rivi, mutta ei lokakuun riviä.** A2-korjaus
  (`ri_creation.js:1146-1175`) ohjaa ne Active-polulle.
- B037874 ja B038677: niiden olemassa oleville Active-riveille ei saa syntyä tuplaa.
- B046434: lokakuun rivi 103913 on Deleted. Uuden Active-rivin pitää syntyä.

Jos yksikin puuttuu tai on Ended, **pysäytä ennen CSV:tä**: se on puuttuva palkanpidätys.

### [x] T28 — ri_update vaihe 1c: *Ended retrospectively* vertaa päättymispäivää eikä -kuuta — **todennettu 1.11.2026** ([löydös](findings/2026-10-01-turhat-ri-huomiot-kehitys.md) § Virhe 1)

> [!NOTE]
> **1.11.2026 todennettu tuotantoajosta:** Skriptin 1453 `stage counters` -loki: `c_flagged=69 | c_not_flagged=1182`. 202 aiheetonta hälytystä poistui (lokakuussa oli 285). T28 on valmis ja hyväksymiskriteeri täyttyi.

> [!NOTE]
> **21.10.2026: koodi tehty, tarkistettu täältä, ei commitoitu eikä ladattu.** `netsuite-monthly-reporting` `dev` (HEAD `981000c` + työpuun muutokset). T28, T29 ja T11:n
> monthly-reporting-osa on tehty samassa muutoksessa.
> - *Koodista todettu (T28):* `applyStage1cToRow`:n Ended-haara vertaa nyt kuukausia Helsinki-osilla (`getHelsinkiDateParts`, `endIdx + 1 < repIdx`).
>   `addDays` on poistettu (ei muita kutsujia). Active/New- ja Paused-haarat ovat ennallaan. Työohjeen § 1 mukainen.
> - *Koodista todettu (T29):* `stripProlongationTexts` on lisätty identtisenä kumpaankin MR-tiedostoon. Sitä kutsutaan `convertActiveRowToEnded`:ssa (myös kun `can_be_updated` = F; lokilause lisätään)
>   ja priority 0:n carryssa (tyhjä teksti → `carryNotificationTo` palauttaa true, ja rivi poistuu). UE-skripteihin on lisätty vain sopimuskommentit. Työohjeen § 2 mukainen.
> - *NetSuitesta todettu:* syyskuun alusta raportoiduilla RI-riveillä C3-lause on 137:llä, ja kaikki ovat täsmälleen koodin merkkijono. C4-lause on 214:llä, ja kaikki 214 osuvat koodin säännölliseen lausekkeeseen (0 ohi).
> - **21.10. commitoitu ja ladattu:** `dev` `f4640a0` (ei vielä pushattu, ahead 2). File Cabinet, kansio 33843: `mr_monthly_reporting_ri_creation.js` (394006) on 88 959 tavua ja
>   `mr_monthly_reporting_ri_update.js` (394008) 106 538 tavua, molemmat ladattu 21.10. klo 13:41. Koot ovat **tavulleen samat** kuin commitissa (CRLF).
>   UE-tiedostoja ei ladattu (15.9. versiot). Niiden muutos on pelkkä kommentti, joten ajettava koodi ei eroa.
> - **21.10. kylvetty testi B017530:llä läpi** ([tulokset](imports/2026-10-21-t28-t29-testi-b017530/README.md)): T28 negatiivinen (päättyi 10/2026, ei lippua) ja positiivinen (päättyi 1/2025, lippu),
>   T29 muunnos `can_be_updated` F ja T (C3/C4 pois, muu teksti säilyy, lokilause) sekä priority 0 -siirto Warning → Ended ilman C3/C4:ää. Virheitä 0.
> - **Siivous 21.10. todennettu:** 117469 on taas status 4, ja testirivit 154181–154183 ovat status 6. B017530:n elävät rivit ovat samat kuin ennen testiä (117469 Ended ja Warningit 117470, 117571).
>   Deploymenttien parametrit palautti käyttäjä (SuiteQL ei näe niitä). **Tarkista ennen 1.11. ajoa, että testipyörä-parametrit ovat tyhjät** (lokin ensimmäinen rivi ei saa olla `⚠ TEST SCOPE`).
> - **1.11. lisäksi (T67, [löydös](findings/2026-10-22-raportoitu-paattymisen-jalkeen.md)):** luokan C 10 marraskuun Ended-riviä saavat tekstin *Tarkastakaa…* (kysely löydöksessä, odotus 10/10; B033466:n lunastus peruttiin 28.10., T84), ja B020053 saa myöhästyneen Ended-rivin.
> - **1.11. tarkistuslista:** [`queries/kuukausiajo-tarkistuslista.md`](queries/kuukausiajo-tarkistuslista.md) (22.10.) kokoaa kaikki 1.11. tarkistukset: T28/T29, T11:n lokiversio, T67, D8 ja kattavuus.
> - **Jäljellä:** 1.11. todennus (4). ~~(1) commit, (2) lataus File Cabinetiin, (3) kylvetty testi ja siivous~~ (ri_creation ja ri_update ovat `TESTING`-tilassa ja ajetaan käsin, joten latauksen voi tehdä ennen 27.10., mutta ei 1.11. yönä),
>   (3) kylvetty testi B017530:llä (työohje § 3A) viimeistään 30.10., (4) 1.11. todennuskyselyt (§ 3B).

> [!NOTE]
> **9.10.2026:** Työohjeen oletukset hyväksytty: Ended-riviltä poistetaan vain jälkiveloituslauseet, Paused-rivit jäävät ennalleen, eikä "Ended voittaa Active" -koodilaajennusta tehdä (T23 → raportointi).

> [!NOTE]
> **9.10.2026:** Tuoteomistaja: **korjataan koodi** ennen 1.11. Työohje: `docs/monthly-reporting-korjaukset-t28-t29.md`.

> [!NOTE]
> **Tilanne 9.10.2026:** Korjausta ei ole tehty: `mr_monthly_reporting_ri_update.js:954` vertaa yhä päivää eikä kuukautta. Takaraja 1.11.

**Kun lokakuun raportit on lähetetty.** Korjaus tehdään `netsuite-monthly-reporting`-repossa erillisessä istunnossa.
`mr_monthly_reporting_ri_update.js:953-957` liputtaa jokaisen kesken kuuta päättyneen Ended-rivin. 1.10. liputettiin
202 väärin, ja ne korjattiin käsin. Konsernisiirtojen Active/New-huomio jää ennalleen (tuoteomistaja 1.10.).
**Valmis kun** korjaus on tuotannossa ja testattu löydöksen testirivien perusteella. Jos sitä ei ehditä
1.11. mennessä, marraskuun ajossa tehdään sama import.

### [x] T29 — Jälkiveloituksen teksti (C3 + C4) jää Ended-riville — **todennettu tuotannossa 5.11.2026** ([löydös](findings/2026-10-01-turhat-ri-huomiot-kehitys.md) § Virhe 2)

> [!NOTE]
> **Todennettu tuotantoajosta 5.11.2026 (SuiteQL 1.11.2026 datasta):**
> 1. **Ended-rivit:** Kysely `kuukausiajo-tarkistuslista.md` k. 7 palauttaa **0 riviä**. Yhdellekään marraskuun
>    Ended-riville ei siirtynyt C3- ("*Pyörän lunastus on myöhässä*") eikä C4-tekstiä ("*Vuokrakauden päättymispäivä on muuttunut*").
>    (Lokakuun 1.10. ajossa näitä oli 32 kpl, jotka vaativat käsinkorjauksen).
> 2. **Active-rivit:** Teksti säilyi niille kuuluvilla **44 aktiivisella jälkiveloitus-/viiverivillä**.
> 3. **Koodi ja File Cabinet:** `mr_monthly_reporting_ri_creation.js` (394006) ja `mr_monthly_reporting_ri_update.js` (394008)
>    ovat tuotannossa (`f4640a0` / `321066a`), ja `stripProlongationTexts` toimi odotetusti. Tehtävä valmis.

### [x] T21 — Rekisteri-id 41345: työnantaja rekisterissä ≠ sopimusrivit (ri_creation-Warning 1.10.) — **ratkennut 22.10.2026**

> [!NOTE]
> **22.10.2026 (SuiteQL):** Asiakaspalvelu teki 30.9. siirtopaketin Paree Group → Serres (Notion-1405 - 2A: CR 6888 tyyppi 1, 6889 tyyppi 11, 6890 tyyppi 7, kaikki Done).
> Paree Groupin vuokrarivi 97714 päättyy 31.10.2026, ja Serresin rivi 116443 (A005326) alkaa 1.11.2026. RI: lokakuu Ended (Paree) ja Active/New (Serres).
> Siirron päiväjako on oikein (siirtopäivä vs. laskutuksen alku). Verovapaus F rekisterissä ja lokakuun riveillä (tyyppi 1 päättää verovapauden). Oikea työnantaja on siis Serres.

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** Kootaan yhteen kaikki, mikä pitää selvittää muilta tahoilta. Ks. osio *Kysymykset muille tahoille* tiedoston alussa.

> [!NOTE]
> **Tilanne 9.10.2026:** Warning on poistunut: RI 118376 Ended (Paree Group), 118377 Active (Serres), ja rekisterissä on Serres. Asiakaspalvelu päättää oikean työnantajan.

Rekisterissä Serres Oy, mutta item 30 -rivit 97714 ja 97715 ovat Paree Group Oy:n sopimuksella. Syyskuun RI 98039 on Paree Groupilla,
eikä CR:ää ole (todennettu 30.09.). Ri_creation tekee lokakuulle Warning-rivin, joka pidättää työnantajan.
Asiakaspalvelu ratkaisee, kumpi työnantaja on oikein: joko rekisteri korjataan tai tehdään siirto-CR.

### [x] T22 — B026614: kaksi peräkkäistä siirtoa, lopputulos oikein (30.09.)

**Tausta (käyttäjä 30.09.):** Pyörä siirtyi elokuussa 2026 Solidium Oy:ltä Wärtsilä Finland Oy:lle. Syyskuun laskut
hyvitettiin Solidiumilta ja jälkiveloitettiin Wärtsilä Finlandilta. Syyskuussa 2026 tehtiin konsernin sisäinen siirto
Wärtsilä Finland Oy → Wärtsilä Oyj Abp. Laskutus menee lokakuusta Wärtsilä Oyj Abp:ltä.

**Todennettu NetSuitesta 30.09.:** Asiakas 373 on Wärtsilä Finland Oy ja 1767 Wärtsilä Oyj Abp. Pyörän CR:t, kaikki Done:
- 2A-paketti, luotu 31.08.:
  - CR 6031, tyyppi 1, `official_end` 31.08., `start` 1.10.
  - CR 6032, tyyppi 11, hyvitys, `start` 1.9.
  - CR 6033, tyyppi 7, jälkiveloitus, `start` 1.9.
- CR 6750, tyyppi 9 *Siirto konserni*, luotu 24.09., `start` 1.10., `end` 30.09. (loppu ennen alkua).

Ensimmäisen siirron `start_date` on 1.10., koska syyskuu korjattiin 11/7-CR:illä. Siksi molemmat siirrot
osuivat samaan 1196-ajoon 30.09. 1196 kirjoitti ensin CR 6031:n (→ 373) ja sitten CR 6750:n (→ 1767).
Rekisteri (1767) ja lokakuun RI 117176 (Active/New, CR 6750) ovat oikein.

**Tämän takia laskutus menee oikein.** CR 6031 ei ole vanhentunut. Sen RI-vaikutus on elo–syyskuun
Ended-rivi 117069, ja CR 6750 ohitti sen lokakuussa oikein.

**Jäljelle jäävä riski → T24.**

### [x] T25 — Verovapaus T siirron jälkeen: 31 rekisteriä ja 14 lokakuun RI-riviä ([löydös](findings/2026-09-30-verovapaus-siirroissa.md)) — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** Tuoteomistaja: syyskuun 31 virheellistä T-riviä **jätetään historiaksi**. Tulevat kuukaudet on korjattu (rekisteri 29/30, lokakuun RI 13/14). Jäännös B017961 tarkistetaan T25:n seurannassa marraskuun ajon yhteydessä. Automaation puute on kirjattu `docs/verovapaus-saannot.md`:hen.

> [!NOTE]
> **Tilanne 9.10.2026:** Lokakuun Active/New-riveillä verovapaus on T 40 rivillä: 33 tyypin 9 CR:llä (oikein), 1 tyypin 1, 1 tyypin 3 ja 5 ilman CR:ää. Jäljellä B017961 ja päätös syyskuun 31 T-rivistä.

Sääntö: [`docs/verovapaus-saannot.md`](docs/verovapaus-saannot.md). Syyskuun 58 tyypin 1 siirrosta 31:llä on rekisterissä T. Konsernisiirto ei selitä yhtään.
**Ennen 1.10. ri_creationia** tuoteomistaja päättää, korjataanko rekisteri F:ksi. Jos ei korjata, noin 10 uutta lokakuun T-riviä syntyy lisää.
Lokakuun 14 T-riviä ja syyskuun 31 T-riviä korjataan erikseen. Selvitä myös, mitä 6.8.2026 klo 17 ajettiin: systemnoten mukaan `verovapaa` muuttui F → T.
Automaatio puuttuu kaikista repoista.

**Päätökset 30.09.:**
1. Rekisteri korjataan.
2. F alkaa siitä uuden työnantajan Active/New-rivistä, jonka siirron UE luo tyypin 1 CR:stä.

**Import ajettu 30.09., todennettu: rekisterissä 29/30 ja lokakuun RI-riveillä 13/14 on F.** Poikkeus on B030311
(CR 6734, liikkeenluovutus), joka jäi T:ksi tarkoituksella. Jäljellä: B017961 lokakuun lopussa, syyskuun rivit (päätös)
ja automaatio. [`imports/2026-09-30-verovapaus-siirrot/`](imports/2026-09-30-verovapaus-siirrot/README.md).
Rekisterissä 30 pyörää, lokakuussa 14 RI-riviä. Aja **ennen 1.10. ri_creationia.** B017961 (CR 6818, RI:n vaihto 1.11.)
saa F:n lokakuun lopussa. Syyskuun 31 T-riviä ovat historiallisia, eikä niitä korjata ilman erillistä päätöstä.
Automaatio pitää lisätä kahteen repoon: monthly-reporting UE ja cr-scripts `cr_bike_register_apply`.

### [x] T24 — 1196 käsittelee saman pyörän CR:t ilman järjestystä — **siirretty 9.10.2026**

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** Ei koodikorjausta. Kyseessä on vahinko, joka pitää raportoida **etukäteen**. Kirjattu raportointiskriptin vaatimuksiin (sama osio), ja seuranta on T51:ssä.

> [!NOTE]
> **Tilanne 9.10.2026:** Korjausta ei ole tehty (`cr_bike_register_updater.js:73-82` ilman ORDER BY:tä). Takaraja 1.11.

Päätelty koodista: `cr_bike_register_updater.js:73-82` hakee tyypin 1/9 Done-CR:t, joiden `start_date` on seuraavan kuun 1. päivä,
ilman `ORDER BY`-ehtoa. Kun samalla pyörällä on kaksi CR:ää samalla alkupäivällä, viimeksi kirjoitettu voittaa. Järjestys on siis sattumaa.
B026614:llä (T22) järjestys osui oikein. Käänteisenä rekisteriin olisi jäänyt Wärtsilä Finland Oy.
Korjaus kuuluu `netsuite-subscrption-cr-scripts`-repoon: `ORDER BY custrecord_cr_created_date, id` tai Needs Review,
jos samalla pyörällä on useampi CR. Ennen jokaista kuunvaihdetta tarkista kysely: tyypin 1/9 Done-CR:t, joilla on sama pyörä ja sama
`start_date` = seuraavan kuun 1. päivä.

### [x] T23 — Kaksi muutosta samassa kuussa tuottaa tuplarivin (juurisyy, 8893) — **siirretty 9.10.2026**

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** Ei koodikorjausta. **Ended-rivin on aina voitettava** pidennys- ja ennenaikainen lunastus -tilanteissa. Kirjattu raportointiskriptin vaatimuksiin (`docs/poikkeamaraportointi-vaatimukset.md` § *Kuukausiraportoinnin ennakkovaroitukset*), ja seuranta on T51:ssä.

> [!NOTE]
> **Tilanne 9.10.2026:** Korjausta ei ole tehty (`mr_monthly_reporting_ri_update.js:1110`). Pyörä 8893 on nyt kunnossa (yksi lokakuun rivi). Takaraja 1.11.

Kun samalle pyörälle tulee samassa kuussa pidennys ja ennenaikainen lunastus, lokakuulle syntyy
samalle työnantajalle sekä Active- että Ended-rivi, ja ri_update D11 (`mr_monthly_reporting_ri_update.js:1110-1156`)
demotoi Active-rivin Warningiksi. Selvitä, kumpi UE-polku jättää vanhan rivin, ja kirjaa korjaus
`netsuite-monthly-reporting`-repoon. Sitä ennen tarkista käsin kuukausiajon edellä pyörät, joilla on samassa kuussa
Done-CR:t tyypeille 7 (pidennys) ja 2.

### [x] T16 — B044504 ja B044271: asiakaspalvelun CR (lokakuu) — **tehty 22.10.2026**

> [!NOTE]
> **22.10.2026 (SuiteQL):** **B044504:** keskenkauden CR 7165 (tyyppi 2, Done) ja hyvitys 7166 (Done), status 2, tapa 1, päättyy 31.10.2026, lokakuu Active ja marraskuu Ended.
> **B044271:** tuoteomistajan mukaan kunnossa ilman CR:ää: status 2, tapa 1, Paylink *kesken kauden lunastus* completed, lokakuu Ended.

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** **B044271 on kunnossa:** keskenkauden lunastukselta puuttui CR, mutta päättymispäivä ehti tulla, maksu on saapunut ja kausi on päättynyt. **B044504 tarvitsee yhä muutospyynnön:** Paylink-tilaus osoittaa, että sopimus päättyy kesken kauden (tilaus näkyy NetSuitessa vain CR:n kautta). Lisätty listaan *Kysymykset muille tahoille*.

> [!NOTE]
> **Tilanne 9.10.2026:** B044504 on kunnossa (status 1, lokakuun RI Active), joten sen voi sulkea. B044271 on jo status 2 / RI Ended. Kysy asiakaspalvelulta, tarvitaanko CR:ää vielä.

Molemmat odottavat CR:ää. B044504: molemmat poikkeuspäivät tyhjennetty 30.09. (todennettu, `subsc_end` 1.4.2027). B044271: status 1, `subsc_end` 5.9.2026, ei tapaa.

### [x] T17 — Välikuukaudet sopimuksen loppuun: raportoinnin käsittely suunniteltava (B016051) — **tehty ja todennettu 5.11.2026**

> [!NOTE]
> **Todennettu ja suoritettu 5.11.2026:**
> 1. **Maksulinkki lähetetty:** Skripti 1479 lähetti maksulinkin 4.11.2026 klo 08:07 Juha Äijälälle (`juha.aijala@alten.fi`).
>    Summa 112,00 € brutto (89,24 € netto), eräpäivä 31.12.2026, Paylink-tilaus 362795. Rekisterissä `link_sent = T`.
> 2. **Laskutus kunnossa:** Vuokrariviltä 72784 ei laskuteta mitään (tyhjä kausi 1.1.2027–31.12.2026). Hallintamaksurivi 18125
>    päättyy 31.12.2026 eikä laskuta tammikuuta 2027.
> 3. **Kuukausiraportointi korjattu:** Joulukuun 2026 RI-rivi 1268 on Paused (ei palkkavähennystä). Tammikuun 2027 virheellinen
>    Active/New -rivi 1269 asetettu tilaan **6 (Deleted)** 5.11.2026 (käyttäjä, todennettu SuiteQL:llä). Tammikuun 1.1.2027
>    kuukausiajo luo pyörälle Ended-rivin ilman virheellistä palkkavähennystä. Tehtävä valmis.

### [x] T18 — OOMI RI-rivi fee 0: selvitä syy ([löydös](findings/2026-09-30-oomi-ri-rivi-fee-nolla.md)) — **tehty 9.10.2026**

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** Fee 0 on **täysin mahdollinen ja oikea tilanne**: osa asiakkaista ei maksa palvelumaksua lainkaan sopimuksen mukaan. Koodikorjausta ("puuttuva hinta → Warning") **ei tehdä**.

> [!NOTE]
> **Tilanne 9.10.2026:** Data on korjattu: viidellä rivillä fee 79,6813, eikä lokakuussa ole fee 0 -rivejä. Juurisyy on auki. **Päätä**, suljetaanko data-osa ja erotetaanko koodikorjaus omaksi tehtäväkseen.

Rivit 116352–116356 luotiin 18.09. klo 14:32, fee 0, ilman automaatiolokia. Selvitä luoja ja
korjaa koodipolku niin, että puuttuva hinta tuottaa Warningin eikä 0:aa (omistava repo:
`netsuite-monthly-reporting`).

### [x] T19 — Siivoa pyörärekisteristä vahinko- ja peruttujen tilausten tietueet — **tehty 22.10.2026**

> [!NOTE]
> **22.10.2026:** B046830, B046739, B046740 sekä B004339 ja B046741 inaktivoitu (käyttäjä, klo 11:30–11:31, todennettu). Viittaukset tarkistettiin
> juuri ennen inaktivointia: 0 CR:ää, 0 sopimusriviä, 0 RI-riviä (myös Deleted) ja 0 Paylink-pyyntöä (`ns_bike_id` tai `notes` = externalid).

> [!NOTE]
> **9.10.2026:** Linkit tarkistettu: kolmella tietueella ei ole CR-, sopimusrivi-, RI- eikä Paylink-viittauksia. **Käyttäjä inaktivoi B046830, B046739 ja B046740.**

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** Käyttäjä kysyi, mitä tietueet ovat. Vastaus: B046830 on vahinkotilaus OOMI-siirrosta (Fleet-raportin virhe, oikea pyörä B043367). B046739 ja B046740 ovat peruttuja tilauksia (ei statusta, `oomi_exc` 31.5.2026). Odottaa käyttäjän kuittausta inaktivoinnista.

> [!NOTE]
> **Tilanne 9.10.2026:** B046830, B046739 ja B046740 ovat yhä aktiivisia, status on tyhjä, eikä niillä ole RI-rivejä. CR- ja sopimusrivilinkit on vielä tarkistamatta.

B046830 on vahinkotilaus OOMI-siirrosta (Fleet-raportin virhe), ja oikea pyörä on B043367. B046739 ja
B046740 ovat peruttuja tilauksia (status tyhjä, `oomi_exc` 31.5.2026). Inaktivoi tai merkitse, jotta
ne eivät toistu auditoinneissa. Tarkista ensin, ettei niillä ole RI-, sopimus- tai CR-linkkejä
(30.09.: ei lokakuun RI-rivejä).

### [x] T20 — B036939: kumpi hinta on oikea, 59,76 vai 79,68? — **tehty 22.10.2026**

> [!NOTE]
> **22.10.2026 klo 11:33 (käyttäjä, todennettu SuiteQL:llä):** `curr_subs_rent` 79,68 → **59,76** ja `curr_subs_admin` 11,95 → **15,94**.
> Molemmat vastaavat nyt ainoita voimassa olevia sopimusrivejä (70263 vuokra 59,76, 70264 admin 15,94; 11,95:n rivi 70324 on inaktiivinen).
> Ennen muutosta tarkistettu: syys- ja lokakuun RI-rivit (79402, 143851) olivat jo 59,76. **Seuraa:** palauttaako skripti 860 arvot kuun lopussa.

> [!NOTE]
> **9.10.2026:** Rivi 70263 (59,76, 1.1.2026–31.12.2029) on ainoa voimassa oleva item 30 -rivi. 70323 inaktivoitiin 30.9. Skripti 860 on SCHEDULED, mutta `scriptnote`:ssa ei ole sille yhtään riviä, joten ajoja ei voi todentaa. **Toimenpide (käyttäjä):** aseta `custrecord_sta_curr_subs_rent` = 59,76 käsin tai CSV:llä ja tarkista kuun lopussa, palauttaako jokin sen arvoon 79,68. Löydös: `findings/2026-10-09-b029420-hyvitettavat-ja-b036939.md`.

> [!NOTE]
> **Tuoteomistaja 9.10.2026:** **59,76 € on oikein:** sopimuksella kuukausivuokra on 75 € sis. ALV 25,5 % = 59,76 € netto. Rekisterin `curr_subs_rent` 79,68 on väärin. Selvitettävä, miksi `[STA] MR - Update Bike Register Fees` (860, ajastettu) ei ole korjannut sitä sopimusriviltä 70263. Korjataan joko ajolla tai CSV:llä.

> [!NOTE]
> **Tilanne 9.10.2026:** Ristiriita on yhä olemassa: rekisterissä 79,68, RI-riveillä 79402 (syyskuu) ja 143851 (lokakuu) 59,76.

R3:ssa jäljelle jäi item 30 -rivi 70263 (59,76), ja 79,68:n rivi 70323 inaktivoitiin. Rekisterin
`curr_subs_rent` on 79,68, ja syyskuun RI 79402 on 59,76. Tarkista sopimus ja korjaa se, joka on väärin,
ennen marraskuun laskua.

## 30.09.2026 (ke)

### [x] T4 — S1c: maksujen poimintakysely uudelleen — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** `paid_at` on täytetty 47/47 pyörällä. Kahdeksan uutta pyörää (B001220, B014289, B020743, B023083, B026911, B031196, B040304, B045628) siirtyy T10:een.

[`docs/status-sync-2-tasmaytysajo.md`](docs/status-sync-2-tasmaytysajo.md), rivi S1c. Ennen S3:a.
Huomaa [ADR 0009](docs/adr/0009-kauden-lopun-lunastus.md) kohta 4: tapa 1 ja `liab_settled_at`
kirjataan vain, jos pyörän päättymiskuu on alkanut eikä pyörällä ole tyypin 2/10 CR:ää. Muuten
kirjataan pelkkä `paid_at`.

> [!NOTE]
> **30.09. klo 15: import ajettu, 47/47 todennettu** ([README](imports/2026-09-30-s1c-maksupaivat/README.md)).
> Poimintakysely palauttaa 8 uutta pyörää. Niiden keskenkauden Paylink-maksut ovat 29.09., eli ne
> ovat osa A:n ikkunassa eivätkä ole myöhässä näkyviä maksuja. Ne on myös lisättävä T10:een (ei
> CR:ää). B046580 ratkesi (5005 linkitetty uuteen SO:hun 30.09.). Odottaa tarkastajaa ja 1.10.
> aamun tarkistusta.
>
> *Alkuperäinen muistiinpano:* **30.09.: poiminta 47, CSV valmis, import ajamatta.** [`imports/2026-09-30-s1c-maksupaivat/`](imports/2026-09-30-s1c-maksupaivat/README.md):
> 47 riviä, `SUM(id)` 1 115 808, pelkkä `paid_at`. Mukana ovat 31 Done-CR-pyörää, 15 CR:töntä
> pyörää (päättymiskuu ei alkanut) ja B006299 (S1b, status 2). B046580 on rajattu pois: Paylink 5005
> on käsiraha, ja sen SO- ja talletuslinkit osoittavat B031057:n lunastukseen. Aja README:n
> ennakkokyselyt juuri ennen importtia. **Valmis kun** jälkitarkistukset a) ja b) palauttavat 0 ja
> poimintakysely palauttaa enää B046580:n. B003280 ja B003403 ovat kunnossa (29.09.).

### [x] T15 — 95 status 2/3 -pyörää ilman `paid_at`:ia (erillinen tehtävä, päätetty 30.09.) — **suljettu 22.10.2026**

> [!NOTE]
> **Suljettu 22.10.2026 (käyttäjä hyväksyi 21.10. ehdotuksen).** Oikeat tapaukset B004026 ja B015557 korjaantuivat 13.10. Jäljelle jäävät noin 258 pyörää
> ilman Paylink-maksua ovat ADR 0010:n mukaan sallittuja, koska CR on keskenkauden lunastuksen todiste ja tyhjä `paid_at` kuuluu silloin jättää tyhjäksi.

> [!NOTE]
> **Tarkistus 21.10.2026 (SuiteQL):** B004026 ja B015557 ovat korjaantuneet. Pyyntörivit 20612 ja 20706 nousivat tilaan **3** 13.10.,
> joten retry-skriptiä ei tarvitse selvittää. Molemmat ovat status 2 / tapa 1 / `paid_at` 9.10. / IC 31.10.
> B004026:n `liab_settled_at` 9.10. = keskenkauden CR 7159:n luontipäivä (Done 9.10.), ja B015557:n 12.10. = CR-käsittelyn päivä (ADR 0008).
> Tehtävästä on auki enää jäännös: noin 258 pyörää ilman Paylink-maksua, mikä on ADR 0010:n mukaan sallittua. Ehdotus: sulje T15.

> [!NOTE]
> **Tarkistus 12.10.2026: suurelta osin korjaantunut.** Status 2/3 -pyöristä, joilla on Done-tilainen tyypin 2 CR, ilman `paid_at`:ia
> on enää **267/1 914** (9.10.: 575/1 908). Niistä 171 on status 2 ja 96 status 3. Valmistunut Paylink-maksu on vain yhdeksällä:
> - **Seitsemän** on status 3 -pyöriä, ja niiden maksut ovat tuotteilla *Työsuhdepyörän palautus* (6) ja *Käytetyn polkupyörän myynti* (1). Ne eivät ole lunastusmaksuja, joten `paid_at` kuuluukin jäädä tyhjäksi.
> - **B004026** (*loppulunastus*, 2 844 €, maksettu 9.10.) ja **B015557** (*kesken kauden lunastus*, 749 €, maksettu 9.10.): molemmat pyyntörivit (20612, 20706) ovat
>   `ns_status` = **5 Pending Bike**, vaikka `pl_ns_bike_id` on asetettu. SO:ta ei siksi ole, eikä 2.0:n maksutodiste (`ns_status` = 3 ja SO type 3/4) täyty.
>   Retry-skriptin pitäisi nostaa ne (paylink-order-tracking). **Seuraa:** kun rivit nousevat tilaan 3, 2.0 kirjoittaa `paid_at`:in yöllä. Jos ne ovat yhä tilassa 5 15.10., selvitä retry-skripti. B004026:n 2 844 € on loppulunastukseksi poikkeuksellisen suuri.
>
> Lopuilla noin 258:lla ei ole valmistunutta Paylink-maksua. ADR 0010:n mukaan CR riittää keskenkauden lunastuksen todisteeksi, joten tyhjä `paid_at` on niillä sallittu.

> [!NOTE]
> **Tilanne 9.10.2026:** Joukko on kasvanut: status 2/3 -pyöristä, joilla on Done-tilainen tyypin 2 CR, 575/1 908 on ilman `paid_at`:ia. Tarkista 1480:n live-ajon jälkeen, kattaako se nämä.

Löytyi T4:n yhteydessä. 95 status 2/3 -pyörällä on syyskuun maksutodiste (Paylink tai maksettu
lunastuslasku), mutta `redemption_paid_at` on tyhjä. Osa A lukee vain Active-pyöriä. Lähes kaikilla
on Done-tyypin 2 CR, ja maksu näkyi vasta käännön jälkeen. Rivit eivät vaikuta statukseen,
IC-päivään eivätkä lokakuun RI-riveihin. Erikseen katsottavat: **B038940, B043876 ja B046071** ovat
Returned-tilassa tavalla 5, ja kysely löysi niille lunastustyyppisen todisteen. Maksun tarkoitusta ei
ole todennettu tietueesta. [Returned-löydös 29.09.](findings/2026-09-29-returned-statukset.md) mainitsee
B043876:n ja arvioi, että status 3 -pyörän Paylink-maksu voi olla myös vahingonkorvaus. Lue Paylinkin
tuote ennen luokittelua,
ja **B006022**:lla on tapa 1, `liab_settled_at` 01.07. ja maksu 31.08. ilman CR:ää. Poimintakysely
on T4:n kysely, kun status on 2/3 ja maksu 1.9. jälkeen, ja tavat 6 ja 8 on rajattu pois.

### [x] T5 — S3: täydentävä IC-CSV — **vanhentunut 9.10.2026**

> [!NOTE]
> **9.10.2026:** ADR 0011 (6.10.) siirsi IC-päivät status-sync 2.0:lle (T41). Täydentävä CSV tarvitaan vain, jos 2.0 ei ole livenä ennen 29.10. IC-ajoa.

> [!NOTE]
> **6.10.2026: [ADR 0011](docs/adr/0011-ic-paiva-velvoitteista.md) muuttaa tämän säännön.** Joukkoehto on nyt *velvoitteet
> hoidettu, ei done*, ei *status 2/3, IC-myyty*. Tehtävä korvautuu status-sync 2.0:n ensimmäisellä ajolla (T41). Aja CSV
> enää vain, jos taloustiimi tarvitsee päiviä ennen sitä, ja silloin uudella ehdolla.

Sama sääntö ja sama joukkoehto kuin T2:ssa. Mukaan tulevat pyörät, jotka ovat kääntyneet T2:n
jälkeen (CR:t, maksut, T1:n kääntymättömät). **Valmis kun** sama kysely palauttaa 0 ennen
kuunvaihdetta.

> [!NOTE]
> **30.09.:** T2 tehtiin käsin 29.09. (käyttäjä, noin 1 200 pyörää taloustiimin kiireellisen tarpeen vuoksi).
> Täytön jälkeen jäljellä oli 336. Käyttäjä täytti käsin 13 pyörää, jotka vaativat ihmisen silmää,
> klo 15:54–16:13. **Jäljellä 325** ([löydös](findings/2026-09-30-t5-ic-paiva-puuttuu.md)): 280 OOMI-pyörää
> tavalla 8, 38 OOMI-pyörää tavalla 1 (14 S4-pyörää, 23 kesä–heinäkuussa kääntynyttä ja uusi B044026) ja 7 muuta.
> Tavan 8 ryhmä odottaa päätöstä (ks. *Auki*: status-sync 2.0 ja IC-päivä).

### [x] T6 — Vanha status-sync pois ajastuksesta — **tehty 6.10.2026 (käyttäjä)**

> [!WARNING]
> **6.10.2026: käyttäjä poisti 1440:n ajastuksen ennen kuin 2.0 on valmis** (päätös E6 kumottu, [ADR 0015](docs/adr/0015-status-sync-2-tarkennukset.md)).
> Siitä asti kukaan ei kirjaa maksuja, käännä statuksia eikä kirjoita IC-päiviä. 1440 ajoi viimeksi yöllä 5.→6.10.
> (`scriptnote`). Takarajat: T54.

> [!IMPORTANT]
> **Päätös E6, tuoteomistaja 30.09.2026: vanhaa ajastusta ei pysäytetä ennen kuin 2.0 on valmis.**
> `customdeploy_gbb_redemption_sync` (1440, päivittäin klo 00:30) pysyy *Scheduled*-tilassa. Vaihto tehdään
> samana päivänä: 2.0 → *Scheduled* ja vanha → *Not Scheduled*
> ([suunnitelma § Lokakuu](docs/status-sync-2-tasmaytysajo.md#lokakuu--käyttöönotto-kerralla)).

**Peruste (todennettu NetSuitesta 30.09.):** sama deployment ajaa sekä osan A että kalenterisweepin.
Rekisterissä on 1 017 Active-pyörää, joiden `subsc_end_date` on lokakuussa. Niistä 162:lla on jo tapa, ja 855:ltä
tapa puuttuu. Jälkimmäiset saavat tavan vain osan A havaitsemasta lokakuun maksusta. Jos ajastus pysähtyisi, ne jäisivät
Active-tilaan, ja 1.11. extension loisi niille tyypin 7 CR:n.

**Takaraja:** jos 2.0 ei ole valmis, vanha pysyy päällä vähintään 1.11. klo 00:30 ajon yli.
Osan A tunnetut viat hoidetaan lokakuussa T26:lla.

### [x] T26 — Lokakuu: osan A viikkotarkistus CSV:llä, kunnes 2.0 on käytössä — **rauennut 21.10.2026**

> [!NOTE]
> **21.10.2026:** valmis-ehto "2.0 on käytössä" täyttyi 12.10. (T54, T55), joten varasuunnitelmaa ei tarvita.

> [!NOTE]
> **Tilanne 9.10.2026:** 1440 on pois ajastuksesta (export 9.10.: `NOTSCHEDULED`). 1480 ajaa vielä vain dry runia (T54), joten **varasuunnitelma 28.10. on voimassa**, kunnes T55 menee läpi.

Joka maanantai (5.10., 12.10., 19.10., 26.10.) ja 30.10.:
1. **Myöhästyneet maksut:** S1/S1c-poimintakysely
   ([löydös](findings/2026-09-23-status-sync-maksuikkuna-hukkaa-myohaiset-maksut.md)) → täydennys-CSV kuten S1b.
   Kauden lopun pyörille tapa 1 + `liab_settled_at` + `paid_at`. Keskenkauden pyörille (ADR 0008) vain `paid_at`.
2. **Ennenaikainen tapa 1:** kysely *status 1, tapa 1, ei tyypin 2/10 CR:ää Pending/Done, päättymiskuu ei alkanut*
   (T1/K4). Löydöksistä päättää tuoteomistaja.

**Valmis kun** 2.0 on käytössä tai 30.10. poiminnat palauttavat 0, jolloin 1.11. extension ei näe maksettuja Active-pyöriä.

> [!IMPORTANT]
> **7.10.: koska 1440 on pois päältä (T6), tämä on ainoa varasuunnitelma.** Jos 2.0 (T54) ei ole tuotannossa
> **28.10.**, aja kohta 1 kaikille lokakuun maksuille (ei vain myöhästyneille) sekä IC-päivät CSV:llä ADR 0011:n ehdolla
> (tapa asetettu, ei done) ennen taloustiimin IC-lunastusta 29.10.

---

## Syyskuu, käyttäjä ajaa (ADR 0010)

### [x] T7 — `decided_at`-historia CSV:llä — **tehty 22.10.2026**

> [!NOTE]
> **Tulos 22.10.2026:** P2 ja `01-decided-at-2026-10-22.csv` (1 749 riviä) ajettu (käyttäjä). Kenttäsääntöjen § 10:n kysely *Päätöspäivä ≠ CR:n luontipäivä*
> palauttaa **1**: B023943, jonka vakuutuslunastus on peruttu tyypin 10 CR:llä 7152. Tämä on odotettu väärä positiivinen. Myös LU11 näyttää sen.
> Uusia RI-rivejä ei syntynyt. Statuksia ei muutettu (status 1 -pyörät B011627 ja B043001 ennallaan).

> [!IMPORTANT]
> **22.10.2026: valmis ajettavaksi, käyttäjä ajaa P2 → T7.** Peruste on tarkistettu tämän päivän datalla: poikkeava joukko on täsmälleen 9.10. CSV
> (1 750 / 37 171 556), eikä uusia poikkeamia ole syntynyt, koska käsittelijä kirjoittaa `decided_at`:in 14.10. alkaen. Uusi tiedosto on
> `imports/2026-09-25-decided-at-historia/01-decided-at-2026-10-22.csv`: **1 749 riviä, `SUM(id)` 37 147 613**. **B023943** on poistettu, koska sen
> vakuutuslunastus on peruttu tyypin 10 CR:llä 7152. P2:n `SUM(id)` on 22 902 (README:n 18 902 oli laskuvirhe). Jälkitarkistuksen odotus on 1 (B023943).
> Ohjeet: kummankin kansion README, § *Päivitys 22.10.2026*.
>
> **22.10.2026 klo 10: P2 ajettu ja todennettu.** Päivät ja nimet ovat oikein, jälkitarkistukset palauttavat 0, eikä uusia RI-rivejä syntynyt.
> T7:n esitarkistus P2:n jälkeen on 1 750 / 37 171 556 / 114 / 46 560, kuten odotettiin. **Seuraavaksi T7:n CSV.**

> [!NOTE]
> **9.10.2026:** Importit valmiina: `imports/2026-10-09-p2-cr-luontipaivat/` (5 + 3 riviä) ja `imports/2026-09-25-decided-at-historia/01-decided-at-2026-10-09.csv` (1 750 riviä, SUM(id) täsmää). **Käyttäjä ajaa järjestyksessä P2 → T7.** P2-haussa löytyi 39 muuta CR:ää, joiden luontipäivä on taannehtiva. Tyypin 2 CR:iä niiden joukossa ei ole, joten ne eivät vaikuta T7:ään. Ne on listattu P2:n README:hen.

> [!NOTE]
> **9.10.2026:** P2 ratkaistu. CSV generoidaan uudelleen (päiväys 2026-10-09), ja kopioitujen CR:ien pyörille käytetään korjattua luontipäivää. **Ajojärjestys:** P2-import ensin, sitten T7 (käyttäjä ajaa).

> [!NOTE]
> **Tilanne 9.10.2026:** Kenttäsääntöjen § 10 -kysely palauttaa 1 750 riviä (CSV:ssä 1 735). Generoi CSV uudelleen, kun P2 on ratkaistu.

> **Odottaa P2:ta** (4 riviä, joiden CR:n luontipäivä on taannehtiva).

[`imports/2026-09-25-decided-at-historia/`](imports/2026-09-25-decided-at-historia/README.md). Noin
1 735 pyörää saa arvon `decided_at` = uusimman Done-tilaisen tyypin 2 CR:n luontipäivä. **Valmis
kun** kenttäsääntöjen § 10:n kysely *Päätöspäivä ≠ CR:n luontipäivä* palauttaa 0.

### [x] T8 — Poikkeuspäivät `subsc_end_date`:iin CSV:llä — **peruttu 21.10.2026 (tuoteomistaja)**

> [!IMPORTANT]
> **Peruttu 21.10.2026. CSV:tä ei ajeta.** Tuoteomistajan mukaan nykyiset `subsc_end_date`-arvot ovat oikein. Data tukee tätä:
> 14/15:llä taloustiimin IC-lunastus (done = T) on tehty `LAST_DAY(subsc_end_date)`:n mukaan, ei poikkeuspäivän. Syyskuun riski
> (Active-RI-rivit päättyneille) on poistunut, koska kaikki 15 ovat status 2 ja päättyneet viimeistään 30.09.2026. Kirjattu ADR 0010 k. 8:aan (*Kumottu 21.10.2026*).
> T11 ei enää riipu T8:sta. ~~**Jäljelle jää B044906.**~~ **B044906 hoidettu 21.10.:** tuoteomistaja vahvisti oikeaksi päivämääräksi 31.08.2026 ja korjasi
> `subsc_end_date`:n käsin. Todennettu SuiteQL:llä: `subsc_end_date` = `exceptional_end_date` = IC-päivä = 31.08.2026, done = T, status 2.

> [!NOTE]
> **Esitarkistus 21.10.2026 (ennen perumista):** Kysely palauttaa 17 riviä, `SUM(id)` 718 024 ja MIN/MAX 37 520 / 46 740. Tämä on täsmälleen CSV:n 15 riviä
> (`SUM(id)` 624 545) + B046739 + B046740 (T19:n inaktivointi on tekemättä). Kaikki 15 CSV-pyörää ovat status 2, ja niiden `subsc_end_date` = CSV:n `subsc_end_date_nyt`.
> **IC-vaikutus on nolla:** kaikilla 15:llä `ic_redemption_done` = T, joten status-sync 2.0 ei korjaa IC-päivää eikä hintaa, vaikka `subsc_end_date` aikaistuu.
> Sivuhuomio: B046675:llä on yhä tapa 8. 9.10. päätetty CSV (`imports/2026-10-09-pyorapaatokset/`, tapa 1) näyttää ajamattomalta.

> [!NOTE]
> **9.10.2026:** CSV:ssä on **15** riviä (`01-subsc-end-date-2026-10-09.csv`). B040468 on jo oikein (30.6.2026), joten se jätettiin pois. Käyttäjä ajaa.

> [!NOTE]
> **9.10.2026:** Tuoteomistaja: **ajetaan.** CSV päivitetty 16 pyörälle (B046739 ja B046740 pois, inaktivoidaan T19:ssä). Käyttäjä ajaa. **Ennen T11:n koodin latausta.**

> [!NOTE]
> **Tilanne 9.10.2026:** 17/18 pyörällä `subsc_end_date` ≠ CSV:n arvo, eli importtia ei ole ajettu. **Päätettävä:** tarvitaanko korjausta, kun 2.0 ei lue poikkeuspäiviä (ADR 0015)? B046739 ja B046740 ovat ilman statusta.

[`imports/2026-09-25-poikkeuspaivat-subsc/`](imports/2026-09-25-poikkeuspaivat-subsc/README.md), **18**
pyörää (33 → 18 P1-päätöksellä 25.09.). **T1c:n jälkeen ja ennen T11:tä.** Aja README:n tarkistuskysely juuri ennen importtia. **Valmis kun**
jälkitarkistus palauttaa 0.

---

## Lokakuu 2026 (ADR 0010)

### [x] T9 — Staria-hyvitysskripti pois ajastuksesta — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** Tehnyt käyttäjä. Deployment-export 9.10. klo 13:24: `customdeploy_sta_mr_mid_life_redemption` ja `customdeploy_sta_mr_mid_life_redemp_on` ovat molemmat `NOTSCHEDULED`. Viimeinen lokirivi (`scripttype = 966`) on 9.10. klo 13:01 Helsingin aikaa. **Tarkista 10.10., ettei uusia rivejä ole tullut.** B031217 käsitellään erikseen.

> **Ajankohta riippuu P3:sta.**

`customdeploy_sta_mr_mid_life_redemption` → *Not Scheduled*. Skripti ajaa 24.09. kahden tunnin
välein, eikä se osaa tehdä hyvityksiä oikein. Tyypin 11 CR on ainoa hyvityspolku. Selvitä samalla
B031217 (`sta_redemption_date` 30.11.2025, `cm_processed` F). **Valmis kun** `scriptnote` ei näytä
uusia ajoja (`scripttype = 966`).

### [x] T10 — 19 keskenkauden maksua ilman CR:ää, yksitellen — **siirretty 22.10.2026 cf-gbb-toolsin poikkeamaraporttiin**

> [!IMPORTANT]
> **22.10.2026 (käyttäjä): ei seurata enää tässä repossa.** Keskenkauden maksut ilman CR:ää nousevat cf-gbb-toolsin `netsuite-reporting`-poikkeamaraportille
> tarkistuksena **KL2** (*Keskenkauden maksu ilman tyypin 2 CR:ää*, `src/app/lib/tools/netsuite-reporting/checks/kl2.ts`). Ehto ajettiin 22.10.: **45 pyörää**,
> joista T10:n 13 jäljellä olevasta 12. **Aukko:** B046429 puuttuu, koska se on maksettu työnantajan laskulla (INVGBB1009935, 2M-IT Oy, 1 172 €, maksettu),
> ja KL2 lukee vain Paylinkiä. Ks. T69.

> [!NOTE]
> **Tilanne 9.10.2026:** Pending-tilaisia tyypin 2 CR:iä on 0. T4:n kahdeksan pyörää on lisätty tähän. B036379 (maksu 14.09., ei CR:ää) kuuluu myös tähän.
>
> **22.10.2026: B036379 hoidettu CR:llä 7292 + 7293 (T66).** Lokakuun Active-rivin oikaisu tulee suunnitellusti marraskuun Ended-rivin lipulla 1.11.
> ([löydös](findings/2026-10-22-raportoitu-paattymisen-jalkeen.md)).
>
> **Nykytila 22.10. (28 pyörää, SuiteQL):**
> - **13 CR:llä, päättyy 31.10.:** lokakuu Active ja marraskuu Ended, oikein. B001220, B010162, B014289, B023083, B024292, B026437, B026911, B027393, B031196, B040304,
>   B042663, B045628, B046058.
> - **2 CR:llä, päättyminen jo raportoidun kuukauden takana:** B036379 (30.09.) ja B029495 (31.08., syys- ja lokakuu Active, tapa 6). Lippu tulee marraskuun Ended-riville 1.11.
> - **13 yhä ilman CR:ää** (asiakaspalvelu): B005492, B013550, B014042, B020743, B021319, B027471, B029483, B032764, B040838, B041610, B043416, B044011, B046429.
>   Aikaisin päättyy B021319 (31.01.2027). Jokainen kuukausi ilman CR:ää on raportoitu Active-tilaisena, ja CR:n myöhempi virallinen päättymispäivä tuottaa takautuvan oikaisun.

Omistaja on asiakaspalvelu. Lista on [löydöksessä](findings/2026-09-24-keskenkauden-maksu-ilman-cr.md)
(A1 12 kpl, A2 7 kpl). CR:t tehdään käsin, ei importilla. Luontipäivä on todellinen luontipäivä.
Aikaisin päättyy B010162 (31.12.2026). Myös B013550, B029483, B040838 ja B041610 käsitellään
tässä: niillä on tapa 1 ilman CR:ää.

**Lisätty 30.09. (T4:n jälkeen):** B001220, B014289, B020743, B023083, B026911, B031196, B040304
(OOMI) ja B045628 (OOMI). Paylink-tuote on kaikilla *Työsuhdepyörän kesken kauden lunastus*,
maksettu 29.09., ei tyypin 2/10 CR:ää, ja ne päättyvät 06/2027–07/2028. Vanha osa A kirjoittaa
todennäköisesti tavan 1 ja `paid_at`:n yöllä 30.09./1.10. (sallittu poikkeama, Q3). Status ei käänny
ennen päättymiskuuta ilman CR:ää (tarkistettu koodista 30.09.). **Jos jollekin tehdään palautus-CR
(2D), tapa 1 on tyhjennettävä ensin**, muuten pyörä kääntyy Redeemed-tilaan Returned-tilan sijaan.

### [x] T11 — Kirjasto: päättymisajankohta = `subsc_end_date` — **tehty ja todennettu kaikissa skripteissä 1.11.2026**

> [!NOTE]
> **21.10.2026: koodi valmis ja ladattu. Ajonaikainen todennus odottaa.** cr-scripts PR #12 (`c7b484a`, `ee7e1e8` + `3ae6040`): `gbb_lunastus_lib` **1.2.0** lukee vain `subsc_end_date`:n,
> ja `handler_lunastus` ei enää hae poikkeuskenttiä (hälytys- ja H3-lokiteksti korjattu). Testit 98/98 (ajettu täältä).
> *NetSuitesta todettu:* File Cabinet `gbb_lunastus_lib.js` (470259) on 21 949 B ja `handler_lunastus.js` (182583) 30 063 B, molemmat ladattu 21.10. klo 16:34, **tavulleen samat** kuin commit (CRLF).
> Muut kirjaston lukijat eivät muuttuneet (`ue_gbb_redemption_decided_at` 14.10., `cr_lunastus_plan` 14.10.).
> **Valmis kun:** lokissa näkyy `gbb_lunastus_lib=1.2.0`. Tarkistettavat: 1480:n yöajo 22.10. (0 ERROR-riviä, kirjoitusmäärä normaali), 1199:n
> seuraava tyypin 2 CR (esim. CR 7292, T66) ja 1452/1453 viimeistään 1.11. Tämän repon kenttäsäännöt ja CLAUDE.md:n porttikysely päivitetty 21.10.
>
> **22.10.2026:** ✅ **1480** lokittaa `gbb_lunastus_lib=1.2.0` (yöajo 21.→22.10., 30 kirjoitusta, 0 virhettä). ⏳ **1199:** CR 7292 ajettiin vielä
> 1.1.0:lla, koska se käsiteltiin ennen latausta (T66). Odotetaan seuraavaa tyypin 2 CR:ää. Jäljellä ovat siis 1199 ja 1452/1453.
>
> **23.10.2026:** ✅ **1199** (SuiteQL + `scriptnote`): 22.10. käsiteltiin 57 tyypin 2 CR:ää (7294–7368, Notion-erä), ja `gbb_lunastus_lib=1.2.0` näkyy 57 AUDIT-rivillä.
> Kaikilla 57:llä `liab_settled_at` = `decided_at` = CR:n luontipäivä. Porttikvadrantti: 41 status 1 / tapa 1 ja 1 status 1 / tapa 5 tulevalla päättymiskuulla (deferred),
> 12 status 2 / tapa 1, 1 status 2 / tapa 7 ja 2 status 3 / tapa 5 kuluvalla kuulla. **Solu "2/3 + tuleva" = 0.** Ainoa ERROR on CR 7369 (Notion-1638, tupla CR:stä 7366, sama pyörä 14717):
> T13:n 13.10. sääntö "toinen tyypin 2 CR → Error" toimi ensimmäisen kerran tuotannossa, eikä mitään kirjoitettu. 7369 on peruttava käsin (Cancelled).
>
> **1.11.2026:** ✅ **1452/1453** (SuiteQL `scriptnote` 1452 1.11. klo 08:13): `mr_monthly_reporting_ri_creation.js | summarize | done` lokittaa `gbb_lunastus_lib=1.2.0 | scanned=46650 created=32806 converted=47 mapErrors=0`. Kaikki kolme lukijaa (1480, 1199, 1452/1453) on todennettu tuotannossa versiolla 1.2.0. T11 on valmis.

> [!IMPORTANT]
> **21.10.2026: T8 peruttiin, joten T11 ei riipu siitä.** Alla olevat "vasta T8:n jälkeen" -ehdot ovat vanhentuneet.
> Edellytyksistä on jäljellä yksi (B044906 korjattu 21.10. arvoon 31.08.2026): istunnossa tarkistetaan, miten 15 päättyneen pyörän Ended-RI-rivit reagoivat päättymisajankohdan
> muutokseen (ri_update *Ended retrospectively*, päätelty, ei todennettu). Pyörät: B037520, B037916, B038366, B038758, B039116, B039319, B039324,
> B039536, B042527, B043381, B044906, B045099, B045901, B046201, B046675.

> [!NOTE]
> **21.10.2026: monthly-reporting-osa tehty (ei commitoitu eikä ladattu).** `ri_creation` ja `ri_update` eivät enää lue eivätkä välitä poikkeuskenttiä kirjastolle.
> Kirjaston `COALESCE` antaa siksi niille aina `subsc_end_date`:n, vaikka kirjasto on yhä 1.1.0.
> - **Vaikutus:** NetSuitessa `COALESCE` ≠ `subsc_end_date` enää 16 pyörällä: 14 status 2 (ei B044906, korjattu) ja B046739/B046740 (status tyhjä, T19).
>   Kaikilla 14:llä on jo Ended-RI-rivi (raportointipäivät 9.8.–1.10.), ja kaikki päättyvät ≤ 30.09. *Koodista päätelty:* ri_creation ohjaa ne
>   `ended_already_reported`-haaraan, eikä ri_update käsittele niitä (ei 1.11. rivejä). Muutos on niille neutraali, ja T11:n tarkistuskohta on näin hoidettu.
> - **21.10.: tuoteomistaja päätti tehdä kirjaston nyt** (ei 2.11. jälkeen). Työohje on [`docs/cr-scripts-lunastus-lib-1-2-0-tyoohje.md`](docs/cr-scripts-lunastus-lib-1-2-0-tyoohje.md). Lataus ennen 28.10. iltaa.
> - **Jäljellä cr-scripts-puoli:** `gbb_lunastus_lib.js:127-128` (1.1.0), `handler_lunastus.js:27-28` ja `ue_gbb_redemption_decided_at.js` lukevat yhä poikkeuskentät.
>   Ei kiireellinen ennen 1.11.: ero koskee vain yllä olevia 16 pyörää, jotka ovat jo päättyneitä tai inaktivoitavia. Uusi tyypin 2 CR niille on epätodennäköinen (päätelty, ei estetty). Tehdään cr-scripts-istunnossa (kirjasto 1.2.0).

> [!NOTE]
> **9.10.2026:** Agentti löysi, että `COALESCE` on **`gbb_lunastus_lib`:ssa cr-scripts-repossa** (`KENTAT.PAATTYMISAJANKOHTA`), ei monthly-reportingissa. T11 tehdään siis **cr-scripts-istunnossa yhdessä H1–H6:n kanssa** (T13). Työohjeen osio on tiedostossa `docs/monthly-reporting-korjaukset-t28-t29.md` § T11. Päivitettävät kyselyt: `docs/lunastuksen-kenttasaannot.md` rivit 31, 449, 521, 547, 560 ja 630.

> [!NOTE]
> **9.10.2026:** Tuoteomistaja: **tehdään** ennen 1.11. samassa monthly-reporting-istunnossa kuin T28 ja T29. Työohje: `docs/monthly-reporting-korjaukset-t28-t29.md` § T11. Edellytys: T8 on ajettu.

> [!NOTE]
> **Tilanne 9.10.2026:** Status-sync 2.0 lukee `subsc_end_date`:a suoraan. Monthly-reportingin `COALESCE` on ennallaan. Tehtävä rajautuu monthly-reportingiin ja riippuu T8:sta.

Vaatimus K1 [vaatimuslistassa](docs/keskenkauden-lunastus-vaatimukset.md). Tämä toteutetaan
omistavassa repossa, ja **vasta T8:n jälkeen**. Päivitä samalla tämän repon `queries/` ja
kenttäsääntöjen `COALESCE`-kyselyt.

### [x] T12 — D9: 15 Fleet-päättynyttä Active-pyörää ilman selvitystapaa — **ratkaistu 25.09., ks. T1c**

> Alla alkuperäinen kuvaus.

[ADR 0010](docs/adr/0010-keskenkauden-lunastus.md) § Avoin päätös. Tuoteomistaja päättää: OOMI:n
kauden lopun käsittely (tapa 1) vai CR? T8 kopioi niiden päivän `subsc_end_date`:iin, joten
päätös ei riipu T11:n ajoituksesta. Pyörät ovat jumissa, kunnes päätös on tehty.

### [x] T13 — Handlerin vaatimukset H1–H6 — **toteutettu, testattu ja tuotannossa todennettu 5.11.2026**

> [!NOTE]
> **Tuotantotodennus 5.11.2026 (SuiteQL + paikallinen `cr-scripts`-repo):**
>
> 1. **Koodi ja yksikkötestit:** PR #10 (`cadf70e`, H1–H6) ja PR #12 (1.2.0) yhdistetty `main`-haaraan. Yksikkötestit ajettu paikallisesti:
>    **98/98 testiä läpi, 0 virhettä**. File Cabinetin tuotantotiedostot vastaavat `main`-haaraa (`cr_lunastus_plan.js` 507687,
>    `handler_lunastus.js` 182583, `gbb_lunastus_lib.js` 470259).
> 2. **Tuotantoajojen todennus (SuiteQL):** 14.10. jälkeen käsitelty **151 kpl** tyypin 2 CR:iä Done-tilaan.
>    - Työohjeen § 6 tarkistus 1: **0 kpl** (yhdeltäkään Done-CR:ltä ei puutu virallista päättymispäivää tai luontipäivää).
>    - Työohjeen § 6 tarkistus 2: **0 poikkeamaa** (kaikilla 151:llä `decided_at` = `settled_at` = `cr_created_date`).
>    - Statusportti toimii: **0 pyörää** käännetty ennenaikaisesti tilaan 2/3 ennen päättymiskuukautta.
>    - Tupla-CR-vartija: todennettu tuotannossa (CR 7369 esti toisen käsittelyn ja meni Error-tilaan).
>    - Jonotilanne tänään: **0 kpl** tyypin 2 CR:ää Pending-tilassa, **0 kpl** Needs Review -tilassa. Tehtävä valmis.

> [!NOTE]
> **Tuoteomistajan päätökset 9.10.2026** (työohjeen avoimet kysymykset):
> - **H2b hylätty:** kopioitua luontipäivää ei tunnisteta käsittelijässä. Käsin syötettyyn päivään luotetaan.
> - H3: tyhjä nykyinen päättymispäivä sallii kirjoituksen.
> - H6: CR ylikirjoittaa myös käsin kirjatun tavan.
> - Toinen tyypin 2 CR samalle pyörälle: `decided_at` säilyy ensimmäisen CR:n arvona.
> - Status-sync 2.0 pitää myös Needs Review -tilaista tyypin 2 CR:ää keskenkauden lunastuksena. **Tämä on muutos status-sync-repoon** (`cr_2_10`-ehto: tila 6 mukaan), ja se lisätään T54:n jäännöksiin.
> - **Needs Review -jonon käsittelee tuoteomistaja itse.**

> [!NOTE]
> **9.10.2026:** Tuoteomistaja: **toteutetaan ennen 1.11.** Työohje: `docs/cr-scripts-h1-h6-tyoohje.md`. Lisäksi tuoteomistaja päättää, tunnistaako käsittelijä kopioidun (selvästi ennen `created`-päivää olevan) luontipäivän (P2-löydös).

> [!NOTE]
> **Tilanne 9.10.2026:** Repossa `netsuite-subscrption-cr-scripts` ei ole H1–H6-committeja 24.9. jälkeen.

> [!NOTE]
> **Tilanne 13.10.2026:** **Ei aloitettu.** cr-scripts-repon HEAD on yhä `6c388c2` (28.9.), joten työohjeen rivinumerot pätevät sellaisinaan.
> - Työohjeen kaikki avoimet kysymykset on päätetty (9.10.). Päätös 5 on toteutettu: status-sync 2.0:n `cr_2_10` laskee tilat 1, 2 ja 6
>   (`netsuite-bike-redemption-status-sync-rss2/gbb-redemption-sync-2/gbb_mr_redemption_sync2.js:385`, PR #5).
>   Työohjeen § 4 viittaa vanhaan haaraan `feat/status-sync-2`, mutta havainnot pätevät yhä.
> - *Ennakkomittaus NetSuitesta 13.10.:* Pending-tilaisia tyypin 2 CR:iä on 0. 1.9. jälkeen luoduista 362 Done-tilaisesta tyypin 2 CR:stä
>   **yhdeltäkään ei puutu virallista päättymispäivää tai luontipäivää** (H1 0, H2 0). Työohjeen historiallinen 521/2 495 ei siis kuvaa
>   nykyistä virtaa. H3:a ei voi mitata jälkikäteen, koska Done-käsittely on jo siirtänyt pyörän päättymispäivän. Toista mittaus 26.10.
>   ja käy erikseen läpi asiakaspalvelun käsin luomat keskenkauden CR:t (T10, 19 pyörää).
> - **Edellytys T8 ei täyty:** yhdenkään CSV:n 15 pyörän (`01-subsc-end-date-2026-10-09.csv`) `subsc_end_date`:a ei ole muutettu. Kaikki 15 ovat tilassa 2.
>   TASKS:n "16 pyörää" on virhe, sillä tiedostossa on 15 riviä. CSV on ajettava ennen 27.10. latausta.
> - **Suositus:** tee T11:n kirjasto-osuus (`gbb_lunastus_lib` 1.2.0, `KENTAT.PAATTYMISAJANKOHTA`) samassa cr-scripts-istunnossa ja lataa se samana päivänä.
>   H3 lukee `paattymisajankohta`:a, joten eri päivinä ladatut versiot antaisivat eri tuloksen (työohje § 8). Monthly-reportingin osuus T11:stä tehdään T28/T29:n kanssa.

> [!NOTE]
> **14.10.2026: toteutettu ja ladattu, tuotantoajo odottaa.** cr-scripts PR #10 (`cc88214`): uusi puhdas moduuli `cr_lunastus_plan.js`,
> `handler_lunastus.js` ja UE:n kommentit. Testit 93/93 ok.
> - *Koodista todettu:* kaikki tarkistukset ajetaan ennen ensimmäistä kirjoitusta.
>   - H1–H3 vievät tilaan Needs Review ja kirjoittavat lokikenttään rivit `NEEDS REVIEW Hx: …`.
>   - H5: `decided_at` kirjoitetaan samassa `submitFields`:ssä kuin tapa.
>   - H6: CR kirjoittaa aina, ja vanhat arvot menevät lokikenttään `OVERWRITTEN …`.
>   - Testiajon `execute()` tukee Needs Review'ta.
>   - Dispatcher (`cr_dispatcher.js:85-95`) asettaa tilan 6 kaikille handlereille.
> - **Uusi päätös 13.10. (tuoteomistaja), joka korvaa 9.10. päätöksen 4:** jos pyörällä on jo toinen Done-tilainen tyypin 2 CR, uusi CR menee
>   **Error**-tilaan eikä kirjoita mitään. Ensimmäisen CR:n muutokset on purettava käsin. Historiassa tällaisia pyöriä on 6.
> - *NetSuitesta todettu:* File Cabinetin tiedostot (14.10.) ovat tavuilleen samat kuin commitoitu versio: `handler_lunastus.js` 182583 29 392 B ja
>   `cr_lunastus_plan.js` 507687 7 655 B. UE:n koko on sama kuin repossa. Kirjasto on yhä 1.1.0 (21.9.), eli T11:tä ei ole tehty.
> - **H3 ja T11:** aktiivisella pyörällä ei ole poikkeuspäiväkenttiä. Kaikki 221 arvoa ovat OOMI-pyörillä, joiden tila on 2, 3 tai tyhjä.
>   T11:n latauspäivä ei siis muuta H3:n tulosta, ja T13:n ei tarvinnut odottaa T8:aa. ~~T8 on yhä T11:n edellytys.~~ (T8 peruttu 21.10.)
> - **Ei vielä ajettu tuotannossa:** viimeiset tyypin 2 CR:t (7205–7211) käsiteltiin 13.10. vanhalla koodilla.
>   Ensimmäisestä uudesta ajosta tarkistetaan:
>   - lokirivissä on `settled_at = decided_at = …`
>   - `decided_at` = `liab_settled_at` = CR:n luontipäivä
>   - työohjeen § 6 jälkitarkistukset palauttavat 0
>   - porttikvadrantin solu "2/3 + tuleva päättymispäivä" on 0
>   Needs Review -polku (tapaukset a–c) todentuu vain kylvetyllä testi-CR:llä (B017530). **Käyttäjä 14.10.: kylvettyä testiä ei tehdä,
>   vaan odotetaan luonnollista CR-virtaa.** Needs Review -polku todentuu siis vasta ensimmäisestä oikeasta puutteellisesta CR:stä.
> - Samassa yhteydessä yhdistettiin PR #11 (`cr_bike_register_apply`: tyypin 1 siirto kirjoittaa uuden sopimustunnuksen rekisteriin; CSV
>   `docs/…/2026-10-14-contract-external-id-fix.csv`). Se ei kuulu T13:een, eikä sitä ole tarkistettu täältä.

> [!NOTE]
> **21.10.2026: ensimmäinen tuotantoajo todennettu (SuiteQL + `scriptnote` 1199).** 20.10. käsiteltiin 36 tyypin 2 CR:ää (7218–7290):
> 24 × 2C → tapa 1 / status 2, 6 × 2D → tapa 5 / status 3, 6 × vakuutus → tapa 7 / status 2. Kaikki päättyvät 31.10.2026.
> - Kaikilla 36:lla `decided_at` = `liab_settled_at` = CR:n luontipäivä 20.10.
> - Työohjeen § 6 jälkitarkistukset 1 ja 2 palauttavat **0**. Needs Review- ja Error-tilaisia tyypin 2 CR:iä 14.10. jälkeen on **0**.
> - Kaikki 36 `handler_lunastus`-AUDIT-riviä sisältävät `decided_at`:in. `has no custrecord_cr_created_date` -rivejä on 0, ja ERROR-rivejä 0.
> - Porttikvadrantti: kaikki 36 ovat solussa "päättymiskuu nyt". Solu "2/3 + tuleva" on 0.
> - Needs Review -polku on yhä todentamatta, koska yksikään CR ei ollut puutteellinen.
> - **Seuraa:** CR 7292 (B036379, T10, 2C, Pending, luotu 21.10.). Virallinen päättymispäivä 30.09.2026 on menneisyydessä,
>   mutta pyörän `subsc_end_date` on 30.09.2027. Tarkista seuraavan ajon jälkeen tila, päivät ja hyvitys-CR 7293.

> [!NOTE]
> **23.10.2026:** tupla-CR-sääntö todennettu tuotannossa. CR 7369 (Notion-1638) meni Error-tilaan: `bike 14717 has already been processed by Type 2 CR 7366 (Done)`, eikä kirjoituksia tehty.
> 22.10. erän 57 CR:ää läpäisivät § 6:n päivätarkistukset (ks. T11). Needs Review -polku on yhä todentamatta.

[Vaatimuslista](docs/keskenkauden-lunastus-vaatimukset.md). Toteutetaan `netsuite-subscrption-cr-scripts`:ssä.

---

## Lokakuu 2026 — status-sync 2.0:n rakennus ([ADR 0015](docs/adr/0015-status-sync-2-tarkennukset.md))

### [x] T54 — Rakenna ja ota käyttöön status-sync 2.0 (`netsuite-bike-redemption-status-sync`), **viimeistään 28.10.** — **tehty 12.10.2026**

> [!NOTE]
> **Valmis 12.10.2026.** Tarkistettu paikallisesti ja NetSuitesta:
> - **Koodi:** PR #4 (`ba1d5bc`) ja PR #5 (`58a1bdd`, K2-rajaus ja CR-tila 6) on yhdistetty `master`iin. `master`issa 61/61
>   testiä läpi, ja `node --check` MR-tiedostolle on OK.
> - **File Cabinet** (kansio 44267): `gbb_mr_redemption_sync2.js` 30 364 tavua (ladattu 12.10.) = `master` 29 769 tavua
>   + 595 CRLF-merkkiä. `gbb_rss2_paatos.js` 24 828 tavua = 24 338 + 490.
> - **Deploymentit:** `customdeploy_gbb_mr_redemption_sync2` on `SCHEDULED` (Audit). Vanha
>   `customdeploy_gbb_redemption_sync` (1440) ja extension `customdeploy_gbb_sub_extension` ovat `NOTSCHEDULED`.
> - **Ajot:** ei yhtään `ERROR`-riviä 1480:llä live-käyttöönoton (10.10.) jälkeen, ja T55 on hyväksytty.
> - **Dokumentit:** `CLAUDE.md`, muisti, `schemas/script-inventory.md` ja `docs/lunastus-tilanne.md` kertovat id:n 1480.
>
> **Jälkiseuranta:** PR #5:n koodi ajaa ensimmäisen kerran yöllä 12.→13.10. Odotus: sama tulos kuin ilman muutosta
> (joukko J 41), ja `run complete` 0 virhettä. Tarkista ti 13.10. aamulla.

> [!NOTE]
> **Tilanne 9.10.2026:** **Ei valmis.** Kaikki koko kannan ajot ovat olleet `tila=dry_run`, myös ajastettu ajo 9.10. klo 00:31 Helsingin aikaa (valittu 3 763, kirjoitettu 1 921 *suunniteltuina*). Ainoat live-ajot olivat 8.10. testipyörillä. Export 9.10.: `customdeploy_gbb_mr_redemption_sync2` on `SCHEDULED` ja deployed. Parametrit eivät näy exportissa. **Toimenpide (käyttäjä): kytke deploymentin dry_run-parametri pois ennen yön ajoa.** Siihen asti mikään skripti ei kirjoita maksuja, statuksia eikä IC-päiviä (1440 pois 6.10.).
> **Käyttäjä 9.10.:** dry run on kytketty pois päältä. Ensimmäinen live-ajo on yöllä 9.→10.10. klo 00:30 (T55).
> **Lisävaatimus 9.10. (T34, K2-rajaus):** tavan 2 kattavuuteen lasketaan vain pidennys-CR:t, joiden jakso alkaa `subsc_org_end_date`:n jälkeen. *Jälkiveloitus - Poikkeus* -CR:t eivät kuulu kattavuuteen. Tarkista, toteuttaako 2.0 tämän. Jos ei, tee korjaus omistavassa repossa ennen 28.10.
> **Lisävaatimus 9.10. (T13):** `cr_2_10`-ehdon on otettava mukaan myös tila 6 (Needs Review). Tällainen keskenkauden lunastus-CR ei saa näyttää 2.0:lle kauden lopun pyörältä.

Rakennusohje: [`docs/status-sync-2-tasmaytysajo.md`](docs/status-sync-2-tasmaytysajo.md). Määritelty grilling-istunnossa
6.–7.10. Toteutetaan omistavassa repossa erillisessä istunnossa. Sisältää T40:n, T41:n ja T44:n.

> [!NOTE]
> **7.10.: koodi valmis, [PR #4](https://github.com/GobybikeFinland/netsuite-bike-redemption-status-sync/pull/4)**
> (haara `feat/status-sync-2`, kansio `gbb-redemption-sync-2/`, 61 Node-testiä läpi). Kaksi riippumatonta tarkistusta:
> APPROVE. Ehdotetut id:t `customscript_gbb_mr_redemption_sync2` / `customdeploy_gbb_mr_redemption_sync2`. Joukot 7.10.:
> M 452, V 94, O 168, J 72, S 94, I 3 150. Ensimmäinen live-ajo kirjoittaa arviolta noin 1 266 IC-päivää.
> **Jäljellä (käyttäjä):** PR:n yhdistäminen, lataus File Cabinetiin, script- ja deployment-tietueet, ohjeen § Käyttöönotto
> askeleet 3–7. Dry runissa tarkistetaan `hintakirjasto=ok` (polku, jossa on välilyöntejä ja hakasulkeita),
> `istunnon_aikavyohyke` ja yhden iltamaksun `paid_at` UI:ta vasten.

Takarajat (1440 on pois päältä 6.10. alkaen):
- **to 29.10.**: taloustiimin IC-lunastus. Lokakuussa hoidettujen IC-päivien ja hintojen on oltava valmiina.
- **1.11. klo 03:00**: extension. Ajoissa maksaneilla on oltava tapa 1. Siirrä extensionin ajastus 01:00 → 03:00
  samana päivänä, kun 2.0 ajastetaan klo 00:30.
- Jos 2.0 ei ole tuotannossa 28.10., aja varasuunnitelma T26.

**Valmis kun** ohjeen § *Todennus* -kyselyt palauttavat ensimmäisen live-ajon jälkeen 0, `scriptnote` ei näytä
`ERROR`-rivejä, IC-laskuri on ajanut, ja `CLAUDE.md`, muisti ja `schemas/script-inventory.md` kertovat uuden script-id:n.

Raportointi: status-sync 2.0:n jättämät ryhmät on lisätty T51:een (raportointiskriptin määrittely).

> [!NOTE]
> **8.10.: käytössä.** Script `customscript_gbb_mr_redemption_sync2` = **1480** (`scriptnote.scripttype`).
> Testit 8.10.: dry run 6 testipyörälle; koko kannan dry run 1 908 kirjoitusta, 0 virhettä, noin 4 min.
> Live-testit B018463 ja B037914: oikein, IC-laskuri käynnistyi, idempotenssi ok.
> Päätökset ennen ajastusta:
> - Taloustiimi hyväksyi elokuun erän 85 IC-korjausta (done = F).
> - B023943:n lunastus peruttiin (varastettu pyörä löytyi). IC-tyhjennys hyväksytty, FAM säilyttää tiedot.
> - Työnantajan maksama item 46 -käsilasku on maksutodiste (B000022, B001927; 332 pyörää).
>
> **Ajastettu 8.10., ajo joka yö klo 00:30.** Täyttä live-ajoa ei ajettu käsin, joten **yön 8.→9.10. ensimmäinen ajastettu ajo on
> täysi ajo** (noin 1 906 kirjoitusta). Tarkistus T55.

### [x] T55 — Status-sync 2.0:n ensimmäisen ajastetun ajon tarkistus (pe 9.10.) — **tehty 12.10.2026**

> [!NOTE]
> **Tulos 12.10.: hyväksytty.** Ensimmäinen live-ajo oli 10.10. klo 00:31–00:46 Helsingin aikaa (`tila=live`,
> `tanaan=2026-10-10`, aikavyöhyke Helsinki, `hintakirjasto=ok`, **0 virhettä**).
> - **10.10.:** kirjoitettu 1 944: `paid_at` 542, tapa 1 78, tapa 2 28, OOMI 167, `liab_settled_at` 273,
>   status 2 275, IC asetettu 1 453 / korjattu 86 / tyhjennetty 2.
> - **Idempotenssi:** 11.10. 18 kirjoitusta ja 12.10. 8 kirjoitusta, molemmat 0 virhettä. 5 pyörää kirjoitettiin kahtena yönä,
>   ja syy oli aina uusi tieto (myöhemmin näkynyt maksu), ei uudelleenkirjoitus.
> - **IC-laskuri:** käynnistyi joka yö. 10.10.: `Success: 1369 | Errors: 170`. Virheistä 169 johtuu siitä, että
>   kustannuslähde puuttuu (FAM ja `ic_sale_price` tyhjiä → hinta −1, ADR 0011 k. 3), ja 1 tyhjästä `rent_months`-kentästä
>   (B036864). Avoimia −1-hintoja on 171.
> - **Todennuskyselyt 12.10.:** kaikki 0 seuraavin poikkeuksin. IC-ero 2 = B015557 (CR-käsittelijä käänsi sen tänään
>   klo 10:01, 2.0 hoitaa ensi yönä) ja testipyörä B017530 (rajattu pois). Kvadrantti *2/3 + tuleva* = 0.
> - **Pistokokeet:** B001876 tapa 2 / `liab_settled_at` 16.9. ✓, B037453 OOMI IC 30.9. ✓, B023943 IC tyhjä ✓,
>   B024587 IC tyhjä ✓.
> - **Kohta 7:** `date_to_non_active` täyttyi 10.10. käännetyille (275). Tyhjänä on 8, jotka käännettiin 12.10. yöllä tai
>   aamulla (1458:n viive).
> - **Kohta 6** raukesi (extension T61).
>
> Löydökset, jotka vaativat ihmistä (raportointiryhmä LU3/LU4):
> - **B020053:** status 2, mutta tapa 5 (palautus, kohdestatus 3). Tapa ja `liab_settled_at` asetettiin 9.10.
> - **B024587:** status 3 ilman tapaa.
> - **B036864:** status tyhjä, tapa 1, päättyi 31.10.2025. IC-hinta −1, koska `rent_months` puuttuu.
>
> **T54 ei ole vielä valmis.** PR #4 yhdistettiin 12.10. (`ba1d5bc`). File Cabinetin tiedostot (8.10.) vastaavat
> `master`ia: koko eroaa täsmälleen rivimäärän verran (CRLF). **12.10.: molemmat lisävaatimukset on toteutettu
> [PR #5](https://github.com/GobybikeFinland/netsuite-bike-redemption-status-sync/pull/5):ssä, ja tarkistus antoi APPROVE.
> Jäljellä: yhdistäminen ja `gbb_mr_redemption_sync2.js`:n lataus File Cabinetiin.** Alkuperäinen puute oli tämä: K2-rajaus (vain `subsc_org_end_date`:n jälkeen alkavat pidennys-CR:t, `gbb_mr_redemption_sync2.js:139-141`) ja
> CR-tila 6 `cr_2_10`-ehtoon (`:380`, nyt vain 1 ja 2).
>
> *Aiempi tilanne:*
> **Tilanne 9.10.2026:** **Hylätty, uusinta la 10.10.** Kohta 1 ei täyty: `tila=dry_run` (muuten `tanaan=2026-10-09`, `hintakirjasto=ok`, `virheet=0`, valittu M505 V94 O167 J72 S94 I3148). Kohtia 2–5 ei voi mitata ilman live-ajoa. Kohta 6: extension `customdeploy_gbb_sub_extension` on `NOTSCHEDULED`, ja sen viimeinen loki on 1.10. 01:02 Helsingin aikaa (ks. T61).
> **Käyttäjä 9.10.:** dry run on kytketty pois päältä. Ensimmäinen live-ajo on yöllä 9.→10.10. klo 00:30. Tarkista kohdat 1–5 la 10.10. Kohta 6 (extension 03:00) raukeaa, koska extension on pois ajastuksesta tarkoituksella (T61).

Lue `scriptnote` (`scripttype = 1480`, lokipäivä 8.10. noin klo 14:30 eli Helsingissä 9.10. klo 00:30).
**Huom.** MCP:n tuloksesta puuttuu viimeinen rivi, kun `totalResults` > `resultCount`. Hae `run complete` -rivi erikseen.

1. `selection` ja `run complete`: `tila=live`, `tanaan=2026-10-09`, `istunnon_aikavyohyke=UTC+3 (Europe/Helsinki)`,
   `hintakirjasto=ok`, `virheet=0`. Kirjoituksia noin 1 906 (8.10. dry run: `paid_at` 488, tapa 1 45, tapa 2 28,
   OOMI 167, status 2 242, IC asetettu 1 420, korjattu 85, tyhjennetty 2), lisäksi 8.10. tulleet maksut.
2. Kesto `selection` → `run complete` ≪ 2,5 h, eli valmis ennen extensionia (03:00).
3. IC-laskuri (`customscript_gbb_ic_redemption_pr`): ajo käynnistyi, `Run Complete` ja `Errors: 0`. Hinnoiteltavia noin 1 500.
4. Todennuskyselyt ([ohje § Todennus](docs/status-sync-2-tasmaytysajo.md#todennus)) palauttavat 0. Poikkeus: kvadrantti *2/3 + tuleva* voi olla 0.
5. Pistokokeet: B036864 (status tyhjä, IC 31.10.2025), B020053 ja B023943 (IC tyhjä), yksi tapa 2 (B001876,
   `liab_settled_at` 16.9.) ja yksi syyskuun OOMI (B037453, IC 30.9.).
6. Extensionin ajastus on siirretty 03:00:aan (`scriptnote` lokiaika noin 17:00 ja myöhemmin).
7. La 10.10.: 1458 on täyttänyt `date_to_non_active`:n 9.10. käännetyille.

**Valmis kun** kohdat 1–6 ovat kunnossa. Merkitse sitten T54 tehdyksi ja päivitä `CLAUDE.md` (open item 3, script-id), `schemas/script-inventory.md`
ja `docs/lunastus-tilanne.md`. Seuraavien öiden ajojen pitää olla pieniä (idempotenssi).

---

## Lokakuu 2026 — IC-lunastuksen tavoitetila ([ADR 0011](docs/adr/0011-ic-paiva-velvoitteista.md))

Määritelty 6.10.2026. Sanasto on `CONTEXT.md` § *IC-käsitteet*. Korjaukset tehdään omistavissa repoissa erillisessä istunnossa.

### [x] T39 — Haun 797 ehdot (taloustiimi tai NetSuite-ylläpito) — **luettu 22.10.2026**

> [!NOTE]
> **Ehdot käyttöliittymästä 22.10.2026 (käyttäjä):** `IC REDEMPTION PROCESSED` is false · `CONTRACT FINANCIER` is any of none, GoByBike Finance Oy ·
> `ASSET ID : Asset Status` is not Disposed · `IC REDEMPTION DATE` is on or before **30.09.2026**.
>
> **Vertailu ADR 0011 k4:ään (SuiteQL 22.10.):** IC-päivä asetettu ja done ≠ T = **3 597** pyörää. Kaikilla on tapa ja hinta, joten ADR:n joukko on sama 3 597.
> Haku 797 näyttää näistä vain osan:
> - **Päivä on kovakoodattu 30.09.2026.** Sillä haku antaa **572** riviä. Lokakuun IC-ajoa (29.10.) varten päivä on vaihdettava 31.10.2026:ksi, jolloin rivejä on **1 542**.
>   ADR:n mukaan tuleva päivä ei estä listalle nousua, ja taloustiimi rajaa kuukauden itse. Kovakoodattu päivä on taloustiimin tapa rajata, mutta se on päivitettävä joka kuukausi.
> - **1 953 pyörää rajautuu pois `Disposed`-ehdolla:** FAM-omaisuus on luovutettu, mutta `ic_redemption_done` on yhä F. Ne eivät näy listalla, ja ADR 0011 k6:n mukaan
>   2.0 voi yhä muuttaa niiden IC-päivää ja hintaa, koska done ei ole T. Taloustiimin päätettäväksi: merkitäänkö ne done = T?
> - **10 pyörää** rajautuu pois rahoittajaehdolla (GoByBike Finland Oy tai Siemens Financial Services). Tämä on tarkoituksellinen liiketoimintarajaus.
> - Tapa- ja hintaehtoja ei ole haussa, mutta niitä ei tarvita, koska 2.0 ja IC-laskuri pitävät ne täytettyinä (0 puuttuu).
> **Valmis-ehto:** haun rivimäärän käyttöliittymässä pitäisi nyt olla 572. Jos luku on eri, ero johtuu FAM-liitoksesta (pyörä ilman omaisuutta).

> [!NOTE]
> **27.10.2026 (käyttäjä): haun 797 päivä on vaihdettu 31.10.2026:ksi** ennen 29.10. IC-ajoa. Muut ehdot ovat ennallaan (`IC REDEMPTION PROCESSED` is false ·
> `CONTRACT FINANCIER` is any of none, GoByBike Finance Oy · `Asset Status` is not Disposed). Odotettu rivimäärä käyttöliittymässä on noin **1 542** (SuiteQL 22.10.;
> luku on voinut kasvaa, jos 2.0 on asettanut uusia päiviä). Tallennettua hakua ei voi lukea SuiteQL:llä, joten muutos on käyttäjän ilmoitus eikä todennettu.
> Seuraavassa kuussa päivä vaihdetaan 30.11.2026:ksi.

> [!NOTE]
> **9.10.2026:** Siirretty T64:ään: tallennettu haku näkyy vain käyttöliittymässä (käyttäjä tai taloustiimi).

Listalle tulevat täsmälleen IC-lunastettavissa olevat pyörät: velvoitteet hoidettu (selvitystapa asetettu), `ic_redemption_dt`
asetettu, `ic_redemption_pr` asetettu (myös `-1`) ja `ic_redemption_done` ≠ T. Näkyviin hinta, IC-päivä ja done. IC-myynti,
status ja IC-päivän kuukausi eivät rajaa. **Valmis kun** haun rivimäärä = vastaava SuiteQL-määrä.

### [x] T40 — Status-sync 2.0: IC-vaihe ADR 0011:n mukaan — **yhdistetty T54:ään 7.10., suljettu 21.10.2026 (T54 valmis 12.10., T41 = 0)**

[Suunnitelman vaihe 3](docs/status-sync-2-tasmaytysajo.md#vaihe-3--ic-lista): kirjoitus, kun velvoitteet on hoidettu (myös status 1),
korjaus poikkeavaan päivään + hinnan tyhjennys, tyhjennys kun velvoitteet eivät enää ole hoidettu, `done` = T jäädyttää.
`summarize` käynnistää IC-laskurin (D4). Laskuriin ei tarvita muutosta (`-1` puuttuvalle kustannuslähteelle on jo koodissa).

### [x] T41 — Käyttöönoton esiajo ja ensimmäinen ajo — **tehty 21.10.2026**

> [!NOTE]
> **Tulos 21.10.2026 (SuiteQL):** valmis-ehdon kysely palauttaa **0**: aktiivinen tietue, tapa asetettu, `ic_redemption_done` ≠ T ja IC-päivä tyhjä tai ≠ `LAST_DAY(subsc_end_date)`.
> Positiivinen kontrolli: joukossa on 3 592 pyörää, ja 3 591:llä IC-päivä on oikein. Ainoa poikkeava on testipyörä B017530.

> [!NOTE]
> **Tilanne 9.10.2026:** Live-ajoa ei ole vielä tullut (ks. T54).

Ensimmäinen ajo käsittelee kaikki kerralla (ADR 0011 kohta 8). **Päätetty 7.10. (ADR 0015 k. 10):** esiajon CSV:tä ei
tehdä. Dry run lokittaa suunnitellut kirjoitukset, eikä se tuota tiedostoja. Osa T54:ää.
**Valmis kun** kysely *velvoitteet hoidettu, ei done, IC-päivä ≠ `LAST_DAY(päättymisajankohta)` tai tyhjä* palauttaa 0.

### [x] T42 — Päätettävä: laskurin varmistusajastus — **päätetty 7.10.2026: ei ajastusta**

ADR 0015 k. 7: 2.0:n `summarize` käynnistää laskurin. Jos käynnistys epäonnistuu, taloustiimi ajaa laskurin käsin.
Raportointiskripti nostaa esiin pyörät, joilla on IC-päivä ilman hintaa (vaatimus R12).

`customdeploy_gbb_ic_redemption_pr` on Not Scheduled. Jos status-sync 2.0:n `N/task`-käynnistys epäonnistuu, hinta jää
laskematta eikä pyörä näy listalla (T39:n ehto). Ehdotus: päivittäinen ajo status-syncin jälkeen. Ei päätetty 6.10.

---

## Lokakuu 2026 — loppulunastushinta ja kattavuus ([ADR 0012](docs/adr/0012-loppulunastushinta-ja-kattavuus.md))

Määritelty 6.10.2026. Säännöt: [kenttäsäännöt § 11](docs/lunastuksen-kenttasaannot.md#11-loppulunastushinnan-määräytyminen-ja-kattavuus).
Korjaukset tehdään omistavissa repoissa erillisessä istunnossa.

### [x] T43 — 1479: ADR 0012:n lisäykset T37:ään (ennen 31.10.) — **valmis 13.10.2026**

> [!NOTE]
> **Valmis 13.10.2026 (tuotantoajo luettu NetSuitesta).** K2-rajaus on tuotannossa (maksulinkkirepo `9d85964`, pushattu;
> todennus `DEPLOYMENT.md`:ssä `ae738e2`). Ajo 13.10. 08:01 Helsinki: `rajattu tilaus=0 jalkiveloitus=1 cr_2_10=0 | selected=2`,
> `SENT=1 SKIP_LINKED_SO=1 unhandledMapErrors=0`. Erot odotukseen johtuvat käyttäjän käsimuutoksista 12.10., eivät koodista:
> - **B010533** (S5-pyörä, CR:t alkavat 1.9. > `org_end` 30.6.): `subsc_end_date` 31.10. → 30.11. klo 16:21, joten pyörä poistui
>   kyselyikkunasta (13.10.–16.11.). Siksi `jalkiveloitus=1` eikä 2. Rajaus koskee sitä yhä, kun marraskuun kohortti tulee ikkunaan.
> - **B011223 ja B031422:** `end_red_so_created` T → F tarkoituksella (käyttäjä: B011223:n tyypin 3 SO SOGBB0002659, 1 040 €,
>   tila B, on todennäköisesti aiheeton). B011223 sai maksulinkin (Paylink 355331/6684, 161,00 €, eräpäivä 31.10.). B031422 pysähtyi
>   tarkistukseen 4: tyypin 4 SO SOGBB0000529 (`SKIP_LINKED_SO`).
> - **Avoin löydös, ei T43:n osa:** B011223:lle luotiin 13.10. 08:56 käsin myös lasku **INVGBB1015522, 161,00 €, Kattava Oy**
>   (*Lunastus - Bike redemption*, Open). Sama lunastus on pyydetty sekä loppukäyttäjältä että yritykseltä. **Päätös 13.10.
>   (tuoteomistaja): molemmat jäävät voimaan**; jos molemmat maksetaan, ylimaksu palautetaan tapauskohtaisesti (vrt. T45).
>   Myös SOGBB0002659 on yhä auki.

> [!NOTE]
> **Tarkistus 12.10.2026 (NetSuite + maksulinkkirepon `master` c973391):**
> - **Ohitus 4 pitää — valmiusehto täyttyy.** Jokaisen ajon 9.–11.10. `selection`-rivillä on `cr_2_10=0`. 7.10. dry run
>   (813 DRY_RUN) ei valinnut kumpaakaan Active-pyörää, joka päättyy 10–11/2026 ja jolla on tyypin 2/10 CR (B011627
>   CR 6610 ja B030672 CR 6617, molemmat Done). Live-ajojen ainoat valinnat B011223 ja B031422 (`SKIP_IN_PROGRESS`)
>   ovat ilman 2/10 CR:ää.
> - **K2-rajausta ei ole vielä koodissa:** `src/gbb_mr_send_end_redemption_paylink.js:153-156` `EXCLUSIONS.jalkiveloitus`.
>   Sama vakio palvelee valintaa (`:380`), laskuria (`:389`) ja vartijaa (`:619`), joten yksi lisärivi riittää:
>   `AND cr.custrecord_cr_start_date > br.custrecord_sta_subsc_org_end_date` (sama kuin 1480:n `PIDENNYS_CR`,
>   `gbb_mr_redemption_sync2.js:142-146`). *(Toteutettu 12.10. vaihtoehtona B, ks. alla.)*
> - **Muutos ei muuta tänään yhtään valintaa.** Kaikki 614 Pending/Done-pidennys-CR:ää (383 pyörää) alkavat
>   alkuperäisen päättymispäivän jälkeen, eikä yhdeltäkään niiden pyörältä puutu `subsc_org_end_date`. Active-pyöriä, joiden
>   kaikki pidennys-CR:t osuvat alkuperäiseen kauteen, on 0. Esimerkkipyörät eivät myöskään osu nimiehtoon: B046667:n CR-5094
>   on *B046667 - Jälkiveloitus* ja B016555:n CR-6107 *Jälkiveloitus - Poikkeus*, joten kumpikaan nimi ei sisällä sanaa
>   `pidennys`. B046667 on jälkiveloituspyörä CR 6973:n (alkaa 1.10. > 30.9.) takia, joten rajaus ei muuta sitä.
>   Rajaus on suoja tulevia virhe-CR:iä vastaan. Huomio: tyhjä `subsc_org_end_date` saisi CR:n jäämään laskematta, jolloin pyörä
>   pääsisi linkkiin. Tänään sellaisia pyöriä on 0.
> - **K2 tehty 12.10.2026** (maksulinkkirepo `9d85964` + docs `12532cb`, pushattu 12.10.).
>   Toteutus poikkeaa 1480:stä tarkoituksella: tyhjä `cr_start_date` tai `subsc_org_end_date` **laskee yhä** jälkiveloitukseksi,
>   joten puuttuva päivä estää linkin eikä lähetä sitä (käyttäjän päätös 12.10.). Yllä mainittu sivuvaikutus poistui.
>   File Cabinetissa tiedosto 483438, 39 448 tavua, muokattu 12.10.
> - **Dry run todennettu NetSuitesta:** testideployment 2191, `testBikeId=46667`: `selection (DRY RUN)` `rajattu jalkiveloitus=1
>   cr_2_10=0 | selected=0`, `run complete (DRY RUN)` `unhandledMapErrors=0`. B046667 ennallaan (`link_sent` F, ei tapaa,
>   `lastmodified` 5.10., 0 Paylink-pyyntöä). Huomio: pyörä rajautui jo valinnassa, joten pyöräkohtainen vartija (`:619`) ei
>   ajanut. Se käyttää samaa vakiota, joten ehto on sama.
> - **Tuotantoajon tarkistus 13.10.: tehty, ks. ylin huomio.** (loki ~22:01 12.10. tilin aikaa = 08:01 Helsinki). Odotus `selection`-rivillä
>   `rajattu tilaus=0 jalkiveloitus=2 cr_2_10=0 | selected=2` (B011223 ja B031422 `SKIP_IN_PROGRESS`), `unhandledMapErrors=0`,
>   ei `SENT`-rivejä jälkiveloituspyörille. Kun tämä täsmää, T43 on valmis.

> [!NOTE]
> **9.10.2026:** **Ohitus 4 on jo tuotannossa** (julkaisu B 7.10., `gbb_mr_send_end_redemption_paylink.js:158-160` ja `:381`, loki `cr_2_10=`). Tarkistusagentin väite "ei näy committeissa" oli väärä.
> **Tuoteomistaja päätti: K2-rajaus tehdään ennen 31.10.** Jälkiveloitusohitukseen (`:153-156`) lisätään `AND cr.custrecord_cr_start_date > br.custrecord_sta_subsc_org_end_date`, jolloin vain alkuperäisen päättymispäivän jälkeen alkavat pidennys-CR:t tekevät pyörästä jälkiveloituspyörän (esim. B046667:n CR-5094). Toteutus maksulinkkirepon istunnossa: dry run `test_bike_id`:llä ennen latausta.
> Jäljelle jäävät: K-h-digesti → raportointinäkymään (T51), S9/S10 eheyslista → T51, `days_before` 30 → 60 myöhemmin.

> [!NOTE]
> **Tilanne 9.10.2026:** Ohitus 4 (CR 2/10) ei näy committeissa. 7.10. dry runissa `cr_2_10=0`. Takaraja 31.10.

T37:n K-a, K-b ja K-c pysyvät ennallaan. Lisäksi:
- ohitus 4: tyypin 2 tai 10 CR tilassa Pending tai Done. Nykyinen `getInputData` ei katso CR:iä lainkaan.
- K-h ratkaistu: negatiivinen summa hyvitetään kokonaan, ja hyvitys > 1 porras nostetaan digestiin tiedoksi.
- S9/S10 eivät estä linkkiä, ja ne raportoidaan eheyslistalla.
- `days_before` 30 → 60 (tavoite). Ei ennen kuin L1–L3 ovat tuotannossa.

**7.10.: [ADR 0014](docs/adr/0014-maksulinkin-korjaus-ja-yksinkertaistus.md) tarkentaa.** Ohitus 4 koskee kaikkia tiloja paitsi Cancelled, ja se tehdään valinnassa.
60 päivän ikkunan tilalle tulee julkaisussa B parametri `months_before` (1 tai 2), ja eräpäivä = `subsc_end_date`.

**Valmis kun** dry run ei valitse yhtään pyörää, jolla on tyypin 2 tai 10 CR (Pending/Done).

### [x] T44 — Status-sync 2.0: tavan 2 kattavuus ADR 0012:n mukaan (K2) — **yhdistetty T54:ään 7.10., suljettu 21.10.2026 (PR #5 tuotannossa, T53 12/13)**

> 7.10.: ADR 0015 k. 5 muuttaa laskennan muutospyyntötasolle (Done-tilaiset pidennys-CR:t, CR:n sulkemispäivä). Alla
> alkuperäinen muotoilu.

Laskutetut, hyvittämättömät *pidennys*-CR-laskut × 63,75 € ≥ hinta − huoltohyvitys (kaava, sama kirjasto kuin 1479).
`liab_settled_at` = rajan ylittävän laskun luontipäivä. Korvaa ADR 0009 k. 5:n ja K2-ehdotuksen 29.09.
**Valmis kun** testijoukossa jokainen tapa 2 -pyörä täyttää ehdon ja yksikään täyttävä ei jää ilman tapaa.

### [x] T45 — Avoimet loppulunastustilaukset tavoilla 2–4 perutaan — **päätetty 9.10.2026**

> [!NOTE]
> **9.10.2026:** Tuoteomistaja: **ei perumista.** Avoimia loppulunastustilauksia ei peruta, vaikka velvoite olisi hoidettu tavalla 2–4. Jos asiakas maksaa, ylimääräinen maksu palautetaan tapauskohtaisesti. **Tämä muuttaa ADR 0012:n peruutussääntöä**, joten ADR päivitetään.

Tunnetut: B002668 (330899), B003264 (330894) ja B006941 (331083), tapa 3 ja avoin käsin tehty tilaus (5.10.). Peruminen tehdään käsin,
kunnes se automatisoidaan. Kysely: tapa 2, 3 tai 4 ja `customrecord_payment_requests` loppulunastustuote, `ns_status` ≠ 3 ja ei peruttu.

### [x] T46 — Tuleva: asiakaspalvelun raporttiskripti jälkiveloituspyörien avoimista tilauksista — **yhdistetty 9.10.2026**

> [!NOTE]
> **9.10.2026:** Yhdistetty T51:een (sama raportointinäkymä).

Ei määritelty. Erillinen skripti, joka käyttää samaa hintakirjastoa kuin 1479. Näyttää jokaiselle pyörälle maksettavan netto, laskutetut
*pidennys*-kuukaudet, jäljellä olevan netto ja avoimen tilauksen nykyisen netto.

---

## Lokakuu 2026 — kauppakirjan lähetys ([ADR 0013](docs/adr/0013-kauppakirjan-lahetys.md))

Määritelty 6.10.2026 tavoitetilana. Nykytila ja poikkeamat N1–N8: [löydös](findings/2026-10-06-kauppakirja-nykytila.md).
Skriptimuutoksista päätetään erikseen.

### [x] T47 — Virheellisesti lähetetyt asiakaspalvelulle — **tehty 22.10.2026**

> [!NOTE]
> **22.10.2026 (käyttäjä): lähetykset hyväksytään.** B045683 (status 3), B004255 (kieltolippu T) ja B002716 (tapa 7) saivat kauppakirjan. Ei jatkotoimia.

B045683 (status 3) ja B004255 (kieltolippu T), sekä tapa 7 -pyörä (N3). Lähetettyä ei voi perua, vaan asiakaspalvelu päättää jatkosta.
**Valmis kun** asiakaspalvelu on kuitannut kaikki kolme.

### [x] T48 — Haun 793 ehdot käyttöliittymästä — **luettu 22.10.2026**

> [!NOTE]
> **Ehdot käyttöliittymästä 22.10.2026 (käyttäjä):** `BIKE STATUS` is Redeemed · *Kauppakirja lähetetty käyttäjälle* is false · *Ei saa lähettää kauppakirjaa käyttäjälle* is false ·
> *Kaikki vuokrat maksettu* is true · `SUBSCRIPTION END DATE` is before 1 days ago · liitos *Transaction (Bike id)*: Main Line is true, Status is **Invoice:Paid In Full**,
> *[STA] Sales Order Type* is any of **Mid-contract redemption, End redemption**.
>
> **Päätelty ketju (löydös 6.10.) kumoutuu osittain:** ehto ei ole pelkkä status 2 + kielto F + lippu T. Lisäksi vaaditaan **maksettu lunastuslasku** (SO-tyyppi 3 tai 4, Paid In Full).
> - **Seuraus:** pyörä, jolla ei ole omaa lunastuslaskua, ei saa kauppakirjaa koskaan. Tällaisia ovat tapa 2 (jälkiveloitus kattaa), tapa 3/4 (huoltobudjetti tai hinta 0),
>   OOMI ilman työntekijän maksua ja työnantajan laskulla maksetut, jos laskulla ei ole SO-tyyppiä. Tämä selittää T49:n sokean pisteen.
> - **Hinta PDF:ssä:** liitoksessa on main line- ja SO-tyyppiehto, joten *Transaction (Bike ID) : Amount* on lunastuslaskun summa, eikä se osu ostolaskuun (löydöksen avoin kohta suljettu).
>   Jos pyörällä on kaksi tällaista maksettua laskua (keskenkauden ja loppulunastus), haku palauttaa kaksi riviä (päätelty, ei todennettu).
> - Päättymisportti on kaksinkertainen: lease fees check asettaa lipun vasta päättymisen jälkeen (ADR 0018 k2), ja haku vaatii lisäksi päättymispäivän ennen eilistä.

> [!NOTE]
> **9.10.2026:** Siirretty T64:ään: tallennettu haku näkyy vain käyttöliittymässä (käyttäjä).

SuiteQL ei näe tallennettuja hakuja. Kirjaa ehdot ja hintasarakkeen liitos löydökseen ja vahvista tai kumoa päätelty ketju.

### [x] T49 — Sokea piste: 176 ei-OOMI- ja 120 OOMI-pyörää ilman kauppakirjaa (N1, N5) — **korjattu ja modernisoitu 5.11.2026**

> [!NOTE]
> **Selvitys, toteutus ja hyväksyntä 5.11.2026:**
> 1. **Mittaukset NetSuitesta:** Haun 793 kovan SO-liitoksen vuoksi 215 ei-OOMI -pyörää (joilla vuokralippu on T) oli sokeassa
>    pisteessä: 109 pyörää tavoilla 2–4 (ei omaa SO:ta) ja 106 pyörää suoralla laskulla ilman SO-tyyppiä. OOMI-pyöristä 1 000 saanut
>    kauppakirjan (913 työntekijän maksulla ja 87 historiallisella tavalla 8, kuitattu T50:ssä).
> 2. **Kooditoteutus (`netsuite-send-bill-of-sale-pdf`, commit `89e781b` `master`):**
>    - Saved Search 793 korvattu koodiin määritellyllä `search.create`-haulla [ADR 0013](docs/adr/0013-kauppakirjan-lahetys.md):n mukaisesti.
>    - Kriteerit ankkuroitu rekisteriin: `status = 2`, `all_lease_fees_paid = T`, `bill_of_sale_sent = F`, `no_bill_of_sale = F`,
>      `settle_method IN (1, 2, 3, 4)`, ja `subsc_end_date < today`.
>    - OOMI-ehto (ADR 0013 k. 8): OOMI (`order_type = 3`) vaatii työntekijän lunastusmaksun (`redemption_paid_at`).
>    - Hinta PDF:ään: tavoille 2, 3 ja 4 asetetaan `0,00 €` ja tavalle 1 rekisterin hinta muotoiltuna (`XX,XX €`).
>    - Logiikka eriytetty puhtaaseen testattavaan kirjastoon `lib_bill_of_sale.js`, ja poistettu governanssia kuluttanut `search.load` map-vaiheesta.
>    - Kenttätunnukset korjattu täsmäämään tietokantasupistukseen (`custrecord_sta_bike_frame_number`, `custrecord_sta_bike_manufacturer`).
> 3. **Testaus ja katselmointi:**
>    - Yksikkötestit luotu (`tests/lib_bill_of_sale.test.js`): **19/19 testiä läpi, 0 virhettä**.
>    - Riippumaton koodikatselmoija-agentti suoritti tiukan auditoinnin, vahvisti bugittomuuden ja antoi täyden hyväksynnän. Tehtävä valmis.

### [x] T50 — Kieltolippujen syyt (N7) ja tapa 8 -pyörät (N4) — **tehty 22.10.2026**

> [!NOTE]
> **22.10.2026 (käyttäjä): nykytila riittää.** Kieltolippuja on 18 (9.10.: 15), eikä yhdelläkään ole syytä. Active niistä B013813, B031921 ja B036155.
> Tapa 8 -OOMI-pyöriä, jotka saivat kauppakirjan, on 96. Syitä ei kerätä.

15 kieltolipulle syy asiakaspalvelulta. 96 tapa 8 -OOMI-pyörää: asiakaspalvelu korjaa selvitystavan, jos se on 5–7.

### [x] T58 — Oomin toukokuun 2026 laskujen tuloutuskausi (taloustiimi, ennen T59:n käyttöönottoa) — **suljettu 22.10.2026**

> [!NOTE]
> **Suljettu 22.10.2026 (käyttäjä).** 11 avointa laskua korjattu kaudelle 2026-05. Maksettuja 321:tä ei korjata, koska ne eivät estä lippuja.
> **B038995 ja B045780:** jo lähteneet kauppakirjat (17.10.) **hyväksytään** (käyttäjä 22.10.). Toukokuun laskut peritään normaalisti.

> [!WARNING]
> **22.10.2026: korjausta ei ole tehty, ja riski on toteutunut kahdesti.** Laskuja, joiden kausi on 2025-05, on yhä **332**, ja niistä avoinna **11**
> (INVGBF1026421 maksettu 9.10. jälkeen). Lease fees check ei näe 2025-05-kautta pyörän kaudella (alku 2026-05), joten:
> - **B038995** (Noptel Oy, avoinna INVGBF1026569 1 394,28 €) ja **B045780** (PRM-Trade Oy, avoinna INVGBF1026603 352,20 €) olivat WAITING 12.–15.10.
>   muun laskun takia. Kun se maksettiin, ne saivat **lipun T 16.10.**, ja **kauppakirja lähti 17.10.** (`bill_of_sale_sent_to_user` = T). Lippua ja lähetystä ei voi perua (ADR 0016 k10).
> - Muilla yhdeksällä asiakkaalla on avoinna myös muita vuokralaskuja (1–6 kpl), joten niiden pyörät ovat yhä WAITING. **Sama toistuu, kun ne maksavat
>   muut laskut ennen toukokuun laskua.** Eniten vaikuttaa CGI Suomi Oy (INVGBF1026402, 27 571,66 €, satoja WAITING-rivejä).
> - Avoimet: INVGBF1026386 AktiaDuetto, 1026390 Alteams Finland, 1026391 Alteams, 1026402 CGI Suomi, 1026533 LTC-Otso (1.5.) sekä 1026382 3F Group,
>   1026413 Ellappi, 1026486 Kemin Satama, 1026569 Noptel, 1026603 PRM-Trade, 1026693 Visionwise Invest (7.5.).
> - **Kaksoislaskuepäily on ratkaistu datasta:** INVGBF1026370 (Etelä-Karjalan hyvinvointialue, 1.5.) hyvitettiin kokonaan 28.9. (CRMGBF0003982, −75 350,03 €,
>   *"Odotetaan tilinumeroa"*), ja toukokuu laskutettiin uudelleen Oomi Oy:ltä 16.9. (INVGBF1043393). Kyse ei ole kaksoiskirjauksesta.
> - **Pienin korjaus heti:** kausi 2026-05 vain 11 avoimelle laskulle. Ne ratkaisevat liput, ja maksetut 321 laskua eivät estä mitään.
>
> **✅ 22.10.2026 klo 13:05–13:25: 11 avointa laskua korjattu (käyttäjä), todennettu SuiteQL:llä.** Kaikki 124 vuokrariviä (tuote 30/31/33) on nyt kaudella
> 1.5.–31.5.2026, eikä yhtään 2025-05-riviä jäänyt. Summat ennallaan (yhteensä 35 663,33 €), ja laskut ovat yhä avoimia. Lease fees check näkee nyt toukokuun laskun,
> ja näiden asiakkaiden pyörät pysyvät WAITING-tilassa, kunnes se on maksettu. **Jäljellä:** 321 maksettua laskua, joiden kausi on yhä 2025-05 (avoimia 0).
> Ne eivät estä mitään, joten valmis-ehdon täyttävä korjaus (kysely → 0) on kirjanpidon siisteyttä, ei lippujen kannalta tarpeellinen.
> B038995:n ja B045780:n jo lähteneistä kauppakirjoista päätetään erikseen (tuoteomistaja).

> [!NOTE]
> **9.10.2026:** Lista on valmis: `findings/2026-10-09-t58-oomi-toukokuu-tuloutuskausi.csv` (332 laskua, 6 346 riviä; avoinna **12**, ei 13) ja saate (.md). Mukana yksi lisälasku **INVGBF1043393** (Oomi Oy 16.9.2026, 75 350,05 €, maksettu), joka muistuttaa laskua INVGBF1026370 (75 350,03 €). Mahdollinen kaksoislasku, kysytään taloustiimiltä (T64). Laskuilla ei ole `custbody_sta_bike_id`:tä.

[ADR 0016](docs/adr/0016-kaikki-vuokrat-maksettu.md) § Seuraukset. 331 Oomi-laskulla (päivätty 01.05. ja 07.05.2026)
`custcol_sta_so_revrec_start/end` on 2025-05, vaikka muistiossa lukee 1.5.2026–31.5.2026. Avoimia on 13. Tee lista
(lasku, asiakas, tila) ja anna se taloustiimille. **Valmis kun** yhdelläkään tuotteen 30/31/33 rivillä ei ole kautta 2025-05
laskulla, jonka päiväys on 2026.

### [x] T59 — Lease fees check ADR 0016:n mukaan (omistava repo `netsuite-br-lease-fees-check`, erillinen istunto) — **tehty 22.10.2026 (T60 todennettu)**

> [!NOTE]
> **22.10.2026:** Valmis-ehto täyttyy: muutos on tuotannossa (live 12.10.) ja T60 on todennettu. **Jäljellä (käyttäjä, UI):** haun 796 inaktivointi (työohje § 3 k6).
> SuiteQL ei näe tallennettuja hakuja, joten tilaa ei voitu tarkistaa täältä. T58 on yhä auki: WAITING-pyörät odottavat, ja 26.10. raja tuoteomistajalle on voimassa.

> [!NOTE]
> **12.10.2026: Toteutuksen päätökset tehty** ([ADR 0018](docs/adr/0018-lease-fees-check-tarkennukset.md), grilling Q1–Q17). Työohje on kirjoitettu uudelleen.
> - Jono valitaan koodissa SuiteQL:llä: status 2, lippu F ja `subsc_end_date` < tänään Helsingin aikaa. Haku 796 poistuu käytöstä.
> - **Lippu asetetaan vasta päättymisen jälkeen** (muuttaa ADR 0016 k9:n), joten T48 ei ole enää esiehto.
> - Asiakas ja ensimmäinen kuukausi päätellään sopimusrivien laskutushistoriasta (alaraja 2025-10).
> - Pyörät, joille asiakasta ei voi päätellä (2 293, lista `exports/2026-10-12-lease-fees-no-customer.csv`) jäävät tilaan `NO_CUSTOMER` ja lippu F:ksi.
> - Parametrit ovat `dry_run` ja `test_bike_id`. Tiedostolokia ei ole.
> - **Live-ajo odottaa T58:aa.** Jos T58 ei ole valmis 26.10. mennessä, palataan tuoteomistajalle.

> [!NOTE]
> **12.10.2026: PR #1 hyväksytty ja mergetty** (`netsuite-br-lease-fees-check`, kaksi tarkistuskierrosta, viimeinen ilman muutostarpeita).
> - Datalla laskettu tulos tänään: PAID 6 773, WAITING 126 (49 asiakasta), NO_CUSTOMER 2 294.
> - Ei ladattu NetSuiteen. Seuraavaksi käyttöönotto README:n järjestyksessä: parametrit ensin, dry run, T58 = 0, live.
> - **Q18–Q19 (12.10.):** lisätään alkupäiväparametri (tyhjä = 1.12.2025, `NO_CUSTOMER` 2 293 → 275), ja 2025-10-poikkeus poistuu kauden alusta. Muutokset tehdään PR #2:ssa. Avoin lasku 20052810 (asiakas 2263) siirtyy perintään.
> - Tuoteomistaja: uusia tarkistuksia ei lisätä.

> [!IMPORTANT]
> **12.10.2026: 1432 on tuotannossa (live).** Vanha deployment poistettiin, ja uusi `customdeploy_gbb_lease_fee_check` (2190) luotiin. Lokitaso on Debug, ajo päivittäin klo 16 ja dry run pois.
> - **Dry runit 12.10.:** B045898 → PAID. Alkupäivällä 2026-08-01 jono 549 (PAID 448, WAITING 100, NO_CUSTOMER 1). Alkupäivällä 2026-01-01 jono 6 263 (PAID 5 925, WAITING 117, NO_CUSTOMER 221). Virheitä 0, kesto noin 6 min 20 s, ja tulokset täsmäsivät datalla laskettuun odotukseen.
> - **Ensimmäinen live-ajo 12.10. noin klo 14:16 Helsingin aikaa** alkupäivällä 2026-09-01: jono 386, PAID 302, WAITING 83, NO_CUSTOMER 1, virheitä 0. Kaikki 302 ovat status 2 -pyöriä ja päättyneitä. T60-tyyppinen tarkistus ei löytänyt avointa vuokralaskua yhdeltäkään. Ainoa osuma on B005074, jonka vanha logiikka merkitsi aamulla.
> - **Tuotannon alkupäivä on nyt 2026-06-01** (käyttäjä). Se poikkeaa ADR 0018 k9:n oletuksesta 2025-12-01.
> - **Live otettiin käyttöön ennen T58:aa** (ADR 0018 k11). 12.10. tarkistettuna yksikään F-pyörä ei saisi lippua T58:n takia: kaikilla 28 riskipyörällä on muita avoimia laskuja kaudella. **Riski palaa, jos ne maksetaan ennen toukokuun laskuja.** T58 on siksi yhä kiireellinen.
> - **Vanha skripti asetti lipun väärin 14 OOMI-pyörälle** 15.9. ja 29.9. (T58, avoin 2025-05-lasku), ja kaikille on lähetetty kauppakirja. Lista: B038141, B038216, B038840, B038875, B039080, B039361, B039392, B039643, B039681, B039754, B040286, B041766, B044527, B045168. Avoimet toukokuun laskut siirtyvät perintään (ADR 0013 k12).
> - **Vanha logiikka asetti lipun 12.10. aamulla myös pyörille B004930 ja B005074,** jotka päättyvät vasta 31.10. B005074:n asiakkaalla on avoin lokakuun lasku INVGBF1046267. Avoin vuokralasku ilman tuloutuskautta ei estä, ja niitä on tänään 0.

> [!NOTE]
> **9.10.2026:** Työohje on valmis: `docs/lease-fees-check-adr0016-tyoohje.md`. `custcol_sta_so_revrec_start` toimii SuiteQL-suodattimena (N/search todennetaan koeskriptillä). Tuotannossa on vain **1432 `customscript_gbb_lease_fee_check`** (SuiteQL 9.10.). Sisarrepon `_v2`-nimet eivät vastaa NetSuitea, ja tämä korjataan istunnossa. **Riski:** haun 796 ehto "päättyy alle 24 pv päästä" estää nyt kauppakirjan lähdön ennen päättymistä. Haun 793 ehdot (T48) on luettava käyttöliittymästä **ennen** kuin 796:n ehto poistetaan.

> [!NOTE]
> **9.10.2026:** Tuoteomistaja: **korjataan ennen 1.11.** Työohje laaditaan seuraavaksi. T58:n lista taloustiimille tehdään ensin.

> [!NOTE]
> **Tilanne 9.10.2026:** Repossa `netsuite-br-lease-fees-check` on 3 committia, eikä ADR 0016:n muutoksia ole tehty. Huom: 1432 (lease fee check) on `SCHEDULED` ja ajaa vanhalla logiikalla.

Vuokralaskun haku vuokrakuukaudella (`revrec_start`), viimeisin laskutettava asiakas, koko kausi `subsc_end_date`:en asti.
Ei Oomi Part A/B:tä, ei luokkaa 2 (jälkiveloitus), ei vaatimusta laskusta jokaiselle kuukaudelle. Haku 796: SO-ehto pois.
Sisarrepon §7 *Manual Override* ja dokumenttien eräpäiväväite korjataan. Varmista ensin, että `custcol_sta_so_revrec_start`
toimii `N/search`-suodattimena (tai käytä `N/query`:a). **Valmis kun** muutos on tuotannossa ja T60 on todennettu.

### [x] T60 — Ensimmäisen ajon todennus T59:n jälkeen — **tehty 22.10.2026**

> [!NOTE]
> **Tulos 22.10.2026** (`scriptnote` 1432 + SuiteQL, kysely [`queries/lease-fees-vaarat-liput.md`](queries/lease-fees-vaarat-liput.md)):
> - **Ajot:** live 12.10. alkaen päivittäin noin klo 16 Helsingin aikaa, `virheet=0` jokaisessa. Viimeisin näkyvä yhteenveto 20.10.: `PAID=4 WAITING=107 NO_CUSTOMER=2`.
>   21.10. selection-rivi näkyy (`alkupaiva=2026-06-01 jono=117`), mutta run complete ei näy MCP:n kautta.
> - **Ei yhtään väärää T:tä skriptin omalla säännöllä:** 841 live-PAID-pyörää (332 asiakasta) verrattiin kaikkiin 3 821 avoimeen asiakas- ja vuokrakuukausiryhmään. **0 osumaa.**
>   ⚠ **Korjattu samana päivänä:** sääntö ei näe T58:n laskuja (kausi 2025-05), ja tarkistus toisti saman sokean pisteen. **2 väärää T:tä:** B038995 ja B045780,
>   joille kauppakirja lähti 17.10. Ks. T58.
> - **Portti pitää:** kaikki 841 ovat status 2, ja `subsc_end_date` < ajopäivä. Jokaisella lippu on T.
> - **`NO_CUSTOMER`** (2 pyörää live-ajoissa): lippu F.
> - **B006141 ja B034775:** lippu T. OOMI-pyörät, joiden status on 2 ja jotka päättyivät syys–lokakuussa ennen 22.10.: 321 T ja 85 F. Niistä 81 on WAITING (avoin Oomi-lasku, esim. INVGBF1042709),
>   ja 4 päättyi 21.10. (eivät vielä jonossa). Löydöksen "131" laskettiin vanhalla logiikalla eikä vastaa suoraan nykyistä jakoa.
> - Lokissa näkyy 8 764 riviä 8 853:sta, joten live-PAID-joukko voi olla muutaman pyörän vajaa.

> [!NOTE]
> **12.10.2026:** Odotukset on päivitetty ADR 0018:n mukaan työohjeen §4:ään. Jonossa on noin 9 200 pyörää, joista 2 293 saa tuloksen `NO_CUSTOMER`. Lippu T vain pyörille, joiden `subsc_end_date` < ajopäivä.
> Alla oleva lähetysskriptiä (793) koskeva varoitus on vanhentunut, koska päättymispäiväportti on nyt tässä skriptissä.

Odotus löydöksen 8.10. lukujen perusteella: 131 Oomi-pyörää ja B006141 sekä B034775 saavat lipun T. Tarkista lisäksi, ettei
yksikään lippu T -pyörä ole asiakkaalla, jolla on avoin vuokralasku pyörän tarkistettavalla kaudella. Lähetysskripti (793) ei saa
lähettää ennen päättymisajankohtaa: nyt kun lippu voi tulla T:ksi jo statuksen 2 hetkellä, tarkista se ennen käyttöönottoa (ADR 0013).

---

## Lokakuu 2026 — maksulinkin korjaus ja yksinkertaistus ([ADR 0014](docs/adr/0014-maksulinkin-korjaus-ja-yksinkertaistus.md))

Päätetty 7.10.2026. Toteutus T37:n mukaan omistavassa repossa: [muutosmäärittely](docs/maksulinkki-1479-muutosspeksi.md).

### [x] T65 — Puuttuvat ADR:t poikkeamaraportoinnin tarkistuksille (valmis 26.10.2026: ADR 0020–0023)

Poikkeamaraportointi tekee tarkistuksen vain kirjatusta säännöstä (P3). Näiltä toistuvilta luokilta sääntö puuttuu, ja jokaisesta
kirjoitetaan ADR ennen kuin siitä tulee tarkistus. Luettelo taustoineen: `docs/poikkeamaraportointi-vaatimukset.md` § *Odottaa ADR:ää*.

- [x] A1 tyypin 11 hyvityslaskun rivihinta < laskutettu — *ADR 0023 (HY1–HY3), 26.10.*
- [x] A2 OOMI-hintaerot (RI ↔ sopimusrivi, `init_subs_rent_fee`) — *ADR 0020 RI1; A2b hylätty (alkutieto)*
- [x] A3 RI Active ja fee 0 — *ADR 0020 RI2*
- [x] A4 Warning-tilaiset RI-rivit — *ADR 0020 RI3, RI4*
- [x] A5 puuttuvat RI-rivit — *ADR 0020 RI5; uusi RI8 laskutettu mutta ei raportoitu*
- [x] A6 sopimusrivien eheys (alku > loppu, päällekkäiset item 30) — *ADR 0021 k. 2–5, 11 ja ADR 0022 (SR1, SR2), 26.10.*
- [x] A7 Oomin tuloutuskausi (T58) — *pudotettu 23.10. kertaluokkana*
- [x] A8 T23 *Ended voittaa* — *ADR 0020 k. 13, RI9*
- [x] A9 T24 saman pyörän useampi siirto-CR — *ADR 0021, CR1*
- [x] A10 Ended-rivin myöhässä-teksti — *ADR 0020 RI6*
- [x] A11 Ended-rivin turha palkkahuomio — *ADR 0020 RI7*

**Valmis kun** jokaisesta on hyväksytty ADR ja vastaava tarkistus on lisätty luetteloon.

> [!NOTE]
> **23.10.2026 (grilling):** ADR-kokonaisuudet päätetty: *Kuukausiraportointiin vaikuttavat tiedot* (**ADR 0020 hyväksytty**: A2–A5, A10, A11),
> *Leasingmaksujen hyvitykset ja lisäveloitukset* (A1), *Laskutuksen päättäminen tai sen tauotus* (A6, käsittelijän velvoite mainitaan)
> ja *CR:ien käsittelysäännöt* (A8, A9). A7 pudotettu. **ADR 0021 hyväksytty 23.10.** (A9 → CR1, A8 → ADR 0020 RI9, A6:n käsittelijäpuoli).
> **ADR 0022 hyväksytty 26.10.** (A6 → SR1, SR2; ADR 0021 k. 11). **ADR 0023 hyväksytty 26.10.** (A1 → HY1–HY3). T65 valmis.

### [x] T53 — 14 jälkiveloituspyörää ilman loppulunastustilausta — **tehty 12.10.2026 (B010533 siirretty T34:ään)**

> [!NOTE]
> **Tulos 12.10.2026 (SuiteQL):** **12/13** odotetusta pyörästä on status 2 ja tapa 2, ja niiden IC-päivä on 31.10.2026. `liab_settled_at` on 1.10., paitsi B001876:lla ja B036396:lla 16.9. ja B029420:llä 9.7.
> - **B046667** on status 1 ilman tapaa, kuten odotettiin: vain CR 6973 on *pidennys*, ja 63,75 € < 132,27 €.
> - **B016555** on oikein myös K2-rajauksella: CR:t 6488 ja 6944 alkavat `org_end`in (31.8.) jälkeen, ja 2 × 63,75 € ≥ 84,46 €.
> - **B010533 ei saanut tapaa 2.** Sillä on kaksi Done-tilaista *pidennys*-CR:ää (6480, 6931), hinta on 49,40 € ja huoltosumma 265,93 €. Päätelty koodista (`tapa2Ehdokas`, ei lokissa,
>   koska 1480 lokittaa vain kirjoitukset): huoltohyvitys vie maksettavan nettosumman nollaan, joten tulos on `NETTO_0`, eikä tapaa kirjoiteta. 1479 taas ohittaa jälkiveloituspyörät. **Pyörä jää Activeksi 31.10. jälkeen,
>   eikä mikään skripti päätä sitä.** Siirretty T34:ään.
> - **B029420:** tapa 2 ja `liab_settled_at` 9.7.2026 (toisen pidennys-CR:n 4216 päivä). T34:n mukaan pyörä on maksamaton keskenkauden lunastus, ja taloustiimi päättää hyvityksistä (T64). Huomioi tämä vastauksessa.

> [!NOTE]
> **Tilanne 9.10.2026:** Ratkeaa ADR 0012:n kattavuussäännöllä, eikä tilausta tarvita. Kaikki 14 ovat status 1, ilman tapaa ja päättyvät 31.10.
> Done-tilaisten jälkiveloitus-CR:ien määrä × 80 € (brutto) kattaa lunastushinnan **13 pyörällä**. Esimerkki B001876: 3 × 80 = 240 € ≥ noin 200 €.
> Näille status-sync 2.0:n pitäisi kirjoittaa tapa 2 ensimmäisessä live-ajossa 10.10. (joukko J). **B046667** jää vajaaksi: oikea pidennys on vain 1 kk, koska CR-5094 (elokuu) kuului alkuperäiseen vuokra-aikaan (T34-löydös 9.10.). 80 € < noin 164 €, joten se saa vielä jälkiveloituksia (T61).
> **Tarkista 10.10.:** 13 pyörällä tapa 2. Sen jälkeen T53 on valmis. B016555:llä on K2-varaus (CR-6107 laskutti sopimuskauden kuukausia).

Löydetty 7.10.: Active, ei OOMI, ei tapaa, Done-tilainen *pidennys – jälkiveloitus* -CR, päättyy 31.10.2026, eikä yhtään Paylink-tilausta tuotteella *Työsuhdepyörän loppulunastus*. 1479 ei lähetä niille linkkiä (S5), ja ADR 0012 k. 9 olettaa avoimen tilauksen, jota asiakaspalvelu päivittää. Ilman tilausta asiakas ei voi maksaa, ja pyörä voi päättyä vain kattavuudella (tapa 2). Päätettävä: luodaanko tilaus käsin vai odotetaanko tapaa 2.
B001876, B003230, B003531, B003679, B003698, B003714, B006432, B010533, B010817, B016555, B019460, B029420, B036396, B046667 (osa on T34:n ja T35:n pyöriä).

### [x] T79 — 1479: OOMI-pyörät maksulinkin piiriin — **tehty ja todennettu 1.11.2026**

Päätetty 26.10.2026 ([ADR 0014](docs/adr/0014-maksulinkin-korjaus-ja-yksinkertaistus.md) k. 20–28). Toteutus:
[muutosmäärittely, julkaisu C](docs/maksulinkki-1479-muutosspeksi.md#julkaisu-c--oomi-pyörät-26102026) (C1–C3, hyväksymiskriteerit C5).
**Takaraja on kova:** 1480 lunastaa B046669:n 1.11. klo 00.30, joten 1479:n on lähetettävä sille linkki viimeistään la 31.10.
Jos se ei onnistu, käytä varasuunnitelmaa C6 1.11.
**Valmis kun** C5:n kohdat 1–4 on todennettu ja B046669:llä on `link_sent` = T ja loppulunastustilaus.

> **Tilanne 27.10.2026:** koodi tehty ja pushattu omistavaan repoon (`netstuite-send-end-redemption-payment-link`, commit `b2fb0a6`, master).
> `node test/run_tests.js` 46/46. Tiedostot ladattu File Cabinetiin 27.10. klo 12:51 (koot täsmäävät commitiin; sisältöä ei voi lukea MCP:llä).
> **C5 kohta 1 (testit) ja 3 (`test_bike_id`-dry runit testideploymentilla `customdeploy_send_redemption_test`) todennettu:**
> B046669 165,94 € ja "0,00 €" (eheys S9), B044624 31,91 € ja "133,00 €", B041687 `SETTLED_MAINT_BUDGET` (tapa 3, ei kirjoituksia).
> Rekisteri luettu takaisin: kaikilla kolmella `link_sent` = F ja tapa tyhjä. Testideploymentin Brevo-pohjaparametri on tyhjä (vain dry run).
> **Päätös (käyttäjä):** B046669 lähetetään ajastetulla ajolla, ei käsin. Sen lähetyspäivä on 30.10. (päättyy 30.11., `months_before` = 1).
> **Huomio:** pe 30.10. klo 8 ajo on koko 30.11. päättyvä ei-OOMI-kohortti (27.10. `selection`: 810 suodatettu) + B046669, eli noin 811 valittua.
> Kaikki marraskuun OOMI-pyörät on leimattu (SuiteQL 27.10.), joten 28.10. ajon odotus on `selected=0`.
> ~~**Tarkista ennen 30.10.:** tuotantodeploymentin `custscript_gbb_eredem_brevo_tmpl` = 65 (ei luettavissa SuiteQL:llä).~~ **Tarkistettu 28.10.2026 (käyttäjä, UI): arvo on 65.**
>
> **Seuranta** (Claude-istunnossa ajastetut kertatarkistukset, jos istunto on auki; muuten käsin samoilla kyselyillä):
> - [x] **ke 28.10. klo 9:07** — ensimmäinen ajo uudella koodilla: `selected=0`, `run complete`, 0 virhettä; 27.10.:n puuttunut `run complete` -rivi.
>   **Tehty 28.10.2026 (`scriptnote` 1479):** ajo 28.10. klo 8:01 Helsingin aikaa (lokissa 27.10. 23:01): `dryRun=false`, ikkuna 28.10.–1.12.,
>   `suodatettu lahetyspaiva=817`, `rajattu tilaus=0 jalkiveloitus=0 cr_2_10=0`, `selected=0`, `run complete` `unhandledMapErrors=0`.
>   ERROR-rivejä ei ole 27.–28.10. 27.10. ajon `run complete` -rivi on olemassa (lokissa 26.10. 23:01:47, ei lopputuloksia, koska `selected=0`), joten aiempi havainto oli virheellinen.
>   Suodatettujen määrä nousi 810 → 817, koska ikkunan loppu siirtyi 30.11. → 1.12. Ajoversiota ei voi lukea lokista; ajo on File Cabinet -latauksen (27.10. klo 12:51) jälkeen.
> - [ ] **pe 30.10. klo 9:43** — ~811 valittua; lopputulosjakauma; B046669 `SENT`, `link_sent` = T, `brevo_id` ja Paylink-tilaus; hintojen uudelleenlaskenta,
>   jälkiveloitus-CR (T31–T38-vika) ja tyypin 2/10 CR -tarkistus linkin saaneille; tuplatilaukset; vertailu 1.10. ajoon (748 linkkiä, 0 virhettä).
>   Ajo voi olla vielä kesken, jolloin tarkistus toistetaan.
>   **Osittain todennettu 30.10.2026 (`scriptnote` 1479, ajo klo 8:01–8:11):** `selected=811`, `run complete` = **`SENT=810 SETTLED_DOWN_PAYMENT=1 unhandledMapErrors=0`**,
>   ERROR-rivejä 0. **B046669 `SENT`**: 132,22 € netto / 165,94 € brutto, Paylink 361022, Brevo ok, `eheys=S9`, `link_sent` = T (C5:n B046669-ehto täyttyy).
>   Lahetyspäivää odottavat: 13. **Tekemättä:** hintojen uudelleenlaskenta, jälkiveloitus- ja tyypin 2/10 CR -tarkistus linkin saaneille, tuplatilaukset, `eheys`-jakauma ja SETTLED_DOWN_PAYMENT-pyörän tunnistus.
> - [x] **la 31.10. klo 9:11** — takaraja: jos B046669:llä ei ole `link_sent` = T, aja 1479 `test_bike_id` = 46669 tuotantodeploymentilla (dry run pois; käyttäjä).
>   **Ei tarvittu: todennettu 1.11.2026 klo 00:30, `link_sent` = T.** Varasuunnitelmaa C6 ei oteta käyttöön. 31.10. klo 8 ajo oli `selected=0`
>   (`suodatettu lahetyspaiva=13`), mikä on odotettu: marraskuun kohortti lähti jo 30.10.
> - [x] **su 1.11. klo 9:17** — 1480:n yöajon jälkeen B046669:n status ja tapa, joulukuun OOMI-pyörien tapa 3 ennallaan, 1.11. ajon tulos.
>   **Todennettu 1.11.2026 klo 12:15: B046669 = status 2, tapa 1, `liab_settled_at` 01.11.2026, `paid_at` tyhjä, IC-päivä 30.11.2026.**
>   Täsmälleen ADR 0009:n OOMI-sääntö 2a. **C5 on tältä osin täysi, ja T79 on valmis.** 1.11. klo 8 ajo: `selected=6` →
>   `SENT=4 SETTLED_MAINT_BUDGET=2 unhandledMapErrors=0`, ERROR-rivejä 0. Julkaisun C uusi polku toimi tuotannossa:
>   B042805 (hyvitys 204,78 ≥ hinta 111,77) ja B046441 (183,27 ≥ 118,39) saivat **tavan 3**, `eheys=HYVITYS_YLI_PORTAAN`, ei linkkiä eikä viestiä.
>   **Lähtötilanne 1.11. klo 00:30 (ennen 1480:n ajoa):** status 1, tapa tyhjä, `paid_at` **tyhjä**, `link_sent` = T, päättyy 30.11.
>   **Odotus tarkennettu:** maksua ei ole tullut, mutta ADR 0009:n OOMI-sääntö (2a) kirjoittaa tavan 1 ilman maksua päättymiskuun alussa
>   (`liab_settled_at` = tunnistuspäivä, `paid_at` jää tyhjäksi). Odotus on siis **status 2 / tapa 1 / `paid_at` tyhjä** — ei C6.
>   Tehtävän aiempi muotoilu ("tapa 1 vain jos maksu tullut, muuten C6") koski tilannetta, jossa linkkiä ei olisi ehditty lähettää.
>
> Vertailupohja (vanha koodi, `dryRun=false`): 21.–22.10. selected 1 (`SKIP_LINKED_SO`), 23.10. `SENT`=1, 24.–26.10. selected 0, kaikissa `unhandledMapErrors=0`.

### [x] T80 — `months_before` 1 → 2 — **tehty 4.11.2026: erä ajettu, 989 linkiä, 0 virhettä**

> [!NOTE]
> **Tulos 4.11.2026 (`scriptnote` 1479, ajo klo 08:01–08:13 Helsinkiä, lokissa 3.11. 22:01–22:13).**
> `selection`: `dryRun=false`, `months_before=2`, ikkuna 2026-11-04..2027-01-07, `suodatettu lahetyspaiva=19`,
> `rajattu tilaus=1 jalkiveloitus=0 cr_2_10=0`, **`selected=1003`**.
> `run complete`: **`SENT=989 SETTLED_MAINT_BUDGET=13 SETTLED_DOWN_PAYMENT=1 unhandledMapErrors=0`**.
> 1 005 lokiriviä, kaikki tyyppiä AUDIT — **0 ERROR-, `STAMP_FAILED`-, `EMAIL_FAILED`-, `ABORT`- ja `NOT_PRICED`-riviä**.
> Ennuste piti: selected 1 003 (ennuste ≈997), SENT 989 (~983), tapa 3 = 13 (13), tapa 4 = 1 (1).
> T80:n *valmis kun* -ehto täyttyy. T52:n loppucheckit saman päivän osalta alla.


Vaihda 1479:n deploymentin `custscript_gbb_eredem_months_before` arvoksi 2 vasta, kun T79 on valmis ja 30.10.–1.11. ajot on luettu (T52).
Tee samana päivänä T81:n ML4-muutos. Odotus 2.11. ajolle: noin 975 joulukuun pyörää (C4), joista noin 15 OOMI-pyörää saa tavan 3.
**Valmis kun** ensimmäisen arvon 2 ajon `run complete` on luettu eikä siinä ole ERROR-, `STAMP_FAILED`- tai `EMAIL_FAILED`-rivejä.

> **Myöhästyi kahdella päivällä (2.11. → 3.11.) ilman seurauksia.** Valintasääntö on kiinniottava
> (`sendDate(end, N) ≤ tänään ≤ end`, speksi B1 / koodi `:360-370`), joten mitään ei hukkunut. 2.11. ajo
> `SENT=5` ja 3.11. ajo `SENT=2`, molemmat 0 virhettä — ne olivat 2.–3.12. päättyviä pyöriä arvon 1 polulla,
> ja ne ovat nyt `link_sent` = T, joten erään ei tule tuplia. Eräpäivä on `subsc_end_date`, joten maksajan
> takaraja ei lyhentynyt. Marraskuussa päättyviä ilman tapaa ja linkkiä: 0.
> **Kova takaraja, jota myöhästyminen syö:** 190 joulukuussa päättyvää OOMI-pyörää (n. 26 161 € brutto).
> 1480 kirjoittaa niille tavan 1 ilman maksua 1.12. klo 00:30 (ADR 0009 sääntö 2a).

**Arvo asetettu 3.11.2026 (käyttäjä):** deployment **`customdeploy_send_redemption_link`** (`primarykey` 2188,
`id` 1, SCHEDULED) → `custscript_gbb_eredem_months_before` = 2. Testideploymentin dry runia arvolla 2 (speksi B1)
ei tehty; riski rajattu alla olevalla ennusteella. Ensimmäinen arvon 2 ajo on **ke 4.11. klo 8:00 Helsinkiä**
(lokissa 3.11. klo 23:01).

**Ennuste 3.11.2026 (laskettu tuotantodatasta skriptin omilla ehdoilla):**

| Kohta | Arvo |
|---|---|
| Ikkunassa 3.11.2026–6.1.2027 | **1 017** |
| − rajattu tilaus / jälkiveloitus / cr_2_10 | **1 / 0 / 0** |
| − lähetyspäivä ei tullut (4.–6.1.) | **19** |
| **= `selected`** | **≈ 997** (773 ei-OOMI + 225 OOMI) |
| Odotettu jakauma | ~983 `SENT`, **13** `SETTLED_MAINT_BUDGET`, **1** `SETTLED_DOWN_PAYMENT` |
| `NOT_PRICED` (huoltosumma yli portaan 3 060,55 €) | **0** |

Ehdokkaista **139:llä** `subsc_end_date` on siirtynyt alkuperäisestä (1–13 kk) — vanhan koodin
hinnoitteluvirheen joukko (T30–T38). Nykykoodissa `extensionMonths` menee vain lippuihin S9/S10, ei summaan
(`lib_gbb_redemption_price.js:144-196`, ADR 0014 k. 5), eikä K2 rajaa niistä yhtään, eli ne ovat
huoltopidennyksiä. **Tuplatilauksia 30.10. erästä: 0** (T52:n avoin kohta kuitattu 3.11.).

**`SETTLED_DOWN_PAYMENT` on B037136** (ITSEHANKINTA, 1.3.–31.12.2026, hinta 0): `down_payment_status` = *Paid*,
eli nollahinta on aito ja tapa 4 oikea. Ei B046508:n kaltainen avoin tapaus.

**Ke 4.11. tarkistettava (T52):** `run complete` ilman ERROR/`STAMP_FAILED`/`EMAIL_FAILED`-rivejä,
`selection`-rivin luvut ennustetta vasten, 13 tavan 3 ja 1 tavan 4 kirjoitus, tuplatilauskysely, eheysjakauma
(S9/S10 odotettavissa 139 pidennetyllä).

### [x] T81 — cf-gbb-tools: ML4 ja ML1 myös OOMI-pyörille, ML4:n `MONTHS_BEFORE` = 2 — **tehty 3.11.2026, todennettu 4.11.**

> [!NOTE]
> **Valmis 3.11.2026, todennettu 4.11.2026.** [PR #19](https://github.com/GobybikeFinland/cf-gbb-tools/pull/19) mergettiin
> `dev`:iin 3.11. klo 11:09 Helsinkiä ja `master`iin PR #21:ssä klo 17:19; molemmat *Deploy to Cloudflare Workers* -ajot onnistuivat,
> eli **muutos oli tuotannossa ennen 4.11. erää** — ML4 ei siis ollut sokea joulukuun kohortille. `master`in `ml4.ts` = `MONTHS_BEFORE = 2`, ei `NOT_OOMI`.
> **ML4:n kysely tuotantodatalla 4.11.:** 19 ehdokasriviä, kaikki `order_type = 3` (OOMI) ja päättyminen 5.–7.1.2027, joten
> `sendDate(end, 2)` = 5.–7.11. > tänään ja `evaluate` pudottaa ne → **0 poikkeamaa**, mikä on oikea tulos. Ennen `NOT_OOMI`:n
> poistoa ML4 ei olisi nähnyt näitä 19:ää lainkaan.
>
> **Katselmoinnissa 4.11. löytyi kaksi eroa 1479:ään. Molemmat ovat vanhoja, eivät tämän PR:n tuomia, ja kummankin laajuus on nyt 0 pyörää.**
> 1. **Jälkiveloitusehdosta puuttuu K2-rajaus.** 1479 (`gbb_mr_send_end_redemption_paylink.js:156-162`) vaatii, että tyypin 7
>    *pidennys*-CR alkaa alkuperäisen päättymispäivän jälkeen (`cr_start_date > subsc_org_end_date`, tai jompikumpi päivä tyhjä).
>    `ml4.ts` käyttää `JALKIVELOITUS_CR`-fragmenttia (`check.ts:74-75`) ilman tätä ehtoa, joten ML4 ohittaa pyörän, jonka
>    pidennys-CR on kauden *sisällä* — sellaisen 1479 käsittelee normaalisti. Seuraus olisi hiljainen false negative.
>    **Tuotannossa 4.11.: 0 osumaa** — kaikki 42 Active-pyörän tyypin 7 pidennys-CR:ää täyttävät K2:n.
> 2. **Tyypin 2/10 CR:n tyhjä tila.** 1479 ohittaa myös CR:n, jonka tila on NULL (`status IS NULL OR status <> 7`);
>    `ml4.ts` käyttää pelkkää `cr.custrecord_cr_status <> 7`, joka on NULL-tilalla epätosi → ML4 raportoisi pyörän, jonka 1479 ohittaa
>    (false positive). **Tuotannossa 4.11.: 0 osumaa** — tyypin 2/10 CR:iä on vain tiloissa 2 (2 100) ja 7 (54).
>
> Kumpikaan ei estä sulkemista. Korjataan, jos ML-perheeseen kosketaan seuraavan kerran. Pienempi huomio: ML4:n ikkunan yläraja
> käyttää Oraclen `ADD_MONTHS`ia ja 1479 JS:n `shiftMonths`ia, joten kuun viimeisenä päivänä ajettuna ML4:n ikkuna on vuorokauden
> leveämpi. Vaikutusta ei ole, koska `sendDate` rajaa saman rivin pois.


ADR 0014 k. 21 ja k. 26. Poista `NOT_OOMI` ML4:stä (`checks/ml4.ts`) ja ML1:stä (`checks/ml1.ts`). EX1 jää ennalleen.
`ml4.ts:18` `MONTHS_BEFORE = 2` samana päivänä kuin T80, koska muuten ML4 ei näe pyöriä, joiden lähetyspäivä on mennyt arvolla 2 mutta ei arvolla 1.
**Valmis kun** muutos on tuotannossa ja ML4 näyttää 2.11. ajon jälkeen vain todelliset poikkeamat.

> **Koodi tehty 3.11.2026 (agentti), PR auki kohdehaaraan `dev`:** [cf-gbb-tools PR #19](https://github.com/GobybikeFinland/cf-gbb-tools/pull/19),
> haara `feat/ml4-months-before-2-oomi`, commit `c294abc`. `npm test` 1 188 testiä läpi, 0 hylättyä; `tsc --noEmit` puhdas.
> Muutetut: `ml4.ts` (`MONTHS_BEFORE` 1 → 2, `NOT_OOMI` pois, doc-kommentit), `ml1.ts` (`NOT_OOMI` pois),
> `ml4.test.ts` ja `ml1.test.ts` (kolme vanhan säännön koodannutta testiä päivitetty + uusi kattavuus:
> vain arvolla 2 ohittuva lähetyspäivä, OOMI-pyörä raportoituu molemmissa). `NOT_OOMI` jäi `check.ts`:ään,
> EX1/EX2/LU1 käyttävät sitä yhä, EX1 koskematta.
> **Jäljellä: PR:n katselmointi ja merge `dev`:iin, sitten deploy.** Ennen deployta raportti ei näe joulukuun
> kohorttia, eli 4.11. ajon jälkeen ML4 on sokea siihen asti. Huom. `dev` on varattuna Orca-worktreehen
> `C:/Users/Riku/orca/workspaces/cf-gbb-tools/dev-2`, ja paikallinen `master` on 3 commitia jäljessä `origin/dev`:iä.

### [x] T82 — 17 marraskuun OOMI-pyörää: käsin tehty linkki ilman negatiivisen huoltosumman hyvitystä — **päätetty 1.11.2026**

> [!NOTE]
> **Päätös 1.11.2026 (käyttäjä): linkit annetaan olla.** Avoimia linkkejä ei peruta eikä päivitetä, eikä maksettuja summia palauteta oma-aloitteisesti.
> **Jos loppukäyttäjä pyytää asiakaspalvelulta rahojen palautusta, se palautetaan silloin.** Korjaavia CSV-ajoja ei tehdä.
> Tapa ja `liab_settled_at` jäävät sellaisiksi kuin 1480 ne kirjoitti: yöajossa 1.11. kaikki ilman tapaa olleet saivat **tavan 1** ja
> `liab_settled_at` = 01.11.2026 (todennettu B042911 ja B045711). Alla oleva lista jää dokumentaatioksi, jos asiakaspalvelu tarvitsee summat.
> Juurisyy on jo korjattu: julkaisu C hoitaa saman tilanteen automaattisesti (1.11. ajo kirjoitti B042805:lle ja B046441:lle tavan 3,
> koska hyvitys kattoi hinnan).

ADR 0014 k. 27. Marraskuun käsin tehdyistä OOMI-linkeistä 17:ssä negatiivista huoltosummaa ei vähennetty (todennettu 26.10.). Esimerkiksi B042911
maksoi 104 €, vaikka hyvitys (−478,09 €) olisi tehnyt lunastuksesta maksuttoman, ja B045711:n 151 €:n linkki (−548,21 €) on avoinna.
Pyöräkohtainen lista saadaan kyselyllä: marraskuun OOMI-pyörät, joilla `maintenance_sum` < 0, sekä niiden loppulunastustilaukset
(`custrecord_pl_amount_total`, `custrecord_pl_status`). Päätettävät:
- Perutaanko tai päivitetäänkö avoimet linkit?
- Palautetaanko jo maksetut summat kokonaan tai osittain?
- Mikä tapa ja `liab_settled_at` kirjataan? 1480 kirjoittaa 1.11. kaikille tavan 1, jos tapaa ei ole.

**Lista ajettu 1.11.2026 klo 00:35 (Claude).** Kysely palautti **18** pyörää (ADR sanoi 17; mukana ovat myös B039455 ja B044413, joilla ei ole
Paylink-tilausta lainkaan). `hyvitys` alla on ADR 0014 k. 24:n kaava `|maintenance_sum| × 1,255` — **laskettu, ei luettu linkin hinnasta**.

*Maksetut (`completed`) — rahat ovat tulleet:*

| Pyörä | Maksettu | Hyvitys (laskettu) | Olisi pitänyt olla | Tapa nyt | `paid_at` |
|---|---|---|---|---|---|
| B042911 | 104 € | 600,00 € | **0 €** | — | 16.10. |
| B042274 | 193 € | 408,00 € | **0 €** | — | 27.10. |
| B043983 | 156 € | 200,00 € | **0 €** | — | 16.10. |
| B041708 | 148 € | 480,00 € | **0 €** | 1 | 22.09. |
| B042371 | 187 € | 64,01 € | 122,99 € | 1 | 29.09. |
| B038280 | 77 € | 22,50 € | 54,50 € | — | 07.10. |

Yhteensä maksettu **865 €**, josta liikaa noin **801 €** (4 pyörää olisi ollut maksuttomia).

*Avoimet linkit (`pending`) — maksua ei ole tullut:*

| Pyörä | Linkki | Hyvitys (laskettu) | Olisi pitänyt olla |
|---|---|---|---|
| B045711 | 151 € | 688,00 € | **0 €** |
| B041510 | 113 € | 360,00 € | **0 €** |
| B041485 | 102 € | 324,00 € | **0 €** |
| B044462 | 150 € | 244,00 € | **0 €** |
| B038907 | 20 € | 188,00 € | **0 €** |
| B039834 | 34 € | 144,00 € | **0 €** |
| B044369 | 198 € | 111,00 € | 87,00 € |
| B038829 | 139 € | 95,30 € | 43,70 € |
| B041402 | 203 € | 2,62 € | 200,38 € |
| B038330 | 153 € | 2,00 € | 151,00 € |

Avoinna yhteensä **1 263 €**, josta 6 linkkiä pitäisi olla kokonaan maksuttomia. *Ilman linkkiä:* B039455 (tapa 5) ja B044413 (tapa 1).

**Kiireellisyys:** 1480 kirjoittaa yössä 1.11. tavan 1 niille 12:lle, joilla tapaa ei ole, ja merkitsee pyörän lunastetuksi. Se ei estä
hyvitystä eikä linkin perumista, mutta rekisteri näyttää sen jälkeen asian hoidetuksi. Avoimet linkit kannattaa perua tai nollata ensin.

1479 ei käsittele näitä pyöriä, koska niillä on `link_sent` = T.
~~**Valmis kun** päätös on kirjattu ja tarvittavat CSV:t on ajettu.~~ **Valmis 1.11.2026:** päätös kirjattu, CSV:itä ei tarvita.

### [x] T85 — ic-calculators: hankitun OOMI-pyörän poisto alkaa IC-kaupan päivästä — **tehty ja todennettu 29.10.2026**

Löydös [`findings/2026-10-29-ic-lunastushinta-oomi-ei-fam.md`](findings/2026-10-29-ic-lunastushinta-oomi-ei-fam.md),
työohje [`docs/ic-calculators-oomi-poistoaika-tyoohje.md`](docs/ic-calculators-oomi-poistoaika-tyoohje.md).
**Taloustiimin vahvistus 29.10.2026:** OOMI-pyörillä, joilla on `ic_sale_dt`, poisto alkaa IC-kaupan päivästä.
Nykyinen koodi siirtää poiston alun `subsc_start_date`:en ja käyttää koko alkuperäistä vuokrakautta, jolloin
IC-kauppahinnan sisällä jo oleva poisto lasketaan toiseen kertaan. Vaikutus: **240 kesken kauden lunastettua
OOMI-pyörää**, joista 110 alihinnoiteltu (46 468,77 €) ja 21 ylihinnoiteltu (−1 467,56 €).

- [x] **Tehty 29.10.2026** — koodimuutos + jest-testit `netsuite-ic-calculators`-repossa (työohje § 2–4).
  `monthsInclusive`, `isAcquiredOomiLease`, `priceAcquiredOomiLease` + haara `processRecord`:ssa ennen
  `resolveTermEndDate`:ä; MR:ään `orderType` ja tarkat lokiselitteet; 24 uutta testiä. **121/121 läpi**
  (97 vanhaa muuttumattomina, 0 poistettua riviä kirjastosta ja testeistä). Myös repon oma README ja
  `docs/open-follow-ups.md` päivitetty (avoin kysymys → ratkaistu). **Muutokset työpuussa, ei commitoitu.**
- [x] **Tuotannossa ja todennettu 29.10.2026** — molemmat tiedostot File Cabinetiin, pilottiajo B037696:lla
  (`scriptnote` 1430, 29.10. 08:15, `Success: 1 | Errors: 0`). Loki täsmää odotukseen kenttä kentältä:
  hinta **1 137,62 €**, `rentMonths` **22** (vaikka `originalRentMonths` 52 — kenttä ei vuoda laskentaan),
  `periodsElapsed` 6, `unbilledMonths` 16, `amortizationStartDate` 01.05.2026 / `acquisition date (default)`,
  `subscriptionEndDate` 01.02.2028, `rateSource` `finance override` (korkoa ei kirjoitettu uudelleen).
  Vertailukohta samasta lokista: **B046472** ajettiin 28.10. vanhalla koodilla (`original subscription start`
  24.01.2023, `rentMonths` 60, hinta 559,63 €) — sama pyörätyyppi, ennen/jälkeen-pari.
- [x] **Ajettu ja todennettu 29.10.2026** — import
  [`imports/2026-10-29-ic-hinnan-tyhjennys-oomi/`](imports/2026-10-29-ic-hinnan-tyhjennys-oomi/README.md)
  tyhjensi `ic_redemption_pr`:n 103 pyörältä kahdessa erässä (pilotti 1 + loput 102), ja skripti laski ne uudelleen:
  `Success: 1 | Errors: 0` klo 08:15 ja **`Success: 102 | Errors: 0`** klo 08:24. Kaikki 103 hinnoiteltu,
  **0 kpl `-1`**, hintojen summa **109 150,45 €** = generaattorin laskema odotussumma sentilleen.
  `done = T` -ryhmän 137 hintaa koskemattomia (summa 128 994,81 €), ja jono on nyt tyhjä.
  **§ 6 hyväksymiskriteeri täyttyi: `done = F` → 103 pyörää, ero 0,00 €.**
- [ ] Taloustiimille: `done = T` -ryhmän 28 poikkeavaa pyörää (21 yli-, 7 alihinnoiteltua) — oikaisu on talouden päätös.
- [ ] Avoimet erikseen: B044311:n jäännösarvo (193,70 vs 392,83) ja jäännösarvon varasääntö 5 % vs 1 % (B046521).

**Valmis kun** työohjeen § 6 tarkistuskysely antaa `done = F` -riville eron 0,00 € ja 103 pyörää.

---

### [x] T86 — ic-calculators: sama poistovirhe myös FAM-omaisuuserällisillä hankituilla OOMI-pyörillä — **tehty ja todennettu 30.10.2026**

Löydös [`findings/2026-10-30-ic-lunastushinta-oomi-fam-hankinta.md`](findings/2026-10-30-ic-lunastushinta-oomi-fam-hankinta.md).
**T85:n haaran ehto rajattiin pyöriin joilla ei ole FAM-omaisuuserää, ja rajaus oli väärä.** Sama
kaksoispoisto esiintyy FAM-pyörillä, joilla hankinta (`custrecord_assetdeprstartdate`) on myöhemmin
kuin `subsc_start`: `netCost` ja `leaseStartDate` tulevat oikein FAM:ista, mutta
`resolveTermEndDate`:n `null` siirtää poiston alun silti `subsc_start`iin ja jättää `rentMonths`:in
alkuperäiseksi. Todennettu B041395:llä — tallennettu 1 507,63 € toistuu kirjastolla sentilleen,
oikea **1 881,48 €** (tuoteomistajan vahvistus 30.10.2026). **Vaikutus: 20 pyörää**, joista
`done = F` **12 kpl / 4 337,29 €** ja `done = T` 8 kpl / −138,58 €.

- [x] **Tehty 30.10.2026** — koodimuutos + testit. Predikaatti `isOomiLeaseAcquiredMidContract(row, leaseStartDate)`:
  tilaustyyppi 3 ja hankintapäivä (FAM:in poiston alku, muuten `ic_sale_dt`) myöhemmin kuin `subsc_start`.
  `priceAcquiredOomiLease` ei muuttunut. **128/128 testiä läpi** (121 → 128, 0 rikkoutunutta).
  Regressio ajettu myös tuotantodatalla: 10 pyörää, **7/7 eilen korjattua ennallaan** ja **3/3 FAM-pyörää oikein**.
- [x] **Tuotannossa ja todennettu 30.10.2026** — tiedostot File Cabinetiin, ajo B041395:llä.
  `scriptnote` 1430: hinta **1 881,48 €**, `netCost` 2 143,33 (**FAM**), `rentMonths` **43** (vaikka
  `originalRentMonths` 56), `periodsElapsed` 6, `unbilledMonths` 37, `amortizationStartDate` 01.05.2026
  / `acquisition date (default)` — ei siirretty, `rateSource` `finance override`.
- [x] **Import tehty 30.10.2026** — 3 pyörää (`ic_redemption_dt` = 31.10.2026), yht. 1 015,02 €:
  B039621 **1 833,63 €**, B041395 **1 881,48 €**, B042663 **1 799,50 €**. Kaikki täsmäävät.
  **T85:n regressio todennettu:** § 6 -kysely `done = F` → ero **0,00 €**. Lukumäärä kasvoi 103 → **107**,
  koska neljä pyörää (B037979, B039442, B039455, B040844) sai lunastuspäivän yöllä 30.10. klo 00:36 ja
  hinnoiteltiin oikein jo julkaistulla T85-korjauksella — ei regressio.
- [x] **Import `03-loput-8.csv` ajettu ja todennettu 30.10.2026** — tuoteomistajan päätös 30.10.2026:
  korjataan kaikki `done = F` -pyörät, joiden hinta on väärin. 8 pyörää, **3 322,27 €**,
  `SUM(internal_id)` 342 743. Jono poimi täsmälleen nämä 8 (tarkistussumma täsmäsi, `done ≠ F` 0 kpl),
  ajo `Success: 8 | Errors: 0` (loki 30.10. 02:51). **8/8 hintaa täsmää sentilleen** ennalta ajettuihin:
  B038940 1 931,48 · B040697 2 196,04 · B041336 1 818,48 · B042269 1 822,84 · B043704 1 577,75 ·
  B043876 1 818,21 · B045671 2 092,55 · B046250 1 932,30. Korko (0,075) ja `done`-lippu säilyivät.
  Kaksi riviä (B041336, B043704) on lunastuspäivältään 30.11.2026 eli vielä laskuttamatta — niiden
  osalta korjaus **esti** virheen eikä oikaissut sitä.
- [x] **Loppukatselmus 30.10.2026** — jono tyhjä (0 riviä). T85:n § 6 -kysely: `done = F` → **107 / 0,00 €**,
  `done = T` ennallaan 137 / 1 926,64 €. FAM-kohortin vastaava kysely (tilaustyyppi 3, poiston alku
  myöhemmin kuin `subsc_start`): `done = F` → **12 / 0,00 €**, ei yhtään poikkeavaa; `done = T` →
  8 / −138,58 € (4 poikkeavaa, koskematta tarkoituksella).
- [ ] Taloustiimille: `done = T` -ryhmän 4 poikkeavaa pyörää (−138,58 €) — hintakenttää ei saa tyhjentää.
- [x] **Tehty 30.10.2026** — työohjeen [`docs/ic-calculators-oomi-poistoaika-tyoohje.md`](docs/ic-calculators-oomi-poistoaika-tyoohje.md)
  § 7:ään lisätty korjausmerkintä: väite "FAM-pyörät eivät tarvitse korjausta" oli väärä, ja
  menetelmävirhe (rajaus korjauksen ehdolla eikä oireella) on kirjattu.

**Valmis kun** `done = F` -joukossa ei ole yhtään väärin hinnoiteltua pyörää — **täyttyi 30.10.2026**
(ei-FAM 107 / 0,00 €, FAM 12 / 0,00 €). Avoimeksi jää vain `done = T` -ryhmän taloustiimin päätös.

---

## Päätettävät (tuoteomistaja)

Kirjattu 25.09.2026 ADR 0010 -session jälkeen. Kun päätös on tehty, kirjaa se tähän päivän kanssa,
vie se [ADR 0010](docs/adr/0010-keskenkauden-lunastus.md):een ja päivitä riippuva tehtävä.

### [x] P1 — D9: 15 Fleet-päättynyttä Active-pyörää ilman selvitystapaa — **päätetty 25.09.2026**

> **Päätös:** ilman CR:ää ei ole todistetta, joten pyörät raportoidaan Active-tilaisina. Jos päätös
> osoittautuu vääräksi, lokakuussa tehdään CR oikealle päivälle. Tekninen riski korjataan: T1c tyhjentää
> Fleet-päivän, T8 ei kopioi sitä, ja B044271 (päättyi 05.09.) kuuluu S4b:hen.

Pyörien `oomi_exceptional_end_date` on mennyt (13 pyörää 31.05.–31.08.2026, kaksi 30.09.2026),
mutta selvitystapa puuttuu. Sweep ei siksi käännä niitä, eikä mikään automaatio käsittele niitä.
S4 rajasi ne pois. Pyörät luetellaan [ADR 0010](docs/adr/0010-keskenkauden-lunastus.md):n kohdassa
*Avoin päätös*. B038492:n tilaustyyppi on tyhjä.

- (a) OOMI:n kauden lopun käsittely ([ADR 0009](docs/adr/0009-kauden-lopun-lunastus.md) kohta 6):
  tapa 1 ja `liab_settled_at` = tunnistuspäivä CSV:llä, kuten S4
- (b) Fleetin päättyminen on keskenkauden lunastus, jolloin jokaiselle tehdään CR yksitellen

**Riippuvuus:** T12. Pyörät ovat jumissa siihen asti, ja laskutus ja raportointi jatkuvat.

### [x] P2 — Neljä CR:ää, joiden `cr_created_date` on aiempi kuin CR:n todellinen luontihetki — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** Todennettu: neljän pyörän CR:t on luotu **kopioimalla vanha CR**, ja kopio sai mukaansa lähteen `cr_created_date`:n ja nimen. Esimerkki: B012845:n CR 4545 (luotu 20.7.) on nimeltään `M56690950044 - 2C`, joka on B030338:n CR 3830:n (integraatio 15.6.) nimi. B040467–B040469 saivat päivän 25.2. integraation erästä. **Päätös:** korjataan CR:n `cr_created_date` todelliseksi luontipäiväksi (20.7./24.7.) ja B012845:n CR:ien nimet, ja `decided_at` seuraa korjattua päivää T7:ssä. Import: `imports/2026-10-09-p2-cr-luontipaivat/`. Ajetaan ennen T7:ää.

> [!NOTE]
> **Tilanne 9.10.2026:** `cr_created_date`-arvot ovat ennallaan (25.02.2026 ×3, 15.06.). T7 odottaa tätä.

B040467, B040468 ja B040469 kantavat päivää 25.02.2026, vaikka CR:t on luotu 20.–24.07.2026.
B012845:n päivä on 15.06.2026, mutta CR on luotu 20.07.2026. Kenttä on ilmeisesti asetettu käsin.
T7:n CSV kirjoittaa sääntöjen mukaan näiden päivien pohjalta taannehtivan `decided_at`:n.
Rivit on lueteltu [importin README:ssä](imports/2026-09-25-decided-at-historia/README.md).

- (a) Taannehtiva päivä kelpaa, eli CR:n kenttä on päätöspäivän lähde
- (b) Rivit poistetaan CSV:stä, ja päivä selvitetään erikseen

**Riippuvuus:** T7 odottaa tätä, tai nämä neljä riviä poistetaan ennen importtia.

### [x] P3 — Staria-hyvitysskripti pois ajastuksesta nyt vai lokakuussa — **tehty 9.10.2026**

> [!NOTE]
> **Tulos 9.10.2026:** Staria-skripti on otettu pois ajastuksesta 9.10. (ks. T9).

`customdeploy_sta_mr_mid_life_redemption` on *Scheduled* ja ajaa kahden tunnin välein. Se tekee
hyvityslaskun, jos joku asettaa `custrecord_sta_redemption_date`:n, eikä se osaa tehdä hyvityksiä
oikein. B031217:llä on käsittelemätön päivä 30.11.2025, jota ajo ei tähän asti ole ottanut
käsittelyyn.

- (a) Poisto heti. Riski katoaa, eikä poistolla ole tunnettuja haittoja
- (b) Lokakuussa, kuten T9 nyt sanoo

**Riippuvuus:** T9 siirtyy nykyhetkeen, jos valitaan (a).

---

## Pyöräkohtaiset päätökset (löydetty 28.09.2026)

Agenttien tilannekatsauksessa 28.09. löytyneet yksittäiset pyörät, joista tarvitaan päätös. Yli viiden
pyörän ryhmät eivät ole tässä (ne ovat T3:n muistiinpanossa ja listoissa [`findings/2026-09-28-tilannekatsaus/`](findings/2026-09-28-tilannekatsaus/)). Käy läpi
yksitellen: kirjaa päätös ja päivä riville ja vie se tarvittaessa CSV:hen tai CR:ksi. Kaikki luvut
todennettu NetSuitessa 28.09., syyt ovat päätelmiä ellei toisin sanota.

**Kiireelliset (ennen 29.–30.09.)**

- [x] **B044271** — *korjaantunut 9.10.2026: `exceptional_end_date` on tyhjä, status 2 / tapa 1, `paid_at` 1.10.* — `exceptional_end_date` 31.07.2026 yhä paikallaan, vaikka T1c:n piti tyhjentää se.
  `oomi_exceptional_end_date` on tyhjä. Estää pyörän osumisen S4b-poimintaan. Päätä: tyhjennys ennen T1b:tä.
- [x] **B041564** — *korjaantunut 9.10.2026: status 2 / tapa 1, `paid_at` 26.09., IC 30.09.* — S4b:n CSV:ssä, mutta kääntyi jo status 2 / tapa 1 maksun kautta. Poista rivi
  CSV:stä ennen T1b:tä ja tarkista, että maksureitin arvot ovat oikein. Selvitä samalla, mikä on toinen
  puuttuva rivi (poiminta 76, CSV 78).
- [x] **B003280** — *korjaantunut 9.10.2026: status 2 / tapa 1, `liab_settled_at` = `paid_at` 14.09., IC 30.09.* — status 1, Paylink completed 14.09., `paid_at`/tapa tyhjä, päättyy 30.09., tyypin 7
  CR:t 4743/6453. Ilman S1c:tä ennen 1.10. jälkiveloitus pidentää kuukaudella. Lisää S1c:hen (T4)?
- [x] **B003403** — *korjaantunut 9.10.2026: status 2 / tapa 1, `liab_settled_at` = `paid_at` 17.09., IC 30.09.* — sama kuin yllä: Paylink 17.09., päättyy 30.09., tyypin 7 CR:t 4745/6454.

**Status ja selvitystapa ristiriidassa**

- [x] **B045304** — *päätetty 9.10.2026: tapa 7 (vakuutustapaus), CSV `imports/2026-10-09-pyorapaatokset/`.* — — status 2 (25.09.), tapa 8 `historical_unknown`, `liab_settled_at` 31.07. D9-pyörä ja
  T1c:n testirivi: P1:n mukaan piti jäädä Active-tilaan. Palautetaanko, vai onko tapa 1 oikein?
  **Selvitetty 30.09. (käyttäjä): Fleet-raportin vakuutustapaus.** Pyörän olisi pitänyt päättyä
  31.07.2026. Korvaava pyörä on **B046829**, jonka sopimus alkoi takautuvasti 01.08.2026 (NetSuite:
  status 1, OOMI, alku 01.08.2026, luotu 17.09.2026). Status 2 ja päättyminen 31.07. ovat siis oikein, eikä
  P1:n "jää Activeksi" koske tätä pyörää. **Auki:** tapa 8 on varattu historiatiedoille (ADR 0006). Kirjaston
  mukaan vakuutustapaus on todennäköisesti tapa 7 `bike_stolen_or_destroyed`, mutta se on vahvistettava.
  IC-päivä on tyhjä (T5), ja sääntö antaa 31.07.2026.
- [x] **B017530** — **testipyörä (käyttäjä 30.09.).** Status 2, tapa 8, päättynyt 31.01.2025. Jätetään pois
  kaikista CSV-importeista ja mittareista. Sen lokakuun Warning-rivi on testiaineistoa
  ([kuukausiajon suunnitelma](docs/kuukausiajo-2026-10-suunnitelma.md)).
- [x] **B046675** — *päätetty 9.10.2026: tapa 1 ja `liab_settled_at` päättymiskuussa (ADR 0009 OOMI), CSV.* — — OOMI, status 2 (02.09.), tapa 8, `liab_settled_at` tyhjä, päättynyt 31.08.
  Tapa 1 + tunnistuspäivä (§ 9 OOMI) vai jätetäänkö ennalleen?
- [x] **B036124** — *päätetty 9.10.2026: **palautettu**: tapa 5, status 3 säilyy, CSV.* — — status 3 (Returned), mutta tapa 1 (lunastus maksettu). Kumpi on oikein?
- [x] **B037996** — *päätetty 9.10.2026: CR `2D` → tapa 5, status 3 säilyy, CSV.* — — *9.10.2026: IC-päivä 31.08. on korjattu; tyypin 2 CR 7012 Done 1.10. viittaa keskenkauden lunastukseen.* — sama kuin yllä, lisäksi IC-päivä puuttuu (T2-joukossa).
- [x] **B045683** — *päätetty 9.10.2026: CR `2D` → tapa 5, status 3 säilyy, CSV.* — — sama kuin yllä.
- [x] **B021682** — *päätetty 9.10.2026: kauden lopun lunastus (maksettu etukäteen), ei toimenpiteitä. 2.0 korjaa IC-päivän päättymiskuuhun.* — — *9.10.2026: nyt status 2; avoinna: IC 31.08. vai lokakuu, ja kauden loppu vai keskenkauden lunastus.* — status 1, mutta IC-päivä/-done asetettu. Tapa 1, `liab_settled_at` = `paid_at` 01.08.,
  päättyy 31.10.2026, ei tyypin 2/10 CR:ää. Keskenkauden lunastus ilman CR:ää vai kauden loppu?
- [x] **B023888** — *päätetty 9.10.2026: peruutus-CR 4692 → **Cancelled** (lunastus pysyy), CSV.* — — *9.10.2026: CR 4692 (tyyppi 10) yhä Pending.* — status 2, tapa 1, tyypin 10 CR Pending 28.07. alkaen (> 30 pv). Käsittely vai peruutus?

**Tapa 1 ennen päättymiskuuta (vanha osa A)**

- [x] **B039230** — *päätetty 9.10.2026: kauden lopun lunastus (maksettu 27.9., päättyy 11/2026), ei toimenpiteitä.* — — tapa 1 kirjattu 28.09. ilman `liab_settled_at`:ia, ei CR:ää. Luokittele Q3:n tapaan:
  keskenkauden (CR lokakuussa) vai kauden loppu?
- [x] **B039648** — *päätetty 9.10.2026: kauden lopun lunastus, ei toimenpiteitä.* — — sama kuin yllä.
- [x] **B040641** — *päätetty 9.10.2026: kauden lopun lunastus, ei toimenpiteitä.* — — sama kuin yllä.
- [x] **B005039** — *korjaantunut 9.10.2026: tyypin 2 CR 6806 Done 25.09., status 2 / tapa 1.* — oli 25.09. sallitun poikkeaman listalla (Q3, keskenkauden), mutta ei enää K1-kyselyssä
  28.09. Mikä muuttui (CR, tapa tyhjennetty, päättymispäivä)?

**Keskenkauden maksu ilman CR:ää, `paid_at` tyhjä**

- [x] **B024380** — *korjaantunut 9.10.2026: CR:t 7010 (tyyppi 2) ja 7011 (tyyppi 11) Done 1.10., status 2 / tapa 1.* — Paylink 14.09., päättyy 30.06.2028. Vanha osa A voi kirjoittaa tavan 1 30.09. asti.
  Lisätäänkö T10:een (CR käsin lokakuussa)?
- [x] **B036379** — *päätetty 9.10.2026: siirretty T10:een (CR käsin).* — — sama kuin yllä, päättyy 30.09.2027.

**Jälkiveloituksen kattavuus (K2, approksimaatio)**

- [x] **B029420** — *päätetty 22.10.2026: laskuja ei hyvitetä, ellei asiakas pyydä.* Pyörä on päättynyt tavalla 2 (status 2, `subsc_end_date` 31.10.2026, IC 31.10.2026). — maksetut tyypin 7 laskut 185,20 € netto ≥ lunastushinta 110 €, päättyy 30.09.
  Päättyykö lunastettuna (tapa 2)?
- [x] **B031624** — *korjaantunut 9.10.2026: maksu tuli 1.10., status 2 / tapa 1.* — 185,20 € ≥ 100 €, päättyy 31.10.2026. Sama kysymys.
- [x] **B046508** — *suljettu 4.12.2026: hinta 0 on aito.* — lunastushinta 0, ehto täyttyy tyhjänä. Onko hinta oikeasti 0 vai puuttuuko se?
  Sopimuksen lunastushintataulukko (käyttäjä, kuvakaappaus 4.12.): "0kk: 0". Todennettu SuiteQL:llä 4.12.: status Redeemed, tapa 4
  (`redemption_down_payment`), `settled_at`/`decided_at` 1.10.2026, `paid_at` tyhjä (oikein), `end_redemption_price` 0; CR:t vain 6513 ja 6972
  (jälkiveloitus 9 ja 10/2026, Done); sopimusrivit 79302/79303 Closed ja passiiviset 31.8.2026; Storian laskut INVGBF1043392 ja 1043523
  (2 × 120 €) Paid In Full, ei purettu (T33:n päätös 9.10.); ei Paylink-tilausta; RI-rivit Active 1.10. ja 1.11., ei joulukuun riviä.
  Jälkiveloituskuukaudet raportoitiin kuukauden viiveellä (T115:n kuvio), lukumäärä täsmää laskutukseen (2 = 2).

**Status tyhjä, sopimus alkanut**

- [x] **B004339** — *päätetty 9.10.2026: linkkien tarkistus ja inaktivointi (käyttäjä).* — — `custrecord_sta_bike_status` tyhjä. Mikä status kuuluu asettaa?
- [x] **B046739** — *päätetty 9.10.2026: T19: inaktivoidaan.* — — sama.
- [x] **B046740** — *päätetty 9.10.2026: T19: inaktivoidaan.* — — sama.
- [x] **B046741** — *päätetty 9.10.2026: linkkien tarkistus ja inaktivointi (käyttäjä).* — — sama.
- [x] **B046830** — *päätetty 9.10.2026: T19: inaktivoidaan.* — — sama.

**CR-jono**

- [x] **B028437** — *korjaantunut 9.10.2026: CR 6834 (tyyppi 7) Done 29.09.* — CR 6834 (tyyppi 7) Needs Review, luotu 28.09. Selvitä syy ennen 1.10. jälkiveloitusajoa.

## Auki, ei päivää

- **[Päätetty 9.10.2026: `redemption_date` tyhjennetään (CSV `imports/2026-10-09-pyorapaatokset/03-…`), hyvitys −116,22 € jää asiakkaalle]** **B023403 (löydetty 3.10., [löydös](findings/2026-10-03-maksulinkki-ylimaaraiset-viestit.md)):** `custrecord_sta_redemption_date` 27.11.2025 ja hyvitys CRMGBF0000552
  (−116,22 €). Pyörällä ei ole tyypin 2 CR:ää, laskutus jatkui, ja loppulunastus maksettiin 1.10. Selvitä, miksi Staria-kenttä on asetettu (CLAUDE.md:n kahden kirjoittajan varoitus).
- **[9.10.2026: siirretty T61:een]** **Jälkiveloitusketju kirjoitetaan uudelleen maksulinkin kanssa symmetriseksi (tuoteomistaja 2.10.).** *"Jos lunastushinta on 0 €,
  silloin ei tarvitse pidentää mitään."* Repon `netsuite-subscription-extension` skripti (tarkennettu 2.10.) luodaan kokonaan uudelleen, niin että se tukee maksulinkin
  (`netstuite-send-end-redemption-payment-link`) tarkoitusta. Molempien on luettava samat säännöt: hinta − huoltohyvitys (summasta), tapa
  asetettu = ei pidennystä, hinta 0 = ei pidennystä, ja kattavuus M1. Lähtökohta: [käsittelyloki](findings/2026-10-02-maksulinkki-kasittelyloki.md)
  R5–R6 ja B046508 (ainoa nykyinen tapaus).

- **[4.12.2026: valmis. V7 juurisyy todennettu Fleet-raporteista ja ryhmä A 206/206 SuiteQL:llä; V8 B039531/B043001 eivät kuulu tähän (CR:t 5997 ja 6840). Tulokset alihankkeen TASKS.md:ssä.]** **[9.10.2026: V1–V6 tehty (käyttäjä vahvisti korjatut syys- ja lokakuun palkka-CSV:t). V7–V8 ovat auki]** **Alihanke: OOMI-vuokrahintojen korjaus** (aloitettu 1.10.2026, [`projects/2026-10-oomi-vuokrahinnat/`](projects/2026-10-oomi-vuokrahinnat/README.md)).
  46 pyörän sopimusrivien hinnat väärin (Fleet tuplaraportoi sopimukset), syys- ja lokakuun RI-rivit väärillä hinnoilla,
  osavuokrat laskettava. Tehtävät V1–V8 alihankkeen omassa TASKS.md:ssä. **Kiire: V6 ennen lokakuun palkka-CSV:tä.**
- ~~**D1** (taloustiimi): IC-päivä IC-myymättömille lunastetuille pyörille?~~ **Ratkaistu 6.10.2026
  ([ADR 0011](docs/adr/0011-ic-paiva-velvoitteista.md)):** kyllä, IC-myynti ei ole ehto. Laskuri antaa `-1`, ja taloustiimi päättää.
- **[9.10.2026: koodissa (vaihe 4), todennetaan 1480:n ensimmäisessä live-ajossa]** **Vaatimus status-sync 2.0:lle (käyttäjä 30.09.):** skriptin on huolehdittava, että
  `custrecord_gbb_ic_redemption_dt` on **aina täytetty, kun vastuut on hoidettu**. Kirjattu
  [suunnitelmaan](docs/status-sync-2-tasmaytysajo.md#vaihe-3--ic-lista) (D7). Tarkennettavat: ehto on
  "vastuut hoidettu" eikä "status 2/3", ja kirjasto pitää tapaa 8 hoidettuna. Silloin 280 T5:n
  tavan 8 OOMI-pyörää saisivat IC-päivän automaattisesti. **Ratkaistu 6.10.2026 (ADR 0011):** ehto on velvoitteet
  hoidettu, ja tapa 8 on mukana.
- **[9.10.2026: siirretty raportointiskriptille, ADR 0015 k. 1, seuranta T51]** **Vaatimukset S1–S3** (status-sync 2.0, [ADR 0010](docs/adr/0010-keskenkauden-lunastus.md)): Needs Review -jono, maksu ilman CR:ää, tyyppi 10 yli 30 pv.
- **[Vahvistettu 9.10.2026, T34: K2-rajaus viedään extension 2.0:aan, 1479:ään (T43) ja status-sync 2.0:aan (T54)]** **Ehdotus K2:lle (29.09., vahvistettava):** jälkiveloituksen kattavuuteen (ADR 0009 kohta 5)
  lasketaan vain laskurivit, joiden kausi on alkuperäisen loppupäivän (`subsc_org_end_date`) jälkeen.
  Esimerkki B016555: tyypin 7 CR-6107 laskutti kuukaudet 5–8/2026, jotka kuuluivat vielä
  sopimuskauteen. Ilman rajausta kattavuus olisi täyttynyt väärin (274,89 ≥ 84).
- **[Toteutettu, 9.10.2026: 2.0 lukee vain `subsc_end_date`:a, ADR 0015 k. 3]** **Vaatimus K3:lle ja status-sync 2.0:lle (25.09.):** OOMI-haara ei saa lukea
  `oomi_exceptional_end_date`:a. Päättymisajankohta on `subsc_end_date` (ADR 0010 kohta 8, D9). Jos
  2.0 otetaan käyttöön ennen T11:tä, sen on luettava `subsc_end_date` suoraan.
- **[9.10.2026: K1 = T11 (cr-scripts-kirjasto, ennen 1.11.), K2 = K2-rajaus (T34), K3 toteutettu (2.0 lukee vain `subsc_end_date`:a)]** **K1–K3** (status-sync 2.0): maksuvaiheen kuukausiehto, jälkiveloituksen kattavuus ja OOMI-haara
  ([ADR 0009](docs/adr/0009-kauden-lopun-lunastus.md)). Nämä toteutetaan omistavassa repossa, ei
  täällä.


---

## T51 — arkistoitu 10.11.2026

> [!NOTE]
> **Päätetty valmiiksi 10.11.2026 (käyttäjä):** raportointi on liiketoimintapäätöksellä poikkeamatyökalu cf-gbb-toolsin netsuite-reporting-välilehdellä. Erillistä lähetettävää tai tutkittavaa raporttia (digesti, sähköposti, SuiteScript) ei haluta. Määrittely pysyy `docs/poikkeamaraportointi-vaatimukset.md`:ssä, toteutus T100:ssa, T69:ssä ja T106:ssa. Alla alkuperäinen lohko.

### [x] T51 — Lunastusten raportointiskriptin määrittely

> [!NOTE]
> **9.10.2026:** Tuoteomistaja: raportointi toteutetaan **cf-gbb-tools-näkymänä** (sisäiset työkalut, live-data SuiteQL:llä, Cloudflare Access). Ei sähköpostidigestiä eikä SuiteScriptiä. Vaatimukset ovat edelleen `docs/poikkeamaraportointi-vaatimukset.md`:ssä.

Erillinen skripti raportoi kaiken lunastuksiin liittyvän (ADR 0014 k. 18). Se korvaa 1479:n digestin. **Syötteenä on rekisterin
ja muiden tietueiden tila, ei skriptien loki** (tuoteomistaja 7.10.), ja se voi sisältää T46:n. Ei määritelty: omistava repo, kanavat ja rytmi.

**Lisävaatimukset 9.10. (T61, extension 2.0):** raportin on listattava (1) Active-tilaiset ei-OOMI-pyörät, joiden sopimus on päättynyt ja joille ei ole lähetetty
maksulinkkiä eikä ole jälkiveloitusketjua (lokakuussa 16 pyörää), ja (2) pyörät, joiden lunastushinta on 0 € mutta tapaa 4 ei ole kirjattu.
Extension ohittaa molemmat ryhmät, ja ne jäävät ihmisen ratkaistaviksi.
Vaatimukset tähän mennessä: (1) Active, ei OOMI, sopimus päättynyt, ei linkkiä, ei tapaa eikä jälkiveloitusta (ADR 0014 k. 17b; 7.10. neljä pyörää, kaikki keskenkauden lunastuksia: B023198, B024587, B024908, B020053). (2) Jälkiveloituspyörät, joilla ei ole lainkaan loppulunastustilausta (7.10. 14 pyörää, ks. T53).
(3) Status-sync 2.0:n jättämät ryhmät R1–R13 ja keskenkauden S1–S5: [`docs/poikkeamaraportointi-vaatimukset.md`](docs/poikkeamaraportointi-vaatimukset.md) ([ADR 0015](docs/adr/0015-status-sync-2-tarkennukset.md) k. 1).
**Valmis kun** määrittely on hyväksytty.

> [!NOTE]
> **9.10.2026, grilling-istunto:** T51 laajennettu kaikille toimialueille (poikkeamaraportointi). Sisältö on kanavasta riippumaton,
> ja sama sisältö toimii sekä cf-gbb-tools-näkymänä että sähköpostina (korvaa 9.10. aamun linjauksen *ei sähköpostia*). Raportti
> vain ilmoittaa, ei korjaa. Ei omistajia. Periaatteet P1–P14 ja tarkistusluettelon luonnos: `docs/poikkeamaraportointi-vaatimukset.md`.

### [x] T70 — monthly-reportingin sääntödokumentit: ensisijainen lähde on netsuite-manager — **korvattu 4.12.2026**

Alkuperäinen tehtävä (26.10.2026, ADR 0020): lisää `netsuite-monthly-reporting/docs/rules/`-dokumenttien alkuun merkintä *kehityksen aikainen
dokumentti, ensisijainen lähde on netsuite-manager*. **Ei tehty.** Lähtöoletus oli väärä: dokumentteja ylläpidetään koodin mukana (repon
`rule-doc-sync`-agentti, viimeisin kirjaus T115 2.12.2026). Päätös grill-me-istunnossa 4.12.2026 (käyttäjä): `docs/rules` pysyy repon
kehityskanavana, ja jokainen tästä projektista suunniteltu sääntömuutos ja sen testitulos kirjataan sinne. ADR 0020:n Konteksti ja Seuraukset
korjattu samana päivänä, k. 1 ennallaan. Työnkulun tuki: TASKS T134.

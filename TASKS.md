# TASKS — avoimet tehtävät

> [!IMPORTANT]
> **Tämä tiedosto sisältää vain keskeneräiset tehtävät.** Valmiit tehtävät ja päättyneet lokiosiot on
> arkistoitu tiedostoon [`archive/TASKS-valmiit.md`](archive/TASKS-valmiit.md) (tehtävä-ID-hakemisto
> sen alussa). Älä pidä valmista tehtävää täällä: kun tehtävä valmistuu, siirrä koko lohko arkistoon
> samassa istunnossa ja kirjaa sinne päivä ja tulos. Arkistoitu tehtävä on historiaa: tarkista tila
> NetSuitesta, ennen kuin luotat sen tulokseen.
>
> Viimeksi siivottu **9.11.2026** (arkistoitu 86 valmista tehtävää ja kuukausiajon 1.11. lokiosiot).

Päivätyt työtehtävät. Tämä on **tehtävälista**: mitä tehdään ja milloin. Tilannekuva ja mittarit
ovat [`docs/lunastus-tilanne.md`](docs/lunastus-tilanne.md):ssä ja säännöt
[`docs/lunastuksen-kenttasaannot.md`](docs/lunastuksen-kenttasaannot.md):ssä.

Kun tehtävä on tehty: merkitse `[x]`, kirjaa päivä ja tulos, päivitä tilannedokumentti ja siirrä lohko
arkistoon.

## Yhteenveto

| Tehtävä | Aihe |
|---|---|
| T95 | `cr_bike_register_apply` kirjoittaa `custrecord_gbb_employer_lease_start` (cr-scripts, erillinen istunto) |
| T96 | raportointi lukee kentän: `COALESCE(employer_lease_start, subsc_start_date)` (monthly-reporting, erillinen istunto) |
| T97 | kertatäydennys: 477 pyörää (tyyppi 1) + 16 pyörää (tyyppi 6) |
| T100 | Warning-rivien ennakointi netsuite-reporting-välilehdelle (RI3, RI4, SR3) |
| T101 | Todenna Serres-siirtopaketin hintakorjaus tuotannossa |
| T134 | `sibling-change.js`: monthly-reportingin `docs/rules`-kirjaus (Pyyntö → Tehty → Testattu), korvaa T70:n |
| T71 | Konsernisiirron klooni päättyy lähderivin loppuun, vartija molempiin siirtokäsittelijöihin (cr-scripts PR #17, tuotannossa 7.12., odottaa SR2:ta ensimmäisen tyypin 9/13 ajon jälkeen) |
| T135 | SR2-tuplat 16 pyörällä (konsernisiirrot 30.10.–30.11.): korjaus käsin, ensimmäinen ennen huhtikuun 2027 laskutusta |
| T136 | 701 ei laskuta 4.12. aktivoituja tilan 2 pidennysrivejä (tarkista seuraavan 701-ajon jälkeen) |
| T137 | Aktiivisen tilan 2 tulevaisuuden rivin lukijat: `findLeaseFee`, ADR 0022 -tarkistukset ja muut |
| T138 | Poista KK2 ja KK4 netsuite-reporting-työkalusta (kauppakirjajonot, ei ajojen oikeellisuutta) |
| T139 | Työnantajasiirron alustuksen käsittelijä, CR-tyyppi 14 (cr-scripts, ADR 0029) |
| T140 | `cr_bike_register_apply`, tyyppi 1: verovapaus F ja käyttäjäkentät CR:ltä myös tyhjinä (cr-scripts, ADR 0029 k. 9, yhdessä T95:n kanssa) |
| T141 | Siirtopäivän raporttiriviparin käyttäjäkentät oikealle työnantajalle (monthly-reporting, ADR 0029 k. 11) |
| T142 | GoByBike #1275 kehittäjälle vasta, kun T139–T141 ovat tuotannossa |
| T143 | Voimaantulossa käyttäjäkentät Hubin rajapinnasta (idea, ADR 0029 tunnettu rajoitus, ei eräpäivää) |
| T144 | Kirjasto: tapa 9 `term_end_unpaid` päättää sopimuksen, ei todista velvoitteita (cr-scripts, ADR 0009 k. 6 b) |
| T145 | 1480: OOMI ilman maksua → tapa 9; maksu vaihtaa 9 → 1; IC-vaihe ohittaa tavan 9 (rss2, ADR 0009 k. 6 b, ADR 0015 k. 12) |
| T146 | lu8 ja ic4: tavan 9 rajaus (cf-gbb-tools) |
| T147 | Kauppakirja: yritysasiakkaan maksama lunastuslasku → ei kauppakirjaa, kaikki pyörät (bill-of-sale, ADR 0013 k. 14) |
| T148 | Joulukuun 51 OOMI-pyörää tapa 1 → 9 CSV:llä, vasta T144–T145:n jälkeen |
| T73 | SR2 käsin jokaisen siirto- tai pakettiCR-ajon jälkeen (kunnes T71 on tuotannossa) |
| T76 | Hyvitys-CR:ien jälkikorjaus: lisäveloitus 92,60 € (CR 6284) ja 5 lisähyvitystä 144,27 € (taloustiimi, Excel 7.12.) |
| T77 | CR 7467 (Notion 1527, pyörä 46553, 7–9/2026): hyvitys käsin |
| T98 | B040064: peruttu 2C jätti rekisterin, sopimusrivit ja raportoinnin eri linjoille |
| T91 | B027115: vuokrarivi päättyi 31.10.2026 ilman jatkoa, hallintamaksu jatkuu |
| T102 | Jälkiveloituksen kaksoislasku: koodi tuotannossa 10.11., jäljellä ajon tarkistus ja `MIN_USAGE`-mittaus, **ennen 10.12.** |
| T103 | status-sync 2.0: lue CR-tila 3 (rss2, erillinen istunto), **ennen 10.12.** |
| T104 | Maksulinkki: lue CR-tila 3 S5:ssä (erillinen istunto), **ennen seuraavaa linkkiajoa** |
| T105 | `handler_konserni_alustus`: tuplajatko-CR, jos tyypin 13 ajo katkeaa (cr-scripts, matala kiire) |
| T106 | cf-gbb-tools: tilaan 3 jäänyt CR ei hälytä eikä näy (erillinen istunto) |
| T107 | netsuite-reporting-työkalusta puuttuu 24 määritellyistä 56 tarkistuksesta (cf-gbb-tools, erillinen istunto, T51:n jatko) |
| P-1.12 | **Kuukausiajoprojekti 1.12.2026** (pidennys → CR → RI → warning → CSV): [`docs/kuukausiajo-2026-12-projekti.md`](docs/kuukausiajo-2026-12-projekti.md), vaihe 0 tänään |
| T108 | Extension 2.0 (1437): ajastus päälle tai päätös siirrosta joulukuulle, **eräpäivä 30.11.** |
| T110 | Kauppakirjat, jotka lähtivät nettohinnalla 5.–11.11.: uusintalähetys vain päätöksellä (146 kpl, ei eräpäivää, päättäjä ei tavoitettavissa) |
| T114 | B036718 (Erik Halttunen): sopimusrivit ja rekisteri tehty käsin 23.11., taloustiimi tekee IC-ketjun ja FAM-erän; sen jälkeen tarkistukset, **ennen 1.12. kuukausiajoa** |
| T83 | cf-gbb-tools: "Huoltohyvitys lunastushinnasta" -kenttä pyörärekisterityökaluun (erillinen istunto, ei takarajaa) |
| T84 | B033466: varkauden lunastus peruttu (pyörä löytyi), seurantapisteet 29.10.–1.11. |
| T115 | Raportointipäivä käsittelykuukaudesta (ADR 0028): tuotannossa 3.12., **todennus 1.1.2027 ajon jälkeen** (H8) |
| T116 | Tyypin 9 CR ilman tyypin 13 alustus-CR:ää → Warning-rivi (lähde selvittämättä), **ennen 1.1.2027** |
| T117 | `cr_pause_plan.js:151`: OOMI-tauko-CR menee Erroriin, kun sopimus päättyy kuun keskellä (cr-scripts), **ennen 1.1.2027** |
| T118 | Tauon hyvitys-CR hyvitti myös hallintamaksun ja kuukauden, joka ei ollut taukoa (cr-scripts), **ennen 1.1.2027** |
| T119 | Hubi päivittää rekisterin työnantajan ilman siirto-CR:ää tai ennen sen voimaantuloa, **ennen 1.1.2027** |
| T120 | Kaksi päättävää CR:ää samalle pyörälle → kaksi Ended-riviä samalle kuulle, **ennen 1.1.2027** |
| T121 | Siirtopaketin Active/New-rivi saa yhä vuokran tynkäriviltä (Hanza 24.11.), T99:n korjaus ei kata (monthly-reporting) |
| T122 | Keskenkauden lunastustilauksen Payment requestilla ei ole pyörälinkkiä (paylink-order-tracking) |
| T123 | Loppulunastuslinkki: kaksi avointa tilausta yhdelle pyörälle / `link_sent` ilman Payment requestia (1479 tai order-tracking) |
| T124 | `ri_update` ei ole uudelleenajettava käsikorjausten jälkeen (monthly-reporting, matala kiire) |
| T125 | Ilmoita Starialle: catch-up-kuukauden hallintamaksu kahdesti Leasingmaksu-ryhmittelyssä (B046864, +15,94 €), **ennen 1.1.2027** |
| T126 | Laskun liitteen pyöristys täsmäämään laskuihin (puolikas sentti ylöspäin, netsuite-invoice-attachment-scripts), **ennen 1.1.2027** |
| T127 | Lunastusmaksupyyntöjen lähetys: vastaanottajan sähköposti haetaan Hubista (tai siirto Trigger.dev:iin) |
| T128 | Kauppakirjojen lähetys: vastaanottajan sähköposti haetaan Hubista (tai siirto Trigger.dev:iin) |
| T129 | Paylink-tilauksiin mukaan aina käyttäjän puhelinnumero |
| T130 | Kauppakirjan omistusoikeuden siirtymispäivä = vuokrakauden päättymistä seuraavan kuun 1. päivä, ei luontipäivä |
| T131 | Huoltohyvityksen kulutus (ADR 0027) takautuvasti: importti tehty ja todennettu 4.12. (96 riviä); jäljellä 1437/1480- ja Hubi-otanta |
| T133 | T131:n yksittäistapaukset R5 (7 pyörää, erillinen istunto) |
| T132 | Paylinkissä poistettu tilaus saa arvon `pl_status = deleted`: tarkistus 5.12. ensimmäisen ajon jälkeen, tarvitaanko CSV-korjausta |
| Dok | lokikellon aikaero dokumenteissa |

---

## Kuukausiajosta 1.12.2026 löytyneet skriptiviat (korjattava ennen 1.1.2027 ajoa)

Lähde kaikille: [`docs/kuukausiajo-2026-12-projekti.md`](docs/kuukausiajo-2026-12-projekti.md). Jokainen alla oleva vika
korjattiin 1.12. käsin CSV-importilla tai jäi auki. Tehtävä kertoo syyn ja seurauksen, ei korjaustapaa: korjaus kulkee
sibling-change-työnkulun kautta (ehdotus → grill → määrittely). *Todennettu* = SuiteQL tai UI 1.12.; *päätelty* = luettu koodista.

### [ ] T115 — Pidennys-CR:n UE kirjoittaa RI-rivin seuraavalle kuulle, kun CR käsitellään kuun 1. päivänä (monthly-reporting)

**Syy (päätelty koodista):** `ue_reporting_item_late_redemption_prolongation.js:191-192` (C3) ja
`ue_reporting_item_maintenance_prolongation.js:111-112` (C4) valitsevat rivin päiväksi aina Done-hetken seuraavan kuun
1. päivän (`nextPeriodStart()`). `ri_creation` käyttää eri sääntöä (päivä < 7 → kuluva kuu, `mr_monthly_reporting_ri_creation.js:212-220`).
Uusi ajojärjestys (pidennys → CR → RI, pysyvä 30.11. alkaen) käsittelee pidennys-CR:t kuun 1. päivänä, joten säännöt osuvat eri kuukausiin.
Sama sääntö on tyypin 1 siirto-UE:ssa (pari seuraavan kuun 1. päivälle).
**Seuraus (todennettu 1.12.):** 332 pidennetyn pyörän huomio ja päättymispäivä syntyivät 1.1.2027-riville, joulukuun rivi ilman niitä.
Korjattiin kolmella importilla (04–06, 243 + 99 + 99 riviä). Ilman korjausta työnantaja näkee joulukuussa vanhan päättymispäivän ilman
selitystä ja tammikuulle syntyy ennenaikainen rivi. Toistuu 1.1.2027 joka pidennetylle pyörälle.
**Tila 3.12.2026:** korjattu [ADR 0028](docs/adr/0028-raportointipaiva-kasittelykuukaudesta.md):n mukaan, netsuite-monthly-reporting
PR #2 (yhdistetty; ennen sitä PR #1 toi `dev`in = tuotannon masteriin). Tuotannossa 3.12.: `lib_reporting_date.js` ja viisi UE:tä
File Cabinet -kansiossa 33843, sisältö todennettu identtiseksi masterin kanssa. **Avoinna H8:** 1.1.2027 ajon jälkeen UE:iden
lokit (ei latausvirheitä) ja [`kuukausiajo-tarkistuslista.md`](queries/kuukausiajo-tarkistuslista.md) § 8 = 0 riviä; sen jälkeen arkistoon.

### [ ] T116 — Tyypin 9 konsernisiirto-CR ilman tyypin 13 alustus-CR:ää tuottaa Warning-rivin (lähde selvittämättä + monthly-reporting)

**Syy (todennettu 30.11.):** 17 tyypin 9 CR:ää (`F20261120-…`/`F20261123-…`, 8090–8136, Done 20.–23.11.) luotiin ilman tyypin 13 CR:ää.
`ue_reporting_item_transfers.js:607-611` etsii alustus-CR:n (`automation_logs` sisältää `Type9=CR-<id>`) ja luo Warning-rivin, kun sitä ei ole.
Kuka tai mikä F-nimiset CR:t luo, on selvittämättä.
**Seuraus:** 17 Warning-riviä 1.12.:lle, jotka olisivat pidättäneet viiden työnantajan koko joulukuun CSV:n (D8). Siirtopari (Ended vanha /
New uusi) ei synny automaattisesti, joten se tehtiin importeilla 01–03, ja siirtopäivä oli 12/17:llä väärä ensimmäisessä importissa.
Toistuu joka kerta, kun sama lähde luo CR:iä.

### [ ] T117 — `cr_pause_plan.js:151` hylkää OOMI-tauko-CR:n, kun sopimus päättyy kuun keskellä (cr-scripts)

**Syy (todennettu lokista ja koodista 30.11.):** tarkistus vaatii, että pyörän viimeisen tulevan sopimusrivin loppupäivä on täsmälleen
CR:n `custrecord_cr_end_date`. OOMI-pyörän viimeinen rivi päättyy kuun viimeiseen päivään (osarivi), rekisterin ja CR:n loppupäivä kuun keskelle.
**Seuraus:** CR:t 8270, 8275, 8283 (Peab Industri) menivät Erroriin ennen kuin mitään muutettiin. Käsittelemättä rivit eivät sulkeudu tauon
alussa, ja tauko laskutetaan ja raportoidaan Active-tilaisena. Korjattiin käsin muuttamalla CR:n päivät. Koskee jokaista OOMI-taukoa,
jonka sopimus päättyy kuun keskellä; aiempien vastaavien CR:ien tila tarkistamatta.

### [ ] T118 — Tauon hyvitys-CR hyvitti hallintamaksun ja kuukauden, joka ei ollut taukoa (cr-scripts)

**Syy (osittain päätelty):** hyvitys-CR:t 8271 (B044201) ja 8276 (B044262), jotka syntyivät tauko-CR:ien kanssa, hyvittivät joulukuun
sekä vuokran (item 30) että hallintamaksun (item 31). Tauossa vain vuokra pysähtyy, hallintamaksu jatkuu. B044262:n tauko alkaa vasta 1.1.2027
(yksi Payment request 1.1.–31.5.2027), mutta joulukuu hyvitettiin. Onko syy käsittelijän rivivalinnassa vai CR:n alkuperäisissä päivissä
(korjattiin käsin ennen ajoa, T117), on todentamatta.
**Seuraus (todennettu):** ylihyvitys CRMGBF0004438 (12,90 € netto hallintamaksua) ja CRMGBF0004439 (koko −117,40 €), korjaus taloustiimille käsin.
Toistuu jokaisessa OOMI-tauossa, jos syy on käsittelijässä.

### [ ] T119 — Hubi päivittää rekisterin työnantajan ilman siirto-CR:ää tai ennen CR:n voimaantuloa (Hubi / Staria Integration user)

**Syy (todennettu UI:n System Notesista 1.12.):** Hubi kirjoittaa siirron valmistuessa rekisterin `employer`- ja `bill_to_cus`-kentät
REST-rajapinnan kautta (*Staria Integration user*). Kori A: siirto tehtiin Hubissa, CR:ää ei luotu (B007284, B014317, B016165). Kori A2:
CR 7833 asettaa siirron 1.1.2027:lle, mutta Hubi vaihtoi rekisterin jo 9.11. ja samalla `VEROVAPAA` T → F ja tyhjensi kustannuspaikan (B035361).
**Seuraus:** raportointi seuraa rekisteriä, laskutus sopimusrivejä/CR:ää. 1452 loi Warning-rivit ("Vastaavaa tilausriviä ei löytynyt"), jotka
pidättävät työnantajan CSV:n; vanhan työnantajan rivit perivät väärän verovapauden ja kustannuspaikan (myös tammikuun Ended-rivi 189212).
Korjattiin importeilla 08–10 ja jälkikäteen luotavilla CR:illä. Toistuu jokaisessa Hubissa tehdyssä siirrossa.
**Korjaus päätetty 8.12.2026** ([ADR 0029](docs/adr/0029-tyonantajasiirron-alustus.md)): Hubi lähettää työnantajasiirron alustuksen
(tyyppi 14) eikä kirjoita rekisteriin. Toteutus T139–T142; ei ehdi 1.1.2027 ajoon, joten siihen asti siirrot tarvitsevat käsin tehdyn CR:n.

### [ ] T120 — Kaksi päättävää CR:ää samalle pyörälle tuottaa kaksi Ended-riviä samalle kuulle (cr-scripts / monthly-reporting)

**Syy (todennettu 1.12.):** pyörälle on voitu luoda toinen tyypin 2 CR, kun ensimmäinen on jo Done: B039331 (CR 7841 ja 7981, eri `official_end`),
B039948 (7839 ja 7983). B018941: Siirto TA -CR 7824 ja myöhempi 2C-CR 8127. Kumpikin CR tuottaa oman Ended-rivin; `ri_update`n
employerCheck vain liputtaa ("resolve manually"), ja 3a poisti uuden työnantajan rivin.
**Seuraus:** sama pyörä kahdesti CSV:ssä (tuplaraportointi palkanlaskentaan), ellei korjata käsin (import 07). B018941:llä siirtopaketti
laskutti joulukuun uudelle työnantajalle (Biletti), vaikka sopimus päättyi 30.11.: laskutuskorjaus taloustiimille.

### [ ] T121 — Siirtopaketin Active/New-rivi saa yhä vuokran tynkäriviltä (monthly-reporting, T99/T101:n jatko)

**Syy (todennettu 1.12., syy koodissa todentamatta):** Hanza Mechanics Heinävesi Oy -siirtopaketin (CR:t 8168–8209, luotu 24.11.) 10 Active/New-riviä
sai vuokraksi 7,71–59,83 € tynkäriviltä, vaikka T99:n `findLeaseFee`-korjaus ladattiin 4.11. Korjaus ei siis kata tätä tapausta.
**Seuraus:** palkka-CSV:hen menisi väärä vuokra (pyöräedun arvo) uuden työnantajan työntekijöille. Korjattiin importilla 12.
Havaitaan vain T99-kyselyllä ennen CSV:tä. T101 jää auki, kunnes tämä on selvitetty.

### [ ] T122 — Keskenkauden lunastustilauksen Payment requestilla ei ole pyörälinkkiä (paylink-order-tracking)

**Syy (todennettu 1.12.):** `customrecord_payment_requests.custrecord_pl_ns_bike_id` on tyhjä keskenkauden lunastuksen tilauksilla
(*Työsuhdepyörän kesken kauden lunastus*), toisin kuin loppulunastuksessa.
**Seuraus:** maksua ei löydy pyörästä; vaiheessa 4c kuusi tilausta haettiin käsin nimellä ja sähköpostilla, ja yksi maksettu (B039091, 27.11.)
oli jäänyt huomaamatta, joten pyörä oli väärin maksamattomien listalla. Pyöräkohtaiset tarkistukset ja raportit eivät näe näitä maksuja (päätelty).

### [ ] T123 — Loppulunastuslinkki: kaksi avointa tilausta yhdelle pyörälle ja `link_sent` ilman Payment requestia (1479 tai paylink-order-tracking)

**Syy (todennettu tila, syy selvittämättä):** B003047:llä kaksi avointa loppulunastustilausta (351160 ja 340722, molemmat luotu 2.10.).
B031964:llä `eredem_link_sent` = T, mutta Payment requestia ei ole.
**Seuraus:** B003047 voi maksaa kahdesti, ja kuukausihyvitys (vaihe 4b) ei tiedä, kumpaa tilausta muuttaa. B031964:n maksua ei voi yhdistää
pyörään, joten status-sync ei kirjaa lunastusta, ja pidennysajo jatkaa jälkiveloitusta (päätelty). Molemmat ohitettiin 4b:ssä ja jäivät käsin hoidettaviksi.

### [ ] T124 — `ri_update` ei ole uudelleenajettava käsikorjausten jälkeen (monthly-reporting, matala kiire)

**Syy (päätelty koodista, projektin vaihe 4.3):** `employerFieldCheck` vertaa rivejä rekisteriin ja kääntää käsin korjatut rivit takaisin Warningiksi.
**Seuraus:** kun Warning-rivit on korjattu importeilla, `ri_update`a ei voi ajaa uudelleen, vaikka CR:iä käsiteltäisiin sen jälkeen (esim. myöhässä
Doneksi menevä pidennys-CR jää ilman rivin päättymispäivän päivitystä). Kaikki myöhemmät muutokset on tehtävä käsin.

### [ ] T125 — Ilmoita Starialle: laskutusmoottori laskuttaa catch-up-kuukauden hallintamaksun kahdesti Leasingmaksu-ryhmittelyssä (Staria)

**Löydös:** [`findings/2026-12-03-b046864-catch-up-hallintamaksu-kahdesti.md`](findings/2026-12-03-b046864-catch-up-hallintamaksu-kahdesti.md)
**Syy (päätelty koodista):** `invoice.functions.js:209` ja `:236` tekevät matalan kopion, joten `:232` ryhmittelysumma kirjautuu myös
catch-up-vuokrariville. Hallintamaksun oma catch-up-rivi tulee lisäksi.
**Seuraus (todennettu 3.12.):** B046864 (Bravida), INVGBF1053605: joulukuun hallintamaksu laskutettu kahdesti, +15,94 € netto (20,00 € sis. ALV).
Toistuu jokaisella ryhmittelyasiakkaan uudella pyörällä, joka laskutetaan catch-upina. Sama kuvio B036969:llä 2/2026 (ei todennettu).

- [ ] Lähetä Starialle ilmoitus: tapaus B046864 / SOGBF0048717, koodikohdat `:209`, `:232`, `:236`, `:266` ja pyyntö korjata moottori.
- [ ] Pyydä Starialta arvio korjauksen aikataulusta (ennen 1.1.2027 ajoa, jos mahdollista).
- [ ] Kun korjaus on tuotannossa: tarkista seuraavan ajon catch-up-rivit ryhmittelyasiakkailta (SO-rivin hinta = rivin `price_month`).

### [ ] T126 — Laskun liite pyöristää puolen sentin hinnat alaspäin, lasku ylöspäin (netsuite-invoice-attachment-scripts)

**Syy (todennettu 3.12.):** `InvoiceAttachmentHelpers.js` `formatFinnishDecimal` käyttää `parseFloat(value).toFixed(2)`. Liukulukuna 80.645 on
80.64499…, joten liitteeseen tulee 80,64. Laskulla NetSuite pyöristää ylöspäin: 80,65 (esim. rivi 116917, SOGBF0049511).
**Seuraus:** tammikuun 2027 liitteessä (`invoice_attachment_01-2027.csv`) 37 riviä oli sentin laskua pienempiä, yhteensä 0,37 €.
Korjattiin käsin liitteeseen 3.12. Toistuu joka kuukausi, kunnes skripti on korjattu.

- [ ] Korjaa pyöristys niin, että liitteen netto vastaa laskurivin summaa (puolikas sentti ylöspäin). Brutto lasketaan kuten ennen.
- [ ] Yksikkötesti: 80.645 → `80,65`, 63.745 → `63,75`, 15.9363 → `15,94`.
- [ ] Sibling-change-työnkulku. Huom.: tuotannossa oleva versio on repon committaamaton työkopio, ei HEAD. Commitoi se ensin.
- [ ] Seuraavan ajon jälkeen: liitteen netto = laskurivin `netamount` kaikilla riveillä, joilla määrä on 1.

---

## Raportointi ja RI-rivit

Palkka-CSV:n sarake 8 *"Vuokrakausi alkanut"* näyttää alkuperäisen sopimuksen alkupäivän myös siirretyillä
pyörillä. Oikea päivä kirjoitetaan vain siirtokuukauden riville; 27.08.2026 korjatut **497 syyskuun riviä
palautuivat kaikki** lokakuun ajossa. Todisteet:
[löydös](findings/2026-11-02-ri-vuokrakauden-alkupaiva-palautuu-siirron-jalkeen.md).
Työohje: [`docs/ri-vuokrakauden-alkupaiva-tyoohje.md`](docs/ri-vuokrakauden-alkupaiva-tyoohje.md).

Kenttä `custrecord_gbb_employer_lease_start` on **luotu 2.11.2026 (käyttäjä)** ja todennettu SuiteQL:ssä
(46 771 pyörää, 0 arvoa).

### [ ] T95 — `cr_bike_register_apply` kirjoittaa `custrecord_gbb_employer_lease_start` (cr-scripts, erillinen istunto)

Arvo = `custrecord_cr_contract_official_end_date` + 1, sama päivä jonka `ue_reporting_item_transfers.js:873`
kirjoittaa siirtokuukauden RI-riville. Tyhjä `official_end_date` → ei kirjoiteta, CR ei mene Erroriin.
Laskettu päivä ≤ `subsc_start_date` → ei kirjoiteta (ADR 0025 k. 5). Kenttä ylikirjoitetaan joka siirrossa.

**Laajuus päätetty 2.11.2026** (ADR 0025 k. 6): kentän nollaavat tyyppi 1 *Siirto TA* ja tyyppi 6
*Siirto TT*; tyyppi 9 *Siirto konserni* **ei** — konsernin sisällä työntekijän osalta mikään ei muutu,
sama jatkuvuustulkinta kuin verovapaussäännössä. Jos pyörällä on molempia siirtoja, kenttään tulee
myöhäisempi.

**Kirjoittaja on yksi** (ADR 0025 k. 4, tarkennettu 2.11.2026): jaettu `cr_bike_register_apply.js`, ei
käsittelijät. `handler_siirto_tt.js` reititetään sen läpi (sen oma `capture()` + `submitFields()` -pari
poistuu). Syy on ajoitus: 121 tyypin 1 siirtoa 133:sta kirjoittaa rekisterin vasta kuukauden vaihteessa,
joten käsittelijään kirjoitettu kenttä osuisi väärään kuukauteen. Tyyppi 9 kulkee samasta funktiosta, joten
`crType`-portti on pakollinen. Muutoksen muoto: työohjeen vaihe 3.

**Valmis kun** uusi tyypin 1 ja tyypin 6 CR on käsitelty Doneksi, pyörän kenttä on `official_end_date` + 1, ja
seuraavan kuukausiajon RI-rivi kantaa saman päivän. Tyypin 9 CR ei muuta kenttää. Todennus vaatii ajon
**kaikilla kolmella tyypillä 1, 6 ja 9**, koska `apply()` on niiden jaettu funktio.

### [ ] T96 — raportointi lukee kentän: `COALESCE(employer_lease_start, subsc_start_date)` (monthly-reporting, erillinen istunto)

Yhdeksän lukukohtaa seitsemässä tuotantoskriptissä, taulukko työohjeen vaiheessa 2. Turvallinen jo ennen
täydennystä: tyhjällä kentällä käytös on nykyinen, joten T96 voi mennä tuotantoon ennen T95:tä ja T97:ää.
Älä koske `ue_reporting_item_transfers.js:873/:940`:ään — ne kirjoittavat jo oikean päivän.

**Valmis kun** kuukausiajon jälkeen työohjeen tarkistuskysely palauttaa 0.

### [ ] T97 — kertatäydennys: 477 pyörää (tyyppi 1) + 16 pyörää (tyyppi 6)

**Osa A, 477 pyörää:** lähde on löydöksen kysely (odotus 497 riviä) — ainoa kopio käsin korjatuista päivistä. Validoi ADR 0025 k. 5:llä:
pudota rivit, joilla `uusi_alku` ≤ `rek_alku` (tunnettu: **B011413**, työnantaja vaihdettu takautuvasti ennen
vuokrasopimuksen alkua). **Tarkista peruste uudelleen ennen ajoa:** aineisto on elokuulta ja osa pyöristä on jo
lunastettu. Ajetaan vasta T96:n jälkeen.

**Osa B, 16 pyörää:** kaikilla Done-tilaisilla tyypin 6 CR:illä on `official_end_date` (todennettu 2.11.2026),
joten arvo lasketaan suoraan CR:stä. Kysely työohjeen vaiheessa 4.

**Valmis kun** kenttä on asetettu odotetulle määrälle pyöriä eikä yksikään arvo ole ennen pyörän
`subsc_start_date`:a (kysely työohjeen vaiheessa 4).

### [ ] T100 — Warning-rivien ennakointi netsuite-reporting-välilehdelle (RI3, RI4, SR3)

**Tausta:** [`findings/2026-11-03-warning-rivien-ennakointi.md`](findings/2026-11-03-warning-rivien-ennakointi.md).
Omistava repo `cf-gbb-tools`, välilehti netsuite-reporting. Säännöt [ADR 0020](docs/adr/0020-kuukausiraportointiin-vaikuttavat-tiedot.md),
tarkistusluettelo [`docs/poikkeamaraportointi-vaatimukset.md`](docs/poikkeamaraportointi-vaatimukset.md).

1.11.2026 ajossa seitsemän Warning-riviä piti **245 riviä ja 19 674,25 €** pois palkka-CSV:stä (D8), ja ne
korjattiin käsin ajon ja CSV:n välissä samana iltana. Kolme niistä (153877–153879) oli ollut kannassa
Warning-tilassa **13.10. alkaen eli 19 vuorokautta**. Mikään ei näyttänyt niitä.

**Nykytila:** `registry.ts` sisältää 32 tarkistusta (LU, KL, IC, EX, ML, KK; 10.11. tiedostoista laskettu, 56 määritellystä). **RI-, SR-, CR-, HY- ja
AV-perheet ovat vaatimuksissa mutta eivät koodissa.** Käyttöliittymää ei tarvita: `report.ts:87-92` antaa
jokaiselle `ennakkovaroitus`-tarkistukselle määräajaksi seuraavan kuun 1. päivän ja nostaa ne listan kärkeen.

**Tehtävä, halvin ensin**

1. **RI3 ja RI4** — Warning-rivi seuraavalla / aiemmalla raportointipäivällä. Jo määritelty (ADR 0020 k. 8),
   ei uutta sääntötyötä. Olisi tuonut 3/7 esiin 19 vrk aiemmin. Rajaa testipyörä **B017530** pois
   (ADR 0020 k. 7 tekee sen jo).
2. **SR3** (uusi, lisätty vaatimusluetteloon 3.11.) — raportoitavalla pyörällä ei ole kohdepäivän kattavaa
   item 30 -riviä rekisterin omalle työnantajalle. Kattaa syyn A eli 4/7.
   **Kaksi asiaa, joita ei saa ohittaa:**
   - Kattavuusehdon on vastattava `ri_creation.js:654-656`:ta **ilman `row_status`-suodatinta**. Skripti ei
     suodata sillä, joten kuukausiraportointi hyväksyy rivin, jota 701 ei laskuta.
   - Rajaus: kohdepäivälle ei ole Active-, Active/New- eikä Paused-riviä. Ilman tätä kysely antaa
     **68 osumaa 41 työnantajalla**, kun todellisia on muutama.
3. **Työnantajatason yhteenveto** — osumat työnantajittain, pidättyvät rivit ja brutto
   (`lease_fee_vat0 × 1,255`). Yksi rikkinäinen pyörä Peab Industrilla pidättäisi 122 riviä / 12 402,63 €.
   Poikkeamien lukumäärä ei kerro kiireellisyyttä, tämä kertoo.
4. **RI9 ja SR1/SR2** — jo määritelty, kattaa vaiheen 3a demotoinnit ja sopimusrivien eheyden.

**Selvitettävä ennen SR3:n toteutusta:** estääkö kohdepäivälle olemassa oleva **Ended**-rivi Warningin?
`ri_creation.js:591-608` kattaa vain Active, Active/New ja Paused. Jos ei estä, kyseessä on RI9:n tilanne
(*Ended voittaa*, ADR 0020 k. 13). Avoinna myös SR3:n ajoituksen kiinnitys: kuluvan kuun 1. päivä niin kauan
kuin sen päivän RI-rivejä ei ole luotu, muuten seuraava kuu (sama ehto kuin ADR 0020 k. 10:ssä).

**Erillinen, ei SR3:n kattama:** B027115 (T93) ei nouse SR3:lle, koska sen rivi on Paused. Aktiivinen pyörä,
jonka RI-rivi on Paused ilman taukoa selittävää voimassa olevaa CR:ää, tarvitsee oman ehtonsa.

**Valmis kun** RI3, RI4 ja SR3 ovat tuotannossa netsuite-reporting-välilehdellä, SR3 on kalibroitu yllä
kuvatulla rajauksella, ja työnantajatason yhteenveto näkyy. **Tavoite: ennen 1.12.2026 ajoa.**

### [ ] T101 — Todenna Serres-siirtopaketin hintakorjaus tuotannossa

**Tausta:** T99:ssä korjattiin `ue_reporting_item_transfers.js`-skriptin päivämääräbugi (`findLeaseFee`-funktiossa `new Date()` korvattiin `parseNsDate()`:lla), joka aiheutti 3.11. Serres-siirtopaketin (CR 7646/7649/7652) yhteydessä vääriä vuokrahintoja New-raportointiriveille. Skriptimuutokset tehtiin `netsuite-monthly-reporting`-repoon 4.11.2026.

**Tehtävä:**
1. [x] Varmista, että käyttäjä on ladannut päivitetyn `ue_reporting_item_transfers.js` NetSuite File Cabinetiin. (Ladattu 4.11.2026)
2. [ ] Tarkista seuraavan kuukausiajon tai uuden siirtopaketin yhteydessä, että `findLeaseFee` asettaa siirretyn pyörän raportointiriville oikean hinnan, ja ettei siinä näy enää `NaN`-pohjaisia tynkärivipoimintoja.

**Valmis kun** skriptin muutos on todennettu NetSuitessa oikealla datalla.

### [ ] T134 — `sibling-change.js`: sääntödokumenttien neliportainen kirjaus sisarrepoon (netsuite-manager, aliagentti erillisellä luvalla)

Päätetty grill-me-istunnossa 4.12.2026, korvaa T70:n; riippumaton tarkastus (Fable) 4.12. **`netsuite-monthly-reporting/docs/rules/` on repon
kehityskanava:** jokainen tästä projektista suunniteltu sääntömuutos ja sen testitulos kirjataan sinne. Sisarrepoon ei tule uutta agenttitiedostoa:
prosessi on jo kirjattu sääntödokumenttien *Miten käytät* -osioon ja `rule-doc-sync.md`:hen. ADR 0020 k. 1 pysyy (ADR on tavoitetila, tämän
repon tarkistukset eivät viittaa `docs/rules`:iin).

**Hyväksymiskriteerit:**
1. **Laukaisin:** `<repo>/.claude/agents/rule-doc-sync.md` on olemassa. Työnkulun agentti ei lataa sisarrepon agenttitiedostoa agentiksi, joten
   polut kirjoitetaan kehotteisiin: dokumentaatioagentti (ensimmäinen ja korjauskierros) noudattaa `docs/rules`-dokumenttien *Miten käytät* -ohjetta,
   tarkastaja lukee `rule-doc-sync.md`:n ja saa `diffCmd`:n. `docs/rules` ei ole `staleCandidates`-ehdokas.
2. **Vaihe 1 Pyyntö:** `args.ruleRequest` suomeksi säännöittäin, käyttäjän sanoin. Kirjoitetaan valmistelun jälkeen ennen Develop-vaihetta ja
   commitoidaan omana committinaan; kehittäjä ja tarkastaja näkevät sen. Puuttuva arvo → ajo pysähtyy valmistelussa.
   `"ei sääntömuutosta: <syy>"` → ei Pyyntö-committia; `rule-doc-sync` tarkistaa diffistä, ettei sääntö muutu, ja löydös estää hyväksynnän.
3. **Vaihe 2 Tehty (`change`):** tiedosto/funktio/päivä; Tila `Odottaa testausta (<tehtävä>; edellinen tila: <vanha>)`; pakollinen testisuunnitelma
   H1, H2, … (mitä, millä kyselyllä tai lokilla, mihin päivään); ennuste luvuin `args.prediction` (pääsessio SuiteQL:llä ennen ajoa) tai kirjattu syy,
   miksi ei mitattavissa. Selitys ihmiselle koskematta. Muu dokumentaatio (README, CLAUDE.md, docs/) päivitetään kuten ennenkin.
4. `rule-doc-sync`:n liiketoimintaa odottavat rivit ovat vakavuudeltaan `note` eivätkä estä hyväksyntää `change`-tilassa.
5. **Vaihe 3–4, `mode: "tested"`:** `args.tested` = lista (sääntö / Pyyntö-rivin päivä / H-tunnus, tulos läpi tai ei läpi, todiste);
   `args.approver` pakollinen, puuttuva → pysähtyy. Versionhallinta-agentti haarauttaa masterista syncin jälkeen ja tarkistaa, että rivit ovat masterissa
   ja ladatut tiedostot = master (sisältödiff, ei koko). Testattu-soluun erikseen *"<pvm> todennettu: <todiste> (pääsessio)"* ja *"hyväksyjä: <nimi> <pvm>"*.
   Läpi eikä rivillä tai säännöllä ole muita avoimia → Selitys uusiksi ja Tila palaa tallennettuun aiempaan arvoon; avoimia jäljellä → Tila ennallaan.
   Ei läpi → uusi rivi, Tila `Odottaa korjausta`, Selitys ennallaan. Tarkastaja saa myös alkuperäisen koodi-PR:n diffin. PR merkitään
   *"vain dokumentaatio, ei File Cabinet -latausta"*.
6. **Rinnakkaiset PR:t:** molemmissa tiloissa valmistelu tarkistaa `gh pr list` ja PR:ien tiedostot; avoin PR samaan sääntödokumenttiin → pysähtyy ja nimeää PR:n.
7. `WARNING_RESOLUTION_PLAYBOOK.md` on neliportaisen prosessin ulkopuolella (ei Muutoshistoriaa); päivitetään kuten muu dokumentaatio.

**Ei tässä:** ADR-muutoksen yhteydessä ei tarkisteta ADR:ään viittaavia sääntörivejä (tarkastajan kohta 9, matala prioriteetti).
**Valmis kun** muutos on yhdistetty ja ensimmäinen monthly-reportingin `change`- ja `tested`-ajo on tehty sen kautta.

---

## Sopimusrivit ja CR-käsittely

### [ ] T139 — Työnantajasiirron alustuksen käsittelijä, CR-tyyppi 14 (cr-scripts)

Päätökset: [ADR 0029](docs/adr/0029-tyonantajasiirron-alustus.md) k. 2–8 ja 10 (grill 8.12.2026). Erillinen käsittelijä
`handler_konserni_alustus.js`:n rinnalle; tyyppi 14 ajastimen valmisteleviin tyyppeihin (`cr_scheduler.js:61`) ja
dispatcheriin. Luo laskutushistoriasta hyvityksen (11) ja jälkiveloituksen (7) jo laskutetuille kuukausille ja aina
tyypin 1 CR:n, jolle kopioidaan virallinen päättyminen ja uusi sopimusnumero. Tarkistaa kaiken ennen luontia, ja mikä
tahansa puute (myös kesken kuun päivä ja jo olemassa oleva siirto, tila 3 mukaan lukien) vie alustuksen Erroriin.
- [x] Määrittely hyväksymiskriteereineen (käyttäjä 8.12.2026, alla), sitten sibling-change-työnkulku.
- [x] Hubin kenttätaulukko ja rajapintakutsun malli: GoByBike #1275:n runko (uusittu 8.12.2026, ks. T142).
- [x] PR [cr-scripts #19](https://github.com/GobybikeFinland/netsuite-subscrption-cr-scripts/pull/19) (8.12.2026, commit `b2269f9`):
  koodi hyväksytty 1. kierroksella, dokumentaatio 3 kierrosta + kahden rivin viimeistely; `npm test` 150/150. V6:n
  `TO_CHAR(custrecord_cr_start_date,'YYYY-MM')` todennettu SuiteQL:llä 8.12. (CR:t 4276, 6025, 7649).
- [x] PR mergetty, sync (`main` = `66165d6`), ladattu 8.12.2026 kansioon `gbb-cr-processor`: `handler_siirto_ta_alustus.js`
  (file 574272), `cr_dispatcher.js`, `cr_scheduler.js`; koot täsmäävät paikalliseen (CRLF) tavulleen. Skripti 1602
  `customscript_gbb_siirto_ta_alustus_hanld`, käyttöönotto `customdeploy_gbb_siirto_ta_alustus_hanld` (Not Scheduled, Debug).
- [ ] Testialustus (tavallinen, takautuva, duplikaatti). Huom. 8.12.: 1199:n 6 h -käyttöönotto `customdeploy1` on NOTSCHEDULED
  eikä 1199 ole lokittanut 30.11. jälkeen, joten Pending-tilainen tyyppi 14 käsitellään vasta kuun 1. päivän ajossa
  (`customdeploy_gbb_change_request_hdl_2`), ellei sitä ajeta suoraan skriptillä 1602. Käyttäjä palautti `customdeploy1`:n
  tilaan SCHEDULED 8.12.; todenna ajot `scriptnote`sta (scripttype 1199) ennen kuin luotat 6 h -ajoon.
- [ ] Jäi pois (käyttäjän päätös odottaa): `docs/scripts/cr_bike_snapshot.md:126` ei mainitse tyyppiä 14; cr-scripts-repon
  vanhentuneiksi ehdotetut `docs/superpowers/plans/`, `docs/ideas/`, `docs/investigations/2026-10-14-…csv`, README Known Issues.

**Määrittely (hyväksytty 8.12.2026):**
- Uusi `handler_siirto_ta_alustus.js` (ScheduledScript, `process` + `execute` kuten muissa käsittelijöissä, parametri
  `custscript_siirto_ta_alustus_test_cr_id`); tyyppi 14 `cr_scheduler.js`:n `PREPARATION_TYPES`iin ja `cr_dispatcher.js`:ään.
  Muita tiedostoja ei muuteta (rekisterin kirjoitus T140). Skriptitietue, parametri ja käyttöönotto luodaan NetSuitessa käsin.
- **Tarkistukset ennen luontia** (puute → throw → Error, syy lokiin, ei yhtään CR:ää): V1 pakolliset: pyörän ja uuden
  asiakkaan tunniste, virallinen päättyminen, sopimusnumero (`cr_bike_register_apply.js:67` ohittaa tyhjän, jolloin
  rekisteriin jäisi vanha numero); V2 pyörä ja asiakas löytyvät; V3 uudella asiakkaalla asiakassopimus (kuten tyyppi 1);
  V4 vanha asiakas yksiselitteinen (kuten tyyppi 13); V5 virallinen päättyminen on kuun viimeinen päivä; V6 pyörällä ei
  tyypin 1 CR:ää samalle uudelle asiakkaalle ja alkukuukaudelle muussa tilassa kuin Cancelled (virheessä CR:n numero).
- **Laskenta kuten tyyppi 13:** siirtymäkuukaudet = vanhan asiakkaan rivien laskutushistoria virallisen päättymisen
  jälkeen; vanhan sopimuksen loppu = viimeisen siirtymäkuukauden loppu tai virallinen päättyminen; alku = seuraava päivä;
  loppu = vanhan asiakkaan rivien myöhäisin loppupäivä.
- **Luonti Pending-tilaan järjestyksessä 1 → 11 → 7** (keskeytynyt uusinta osuu V6:een); 7 ja 11 aina uusina, ei
  uudelleenkäyttöä (odottava 7 voi olla huoltopidennyksen jälkiveloitus). `altname` `CR<alustus> - Siirto TA` / `Hyvitys` /
  `Jälkiveloitus`; alustuksen lokiin `Generated CRs: …`, alustus Done.

| Kenttä | Tyyppi 1 | Tyyppi 11 (jos siirtymäkuukausia) | Tyyppi 7 (jos siirtymäkuukausia) |
|---|---|---|---|
| Seuraava laskutusasiakas | uusi | vanha | uusi |
| Alku / loppu | alku / loppu | siirtymäkuukausien jakso | siirtymäkuukausien jakso |
| Vanhan sopimuksen loppu | laskettu | – | – |
| Virallinen päättyminen | alustukselta | – | ei (`handler_jalki` kirjoittaisi sen `subsc_end_date`:en) |
| Sopimusnumero | alustukselta (uusi) | rekisteriltä (vanha) | alustukselta (uusi) |
| Kustannuspaikka | alustukselta, myös tyhjä | rekisteriltä (vanha) | alustukselta |
| Henkilönumero, lisätiedot | alustukselta, myös tyhjät | – | – |

**Hyväksymiskriteerit** (K1–K6 ja K9 yksikkötesteinä nykyisellä mock-tavalla):
K1 ei siirtymäkuukausia (päättyminen 30.11.2026) → vain tyyppi 1, alku 1.12.2026, vanhan sopimuksen loppu 30.11.2026.
K2 takautuva (päättyminen 30.11.2026, historiassa 12/2026 ja 1/2027) → 11 vanhalle ja 7 uudelle 1.12.2026–31.1.2027,
tyypin 1 alku 1.2.2027 ja vanhan sopimuksen loppu 31.1.2027. K3 kenttäarvot taulukon mukaan. K4 jokainen V1–V5-puute →
virhe syineen eikä `record.create`-kutsua (myös 15.11.2026). K5 tyyppi 1 tilassa Pending, In Progress, Done, Error tai
Needs Review → virhe CR-numerolla; Cancelled ei estä. K6 keskeytyksen jälkeinen uusinta päättyy V6:een eikä luo uutta 7:ää.
K7 ajastin poimii tyypin 14 valmisteluvaiheessa ja dispatcher reitittää sen. K8 nykyiset testit läpi. K9 `execute` toimii
kuten tyypin 13 käsittelijällä (loki tyhjäksi, Done / Error).

**Valmis kun** tuotannossa ja ensimmäinen testialustus (myös takautuva ja duplikaatti) on tuottanut oikean paketin tai Errorin.

### [ ] T140 — `cr_bike_register_apply`, tyyppi 1: verovapaus F ja käyttäjäkentät CR:ltä myös tyhjinä (cr-scripts)

[ADR 0029](docs/adr/0029-tyonantajasiirron-alustus.md) k. 9: tyypin 1 voimaantulossa rekisteriin verovapaus F sekä
kustannuspaikka, henkilönumero ja lisätiedot CR:n arvoina, myös tyhjinä. Nykyään kustannuspaikka kirjoitetaan vain
ei-tyhjänä, henkilönumeroa ja lisätietoja ei lainkaan. Koskee myös asiakaspalvelun käsin tekemiä tyypin 1 CR:iä.
**Sama funktio ja sama `crType`-portti kuin T95:ssä**: määrittele ja toteuta samassa ajossa. Tyyppi 9 ei muutu.

**Valmis kun** tyypin 1 CR:n käsittelyn jälkeen rekisterissä on F ja CR:n käyttäjäkentät, ja tyypin 9 käsittely ei muuta niitä.

### [ ] T141 — Siirtopäivän raporttiriviparin käyttäjäkentät oikealle työnantajalle (monthly-reporting)

[ADR 0029](docs/adr/0029-tyonantajasiirron-alustus.md) k. 11: `ue_reporting_item_transfers.js` (tyyppi 1) lukee
nyt molemmille riveille verovapauden, kustannuspaikan, henkilönumeron ja lisätiedot rekisteristä Done-hetkellä, joten
ajoituksesta riippuen toinen rivi saa väärän työnantajan arvot. Active/New ottaa ne tyypin 1 CR:ltä (verovapaus F),
Ended kopioi ne vanhan työnantajan viimeisimmältä raporttiriviltä tälle pyörälle. Kulkee repon `docs/rules`-työnkulun
kautta (Pyyntö → Tehty → Testattu → Selitys).

**Valmis kun** tyypin 1 siirron rivipari kantaa vanhalla rivillä vanhan ja uudella rivillä uuden työnantajan arvot
molemmilla ajoituksilla (rekisteri päivitetty käsittelyssä tai kuun lopussa).

### [ ] T142 — GoByBike #1275 kehittäjälle vasta, kun T139–T141 ovat tuotannossa

Hubi lähettää työnantajasiirron alustuksen eikä kirjoita rekisteriin (myös aktivoinnin käyttäjäkenttäjono ohitetaan).
Tuntematonta tyyppiä ajastin ei poimi, joten Hubi ei saa mennä tuotantoon ennen NetSuitea.
- [x] Issue valmis kehittäjälle (tuoteomistaja 8.12.2026): runko luettavissa ilman muita repoja; tekniset kommentit
  (14.10. ja 8.12.) poistettu. Sisältö: tausta, haluttu lopputulos, liiketoimintasäännöt, **rajapintakutsun malli**
  (`POST …/record/v1/customrecord_subscrption_change_request`, sama osoite ja tunnistautuminen kuin konsernisiirron
  `postCompanyTransferAdvanceNotification`; tyyppi `"14"`, `altname` `Siirto TA alustus - set:<uuden nipun id>`, uusi
  sopimusnumero kenttään `custrecord_cr_former_hubspot_contract_id`, ei `group_transfer_reason`ia eikä verovapautta,
  päättymispäivä `Europe/Helsinki`-ajassa), NetSuiten Error-syyt selkokielellä, Hubin kaksi rekisterireittiä
  (aktivoinnin synkronointi, käyttäjäkenttien jono), hyväksymiskriteerit 1–7, julkaisu vasta tuoteomistajan luvalla.
- [ ] Kun T139–T141 ovat tuotannossa: issue kehittäjälle. T139 ladattu tuotantoon 8.12.2026 (testialustus tekemättä); T140 ja T141 kesken.
- [ ] Hubin julkaisun jälkeen: ensimmäisen Hubista tulleen alustuksen paketti tarkistetaan; T119 arkistoon.

### [ ] T143 — Voimaantulossa käyttäjäkentät Hubin rajapinnasta (idea, ei eräpäivää)

[ADR 0029](docs/adr/0029-tyonantajasiirron-alustus.md) tunnettu rajoitus: alustus on valokuva allekirjoitushetkestä,
joten allekirjoituksen ja voimaantulon välissä Hubiin kirjattu kustannuspaikka tai henkilönumero pyyhkiytyy
voimaantulossa. Korjaus: lue arvot voimaantulossa Hubin Orders-rajapinnasta (`/api/orders/v1`, haku pyörän
tunnisteella). Tehdään vain, jos tapaus osoittautuu yleiseksi (uusi integraatiosuunta NetSuite → Hubi).

### [ ] T71 — Konsernisiirron klooni päättyy lähderivin loppuun (cr-scripts)

Konsernisiirto (tyyppi 9, myös tyypin 13 kautta) päättää tavallisen rivin kloonin CR:n `end_date`:en (`handler_konserni.js:87`), joka on
pyörän rivien suurin loppu pidennys mukaan lukien. Klooni kattaa siksi myös uudelle sopimukselle siirretyn pidennys- tai OOMI-osarivin kuukaudet.
**Päätetty 4.12.2026** (grill-with-docs, ADR 0021 k. 11 muutettu): siirto ei koskaan passivoi eikä lyhennä huoltopidennystä, koska Staria-hook
laskee tehdyt pidennykset aktiivisista pidennysriveistä. Toteutus, vaihtoehto 2 (ei yhteistä funktiota):
- `handler_konserni.js:87`: tavallisen rivin klooni päättyy lähderivin omaan loppuun (`row.current_end_date`), kuten `handler_siirto_ta.js:95-96` 9.7.2026 alkaen.
- Kumpaankin käsittelijään vartija (ADR 0021 k. 4): ei kloonia, jos lähderivi päättyy ennen CR:n `start_date`a.

**PR auki 7.12.2026:** [cr-scripts #17](https://github.com/GobybikeFinland/netsuite-subscrption-cr-scripts/pull/17) (commit 534273d, `npm test` 106/106,
koodikatselmointi hyväksyi 1. kierroksella). Mergetty ja synkattu 7.12. (`main` 08140f6). **File Cabinetissa 7.12.:** `handler_konserni.js` (id 182685)
13 239 t ja `handler_siirto_ta.js` (182281) 15 243 t, täsmälleen 08140f6:n CRLF-koot (vanhat 12 568 / 14 801); koko todentaa, sisältöä ei diffattu.
Jäljellä: SR2 ensimmäisen tyypin 9/13 ajon jälkeen. **Kaksi tyypin 13 CR:ää on Error-tilassa:** älä käsittele niitä uudelleen ennen korjausta, tai aja SR2 heti perään.
**4.12.2026 datakorjaus:** 26.10. käsin korjattujen 12 pyörän passivoidut pidennysrivit (24 riviä) aktivoitu CSV-importilla: `isinactive` = F, rivitila
jää 2, joten klooni laskuttaa ja hook näkee pidennyksen. Todennettu SuiteQL:llä 4.12.: 24/24 F, tila 2. Laskutuksen todennus T136, muut lukijat T137.
**Valmis kun** korjaus on tuotannossa ja ensimmäisen 2A-paketin jälkeen SR2 palauttaa 0.

### [ ] T135 — SR2-tuplat 16 pyörällä: korjaa käsin ennen päällekkäisen kuun laskutusta, **ennen 31.3.2027**

SR2 4.12.2026: 18 pyörää (36 riviparia, item 30 ja 31, kaikki Active, rivitila 1 molemmilla). B003331 ja B029344 korjattu käsin 4.12.
(kloonit 116798/9 ja 116699/700 passiivisia, rivitila 2; todennettu SuiteQL:llä); niiden tammikuu 2027 oli jo laskutettu kahdesti (~181,84 € netto),
hyvitys taloustiimillä. Jäljellä 16, kaikki konsernisiirroista 30.10.–30.11. (`custrecord_sta_ca_parent_agreement`):

| Tupla alkaa | Pyörät (sopimus) |
|---|---|
| 1.5.2027 | B044317 (5479) |
| 1.6.–1.12.2027 | B044089, B044086, B044113, B044111 (5483); B033712, B034017 (2659); B017791 (5486) |
| 2028 | B044116, B044117, B044112, B044115, B044119, B044118 (5483); B044307 (5479) |
| 1.5.2029 | B044251 (5479) |

Laskutusmoottori laskuttaa ~35 pv etukäteen: ensimmäinen (B044317) on korjattava ennen huhtikuun 2027 ajoa. **Korjaus (päätetty 4.12.2026,
ADR 0021 k. 11):** lyhennä klooni lähderivin alkuperäiseen loppuun, OOMI-pyörällä osariviä edeltävän kuun loppuun. Pidennys- ja osariviin ei kosketa:
passivoitu pidennysrivi saisi Staria-hookin pidentämään sopimuksen uudelleen. 26.10. menetelmää (pidennysrivin passivointi) ei enää käytetä.
Päällekkäisiä kuukausia ei voi vielä olla laskutettu (aikaisin 5/2027, päätelty laskutusmoottorin ~35 pv:n etukäteislaskutuksesta).
**Valmis kun** SR2 palauttaa 0 (tai vain T71:n jälkeen syntyneitä, selitettyjä rivejä).

### [ ] T136 — 701 ei laskuta 4.12. aktivoituja tilan 2 pidennysrivejä (seuraavan 701-ajon jälkeen)

T71:n datakorjaus 4.12.2026 aktivoi 24 pidennysriviä 12 pyörällä (`isinactive` = F, rivitila 2; rivi-id:t ovat T71:n CSV:ssä: 74539/40, 74951/2,
72046/7, 78898/9, 77341/2, 78968/9, 76251/2, 80327/8, 80355/6, 74515/6, 78073/4, 71946/7). Laskutusmoottori laskuttaa vain rivitilan 1 rivejä,
mutta se on päätelty koodista ja muistista, ei todennettu aktiivisella tilan 2 rivillä. Ajopäivän valitsee taloustiimi, joten seuraa `scriptnote`a (701).
Ensimmäisinä B006208 ja B023726, joiden pidennys alkaa 1.12.2026. Tarkista ajon jälkeen, ettei näiden rivien laskuhistoriaan ole tullut uutta kautta
ja ettei pyörille ole tullut saman kuun laskua kahdesti. **Valmis kun** yksi 701-ajo on todennettu ilman laskua näille riveille.
Jos lasku tulee: hyvitys taloustiimille ja rivit takaisin `isinactive` = T, ja hookin uudelleenpidennyksen esto ratkaistaan toisin.

### [ ] T137 — Aktiivisen tilan 2 tulevaisuuden rivin lukijat

T71:n datakorjauksen jälkeen 24 pidennysriviä on aktiivisia (`isinactive` = F) ja tilassa 2 (Closed), ja niiden päivät ovat tulevaisuudessa. Tätä yhdistelmää ei
ollut ennen 4.12.2026. Selvitä, mitkä lukijat lukevat rivejä vain `isinactive`-suodattimella eivätkä `custrecord_sta_ca_row_status`illa, ja tulkitsevatko ne
nämä rivit voimassa oleviksi. Ainakin: monthly-reportingin `ue_reporting_item_transfers.js` `findLeaseFee` (T121), ADR 0022:n ja ADR 0021 k. 5:n
sopimusrivitarkistukset, SR2-kysely, status-sync 2.0 (1480), Payment Link (1479) ja `netsuite-reporting` (T107). Koodilukua; graphify-kysely ensin.
**Valmis kun** jokaisesta lukijasta on kirjattu, ohittaako se rivit, ja vääriin tulkintoihin on tehty oma tehtävä.

### [ ] T138 — Poista KK2 ja KK4 netsuite-reporting-työkalusta (cf-gbb-tools, ADR 0013 k. 13, ADR 0017)

**Ehdotus 7.12.2026 (käyttäjä hyväksyi suunnan, määrittely ja grill vielä tekemättä).** Poikkeamaraportin tarkoitus on antaa
asiakaspalvelun varmistaa, että NetSuitessa on kaikki kunnossa tulevaa kuukausiajoa ja laskutusajoa varten. KK2 ja KK4 lukevat vain
kauppakirjan lähetysehtoja (`liab_settle_method`, `bill_of_sale_sent_to_user`, `no_bill_of_sale_to_user`, `all_lease_fees_paid`), joten
kumpikaan ei kerro ajon oikeellisuudesta (*päätelty koodista*: `checks/kk2.ts`, `checks/kk4.ts`; ei todennettu, lukeeko jokin ajo
`all_lease_fees_paid`-lippua).

**Tilanne raportissa 7.12.2026 (tuotanto, `?fresh=1`):** 2 823 riviä, joista avoimia 1 363. KK4 837 ja KK2 331 (+1 kuitattu testipyörä)
eli 1 168 riviä peittää muun raportin; ilman niitä avoimia on noin 195.
- **KK4** = maksamattomien vuokralaskujen takia odottava kauppakirja. ADR 0013 k. 10: odotus päättyy itsestään. On seurantalista (ADR 0017
  P18) ja perintää, jonka erääntyneiden laskujen työkalu jo näyttää. 318 pyörää päättyi 9/2025; LU1:n 94 rivistä 92 on samoja pyöriä.
- **KK2** = tapa 8 ilman asiakaspalvelun päätöstä. 319/331 päättyi 4–6/2026 (touko 221). Kertapäätösjono, ei toistuva poikkeama.

**Kaizen-peruste:** poistaa kaksi tarkistusta, ei lisää mitään. Samalla P18 toteutuu.

**Mitä poisto koskettaa:**
- cf-gbb-tools: `registry.ts`, `checks/kk2.ts`, `checks/kk4.ts` ja niiden testit; tuotannon kuittaukset (KK2: 1 testikuittaus) jäävät KV:hen kuolleina, tarkista siivous.
- Tämä repo: `docs/poikkeamaraportointi-vaatimukset.md` (KK2, KK4; poistetut ehdokkaat -taulukkoon), ADR 0013 k. 13 (raportti asiakaspalvelulle), ADR 0017 (P2:n toimialalista: kauppakirja), T107:n laskenta (56 määriteltyä tarkistusta → 54).
- Käsittelemättä jäävät pyörät: KK2:n 331 tapa 8 -pyörää eivät saa kauppakirjaa ennen päätöstä. **Erillinen kertapäätös koko joukolle** (asiakaspalvelu): lähetetäänkö kauppakirja (tapa korjataan CSV:llä) vai ei (esto). Ei kuuluu tähän tehtävään, mutta ei saa unohtua.

**Seuraavat askeleet:** `/grill-with-docs` (koskee ADR:ää), käyttäjä määrittelee muutoksen, sitten sibling-change `mode: "change"`.
**Valmis kun** KK2 ja KK4 ovat poissa tuotannon raportista, dokumentit vastaavat ja KK2-joukon kertapäätös on kirjattu (oma tehtävä, jos se halutaan seurantaan).

### [ ] T73 — SR2 käsin jokaisen siirto- tai pakettiCR-ajon jälkeen (kunnes T71 on tuotannossa)

Kysely löydöksessä. 1199 ajaa 6 tunnin välein. Tarkista ainakin päivinä, jolloin tyypin 1, 9 tai 13 CR:iä on käsitelty. **Valmis kun** T71 on valmis.

> [!NOTE]
> **28.10.2026:** SR2 palauttaa vain **B033217** (22039 / 76654, item 31), joka on T72:ssa. Tyypin 1/9/13 CR:iä ei ole käsitelty 26.10. korjausten jälkeen.
> **Jonossa 3 uutta tyypin 13 pakettia** (luotu 28.10. 16:05, Pending, uusi asiakas `portal-company-4lgnos3o3xtd`, `official_end` 31.10.2026), kaikki **OOMI**, ja jokaisella on
> viimeisen kuun osarivit, eli sama kuvio kuin B044562:lla ja B037449:llä:
> | CR | Pyörä | Päärivit (30/31) | Osarivit (30/31) |
> |---|---|---|---|
> | 7492 | B044307 | 108336/108337 → 29.2.2028 | 108338/108339, 3/2028 |
> | 7493 | B044317 | 108374/108375 → 30.4.2027 | 108376/108377, 5/2027 |
> | 7494 | B044251 | 108128/108129 → 30.4.2029 | 108130/108131, 5/2029 |
> Odotus ennen T71:tä: kloonit kattavat viimeisen kuun, ja osarivit jäävät aktiivisiksi. Tupla alkaisi aikaisintaan 5/2027, joten korjaus ehtii ajon jälkeen.
> **Aja SR2 uudelleen, kun 7492–7494 ovat Done**, ja korjaa kuten B044562: kloonien loppu viimeisen täyden kuun loppuun, osarivit jäävät.
> Error-tilassa ovat yhä 7399 (B026067, 26.10.) ja 4652 (B039986, 7/2026). Ne on jätetty käsittelemättä.
> **5.11.2026 ajettu SR2:** B033217 on poistunut. Jäljellä 4 pyörää: 7492–7494 (B044307, B044317, B044251) ja 30.10. paketti B029344. Kaikissa tupla alkaa vasta 2027–2029.

#### Lokiote: SR2-ajo 1.11.2026

| Pyörä | Item | Rivit | Päällekkäisyys | Tila |
|---|---|---|---|---|
| B033217 | 31 | 22039 / 76654 | 31.10.2026– | Tunnettu, **T72** |
| B044251 | 30, 31 | 108130/116649, 108131/116650 | 1.5.2029– | CR 7494, odotettu (28.10. ennuste) |
| B044307 | 30, 31 | 108338/116647, 108339/116648 | 1.3.2028– | CR 7492, odotettu |
| B044317 | 30, 31 | 108376/116651, 108377/116652 | 1.5.2027– | CR 7493, odotettu |
| **B029344** | 30, 31 | 71850/116700, 71851/116699 | **1.1.2027–28.2.2027** | **Uusi**, 30.10. paketti (CR 7608–7610) |

17 uudesta paketista vain yksi (B029344) tuotti tuplan. **Yksikään tupla ei osu marraskuuhun**, joten 1.11. palkka-CSV ei ole vaarassa.
Korjaus kuten B044562: kloonien loppu viimeisen täyden kuun loppuun, osarivit jäävät. Odottaa T71:tä.

### [ ] T76 — Hyvitys-CR:ien yli- ja alihyvitysten jälkikorjaus (taloustiimi)

ADR 0023 k. 6. [Löydös](findings/2026-09-23-hyvitys-cr-14-15-9-credit-memot.md). Tilanne todennettu SuiteQL:llä 7.12.2026;
taloustiimille tehty korjauslista Excelinä (korjattavat, laskelma nimikkeittäin, tarkistetut).

**Korjattavat** (netto; `externalid` `LISA-<CR>`, älä lähetä asiakkaalle):

| CR | Pyörä | Asiakas | Kohde-CM (kohdistettu laskuun) | Kausi | Toimenpide | Vuokra 30 | Hallinta 31 | Yhteensä |
|---|---|---|---|---|---|---|---|---|
| 6284 | B007914 | Wärtsilä Finland Oy | CRMGBF0003724 (INVGBF1043348) | 10/2026 | lisäveloitus | 80,65 | 11,95 | **92,60 €** |
| 5163 | B044906 | Peab Oy | CRMGBF0003671 (INVGBF1046601) | 8/2026 | lisähyvitys | 46,83 | 7,49 | **54,32 €** |
| 4584 | B038663 | Hilti (Suomi) Oy | CRMGBF0003663 (INVGBF1042628) | 7/2026 | lisähyvitys | 41,63 | 6,66 | **48,29 €** |
| 4451 | B040578 | John Deere Forestry Oy | CRMGBF0003667 (INVGBF1042655) | 7/2026 | lisähyvitys | 29,22 | 4,73 | **33,95 €** |
| 6060 | B017548 | North Rail Oy | CRMGBF0003682 (INVGBF1037432) | 9/2026 | lisähyvitys | 0,00 | 3,99 | **3,99 €** |
| 4998 | B038088 | Oy Apotti Ab | CRMGBF0003672 (INVGBF1039539) | 8/2026 | lisähyvitys | 0,00 | 3,72 | **3,72 €** |

Lisäveloitus yhteensä 92,60 €, lisähyvitykset 144,27 € netto. Ei LISA-asiakirjoja 7.12. mennessä.

- **6284:** lokakuuta ei laskutettu: rivit 66694/31989 päättyivät 30.9. (keskenkauden lunastus CR 6197), pyörä ei ole
  kokoomalaskun INVGBF1042980 488 rivillä, ja käsittelijä kirjasi CR:n lokiin varoituksen "no billing history … 2026-10-01".
- **OOMI (5163, 4584, 4451, 4998):** hyvitetty kuukausi laskutettiin täyden rivin hinnalla (laskutushistoria), vanha
  `handler_hyvitys` hinnoitteli sen tulevan osarivin hinnalla. CR-notet vahvistavat hyvitettävän kuukauden: 4584 "07/2026
  laskutettu, 08/2026 ei laskutettu", 4451 "07/2026 laskutettu - 08/2026 ei laskutettu", 5163 ja 4998 "08/2026 laskutettu";
  CM:t hyvittävät juuri nämä kuukaudet, eikä laskuttamatonta kuukautta ole hyvitetty. 4998:n vuokra on hyvitetty oikein.
- **Hilti (4584):** heinäkuu on kokoomalaskuilla INVGBF1034954 ja INVGBF1035398, joilla toimistomaksu on keskiarvo
  12,09 / 12,75 € pyörältä; laskuriviä ei voi sitoa pyörään. **Päätös 7.12.:** oikea hinta on sopimusrivin 12,90 € (ADR 0023 k. 8).
- **6060:** hallintamaksu laskutettu 15,94 (INVGBF1037432), hyvitetty 11,95.

**Tarkistettu, ei korjattavaa:**
- CR 6313 (B040630): tupla-CM CRMGBF0003754 kumottu 25.9. laskulla INVGBF1043416; hyvitetty netto 90,56 = laskutettu lokakuu.
- CR 6330 (B018137): korjattu 7.10. (INVGBF1047122 Sweco Finlandille, CRMGBF0004089 Sweco PM:lle, joka oli laskutettu lokakuusta).
- CR 6154 (B043013): CRMGBF0003692 kumottu laskulla INVGBF1043300; CRMGBF0003695 hyvittää 8/2026 87,80 ja 9/2026 67,32 =
  laskutetut hinnat.
- CR 6350 (B036819): 0,79 € alle 1 €:n rajan.

**Valmis kun** kuusi korjausasiakirjaa on tehty ja CR:ien lokiin kirjattu asiakirjan numero (ADR 0023 k. 7; CR:t ovat jo Done).

### [ ] T77 — CR 7467 (Notion 1527, pyörä 46553, 7–9/2026): hyvitys käsin

ADR 0023 k. 3, 7. Heinäkuu ja elokuu laskutettiin samalla jaksolla 1.8.2026. Tee hyvitys käsin todellisen laskurivin hinnalla,
kirjaa asiakirjan numero CR:n lokiin ja aseta CR Done. **Määräaika** 1.11. kuukausiajo (RI8 lukee Done-tilaiset tyypin 11 CR:t).

### [ ] T98 — B040064: peruttu 2C jätti rekisterin, sopimusrivit ja raportoinnin eri linjoille

Syntyi T87:n päätteeksi 3.11.2026. **Ei kiireellinen rahassa — laskutus on jo kuitattu — mutta tiedot ovat ristiriidassa.**

Ketju: CR **7365** (*Notion-1228 - 2D*, tyyppi 2) meni Doneksi 22.10. virallisella loppupäivällä **30.11.2026**.
CR **7465** (*Notion-1128 - 2C*) loi korjauksen loppupäiväksi **31.10.2026** (CR-muistiinpano: *"aiemmin päätetty
virheellisesti per 30.11.2026"*), mutta se jäi Erroriin eikä koskaan ajanut — ja se on nyt Cancelled. Sen
hyvityspuoli ajoi silti: **CR 7466** hyvitti 11/2026 (CRMGBF0004215, −113,36 €) ja **CR 7547** hyvitti 10/2026
(CRMGBF0004236, −113,36 €), molemmat Tapojärvi Oy:lle, molemmat tilassa Open.

| Mitä | Mitä data sanoo | Seuraus |
|---|---|---|
| Rekisteri | `subsc_end_date` **31.10.2026**, status 3, tapa 5, `settled_at`/`decided_at` 22.10., `date_to_non_active` 30.10. | — |
| Sopimusrivit 93212/93213 | päättyvät **30.11.2026**, rivitila 1, laskutettu 10/2026 ja 11/2026 | riviä ei koskaan katkaistu 31.10:een, koska 7465 ei ajanut |
| RI 11/2026 (182914) | **tila 1 Active**, 80,6454 | marraskuun palkkavähennys **meni 1.11. CSV:hen**, vaikka marraskuu hyvitettiin työnantajalle |
| RI 12/2026 (154429) | tila 4 Ended | raportointi luki rivien 30.11. loppua, ei rekisterin 31.10:tä |
| Hyvitys 10/2026 | CRMGBF0004236 −113,36 € | **jos oikea loppu on 31.10., lokakuu on aito vuokrakuukausi** → näyttää ylihyvitykseltä (T76:n luokka) |

**Päätettävää kolme:**
1. Katkaistaanko rivit 93212/93213 käsin 31.10.2026:een? Laskutukseen se ei enää vaikuta (joulukuuta ei kateta),
   mutta rekisteri ja rivit ovat eri linjoilla, ja raportointi lukee rivejä.
2. Korjataanko RI 182914 (11/2026) Endediksi tai Deletediksi ja ilmoitetaanko palkkahallinnolle, vai jääkö
   marraskuun vähennys voimaan? Nyt työnantaja sai hyvityksen ja työntekijä vähennyksen samalta kuulta.
3. **Onko lokakuun hyvitys oikein?** Tarkista Notion-1128:sta, mihin päivään palautus sovittiin. Jos 31.10.,
   CRMGBF0004236 on lisäveloitettava takaisin (113,36 €).

Lisäksi pyörällä on rivit **93214 ja 93215** (alku 1.1.2028, loppu 30.11.2026, rivitila 1) — T92:n kuvio, mutta
T92:n tarkistuskysely ei nähnyt niitä, koska se rajaa Active-pyöriin ja tämä on status 3. Skripti 702 sulkee ne
1.12., joten ne eivät vaadi toimenpidettä — mutta **T92:n kysely kannattaa ajaa ilman status-rajausta.**

**Valmis kun** kolme päätöstä on tehty ja tehdyt korjaukset todennettu SuiteQL:llä.

### [ ] T91 — B027115: vuokrarivi päättyi 31.10.2026 ilman jatkoa, hallintamaksu jatkuu

Vuokrarivi 71520 (item 30, 1.7.–31.10.2026) laskutettiin 7–10/2026 ja suljettiin automaattisesti
1.11.2026 (rivitila 2). Hallintamaksurivi 71522 (item 31, 1.7.2026–30.4.2027) on rivitilassa 1, ja
1.11. laskutusmoottori laskutti sille myös joulukuun 2026 (`INVGBF1050694`, 9,5618 € netto).

> [!IMPORTANT]
> **Ratkaistu 1.11.2026 (Notion 1211, käyttäjä): Piia Nattilan palkaton jakso 1.10.2026–30.4.2027,
> ja laskutustauko koskee sekä vuokra- että hallintamaksuriviä.** Tauko kestää sopimuksen
> loppuun asti (`subsc_end_date` = 30.4.2027), joten jatkovuokrariviä ei tarvita (vastaa B016051 / T17).
>
> **Tilanne todennettu SuiteQL:llä 5.11.2026:**
> - Marraskuun RI-rivi 172974 käännettiin käsin tilaan **3 (Paused)** 1.11. ennen palkka-CSV:tä, joten
>   palkkavähennyksiin se ei mennyt.
> - Laskutus: marraskuu laskutettiin laskulla `INVGBF1047100` (9,5618 €) ja joulukuu laskulla `INVGBF1050694` (9,5618 €).
>
> **Jäljellä olevat toimenpiteet:**
> 1. **Sulje hallintamaksurivi 71522** NetSuitessa loppupäivään **30.09.2026** (tai aseta rivitila 2 / Closed),
>    jotta 1.12. ajo ei laskuta tammikuuta 2027.
> 2. **Hyvitä marras- ja joulukuun hallintamaksut:** yhteensä 2 × 9,5618 € = **19,12 € netto (24,00 € brutto)**
>    Esperi Care Oy:lle (kohdistus laskuille `INVGBF1047100` ja `INVGBF1050694`).
> 3. Päätös: pideneekö sopimus palkattoman jakson verran (7 kk) 30.11.2027 asti vai päättyykö 30.4.2027.

**Valmis kun** rivi 71522 on suljettu ja marras- ja joulukuun hallintamaksut (19,12 €) on hyvitetty.

---

## Lunastus, maksulinkki ja jälkiveloitus

### [ ] T144 — Kirjasto: tapa 9 `term_end_unpaid` (netsuite-subscrption-cr-scripts, `gbb-lib/gbb_lunastus_lib.js`)

**Päätös 9.12.2026:** [ADR 0009](docs/adr/0009-kauden-lopun-lunastus.md) k. 6 b, CONTEXT § *Päättynyt maksamatta*. Listan arvo 9 todennettu NetSuitessa 9.12.
Hyväksymiskriteerit:
- [ ] `SELVITYSTAPA.TERM_END_UNPAID = 9`. Ei lisätä `MAKSUTTOMAT_SELVITYSTAVAT`-listaan.
- [ ] `tunnistuspaiva` palauttaa päivän, kun velvoitteet on hoidettu **tai** tapa on 9 (nyt `:364` vaatii hoidettu).
- [ ] `onkoVelvoitteetHoidettu` = epätosi, kun tapa 9 eikä `liab_settled_at`:ia eikä `paid_at`:ia; tosi, kun tapa 9 ja `paid_at`.
- [ ] `kohdestatus(9)` = 2 (nykyinen oletushaara).
- [ ] Testit edellisille; tavat 1–8 ennallaan. `VERSION` nousee.
- [ ] Ladataan ennen T145:tä (1480 käyttää kirjastoa).
- [x] 9.12. Toteutettu ja katselmoitu (kehitys 2 kierrosta, dokumentaatio 3), testit 155/155. PR [#20](https://github.com/GobybikeFinland/netsuite-subscrption-cr-scripts/pull/20) auki, commit `d49c30d`. 9.12.: tavan 9 pyöriä 0, joten lataus ei käännä yhtään statusta.
- [x] 9.12. PR #20 yhdistetty, paikallinen `main` = origin (`6327442`).
- [x] 9.12. 14:44 ladattu File Cabinetiin (`/SuiteScripts/gbb-lib/gbb_lunastus_lib.js`, tiedosto 470259). Koko 22 849 tavua = repon `main` (LF, versio 1.3.0); vanha 21 949. Sisältöä ei luettu NetSuitesta.
- [ ] Tarkista seuraavan 1480-ajon lokista (`scriptnote`): `gbb_lunastus_lib=1.3.0`.

### [ ] T145 — 1480: tapa 9 OOMI-haaraan, vaihto 9 → 1 ja IC-vaihe (netsuite-bike-redemption-status-sync-rss2)

**Päätös 9.12.2026:** ADR 0009 k. 6 b, ADR 0015 k. 12 poikkeus. Vaatii T144:n.
Hyväksymiskriteerit (`gbb_rss2_paatos.js`, `gbb_mr_redemption_sync2.js`):
- [ ] Vaihe 2a: OOMI, tapa tyhjä, status 1, kauden loppu → `paid_at` täytetty: tapa 1 ja `liab_settled_at` = tunnistuspäivä (ennallaan); `paid_at` tyhjä: **tapa 9, `liab_settled_at` tyhjä**.
- [ ] Tapa 9 ja `paid_at` täytetty (myös samassa ajossa vaiheessa 1 kirjoitettu), millä tahansa statuksella → tapa 1 ja `liab_settled_at` = `paid_at`.
- [ ] Valintaan tapa 9 -pyörät, joilla `paid_at` on jo täytetty (keskeytynyt vaihto korjaantuu). Nykyinen valinta 1 (`:286-291`) kattaa jo `paid_at` tyhjä + maksutodiste.
- [ ] Vaihe 4: tapa 9 käsitellään kuin tyhjä tapa → IC-päivä ja -hinta tyhjennetään, ellei `ic_redemption_done` = T. Valinta (`:317-319`) ottaa tapa 9 -pyörät, joilla IC-päivä on.
- [ ] Vaihe 2b ei koske tapaa 9. Vaihe 3 ennallaan (vain eteenpäin).
- [ ] Testit: tapa 9 ilman maksua → status 2, ei IC:tä; myöhästynyt maksu status 2 -pyörällä → tapa 1, `liab_settled_at` = maksupäivä, IC-päivä = `LAST_DAY(päättymisajankohta)`; OOMI maksettu → ennallaan; tapa 9 + IC-päivä → tyhjennys.
- [x] 9.12. Toteutettu ja katselmoitu (kehitys 2 kierrosta, dokumentaatio 2), testit 75/75. Uusi vaihe 1b (9 → 1), 2a haarautuu maksun mukaan, vaihe 4 ohittaa tavan 9, valinta M laajennettu. PR [#7](https://github.com/GobybikeFinland/netsuite-bike-redemption-status-sync/pull/7), commit `08c3f45`. Valinnan M SQL ajettu NetSuitessa lukukyselynä 9.12.: kelpaa, 1 osuma.
- [x] 9.12. PR #7 yhdistetty (squash), paikallinen `master` = origin (`22e7edf`).
- [x] 9.12. 15:42 ladattu File Cabinetiin (`/SuiteScripts/gbb-redemption-sync-2/`): `gbb_mr_redemption_sync2.js` 31 044 tavua (tiedosto 499674), `gbb_rss2_paatos.js` 26 103 tavua (499675) = repon `master` (LF). Sisältöä ei luettu NetSuitesta.
- [ ] Tarkista 10.12. 1480-ajon `run complete` -rivillä (`scriptnote`) laskurit `tapa9`/`tapa9to1` (0 on oikein, jos uusia ei ole).
- [x] 9.12. Vanhentuneet: 1440:n kolme dokumenttia poistetaan ja linkit korjataan, PR [#8](https://github.com/GobybikeFinland/netsuite-bike-redemption-status-sync/pull/8) auki (`795b225`). `docs/superpowers/` jää (1458:n selvitys, 1458 tuotannossa).

### [ ] T146 — lu8 ja ic4: tavan 9 rajaus (cf-gbb-tools, `netsuite-reporting/checks`)

**Päätös 9.12.2026:** ei uutta tarkistusta eikä rästilistaa; olemassa olevat eivät saa hälyttää tavasta 9.
- [ ] lu8: `NOT IN (5, 8)` → `NOT IN (5, 8, 9)`.
- [ ] ic4: tapa 9 rajataan pois.
- [ ] Testit kummallekin. Ei riipu T144–T145:stä.
- [x] 9.12. Toteutettu (kehitys 2 kierrosta, dokumentaatio 1), `npm test` 1422/1422. lu8 `NOT IN (5, 8, 9)`, ic4 `<> 9`, ARCHITECTURE.md päivitetty. Muita tavasta 9 väärin hälyttäviä tarkistuksia ei löytynyt (päätelty SQL:stä). PR [#71](https://github.com/GobybikeFinland/cf-gbb-tools/pull/71) → `dev` (`368ce02`, pohja `origin/dev` 133f31b).
- [x] 9.12. PR #71 yhdistetty `dev`:iin, paikallinen `dev` = origin (`0b762e6`).
- [ ] Tuotantoon seuraavassa dev → master -PR:ssä.
- [ ] Päätä 9.12. `staleCandidates`: cf-gbb-toolsin omat `docs/adr/0001–0007` (sovelluksen ratkaisut, ei netsuite-managerissa; numerot 0006/0007 menevät sekaisin netsuite-managerin kanssa).

### [ ] T147 — Kauppakirja: yritysasiakkaan maksama lunastus ei saa kauppakirjaa (netsuite-send-bill-of-sale-pdf)

**Päätös 9.12.2026:** [ADR 0013](docs/adr/0013-kauppakirjan-lahetys.md) k. 14, kaikki pyörät, vain tulevat lähetykset.
- [ ] Tapa 1: jos maksettu lunastuslasku (`fetchInvoiceRows`, `gbb-mr-send-bill-of-sale-pdf.js:238`) on yritysasiakkaalle (`customer.isperson = F`), pyörä ohitetaan `BOS_SKIP`-lokirivillä eikä kenttiä kirjoiteta.
- [x] 9.12. Todennettu: Paylinkin (Completed, SO-tyyppi 3/4) laskuista 11 818 on henkilöasiakkaalle, 1 yritysasiakkaalle: *TEMP customer* (B046480, 17.9.2026, kauppakirja lähetetty; TEMP customerilla kaikkiaan 6 lunastuslaskua 5–9/2026). Käyttäjän päätös 9.12.: ei poikkeusta, TEMP customer -pyörä ohitetaan kuten muutkin yrityslaskut (kauppakirja tarvittaessa käsin). 9.12. data: yritys maksoi 125 pyörällä, joista 108 sai kauppakirjan (päättyneet 1.6. alkaen).
- [ ] Testi. Ei riipu T144–T146:sta.
- [x] 9.12. Toteutettu (kehitys 2 kierrosta, dokumentaatio 2), `npm test` 29/29: `fetchInvoiceRows` hakee `customer.isperson`, `resolveBillOfSalePrice` ohittaa syyllä `company_payer` (myös kun arvo puuttuu). PR [#4](https://github.com/GobybikeFinland/netsuite-send-bill-of-sale-pdf/pull/4) (`21ebffa`). Kysely ajettu NetSuitessa 9.12. B046480:lle: `isperson` palautuu muodossa 'F'.
- [x] 9.12. PR #4 yhdistetty, paikallinen `master` = origin (`0978dcc`).
- [x] 9.12. Ladattu File Cabinetiin, koot todennettu `file`-taulusta: `gbb-mr-send-bill-of-sale-pdf.js` 16 781 tavua (file 539156), `lib_bill_of_sale.js` 8 512 tavua (file 539157).
- [ ] Seuraavan kauppakirja-ajon lokista: ajo ilman virhettä; yrityksen maksamalla pyörällä `BOS_SKIP … reason=company_payer`.

### [ ] T148 — Joulukuun 51 OOMI-pyörää tapa 1 → 9 (CSV-import), vasta kun T144 ja T145 ovat tuotannossa

**Päätös 9.12.2026:** ADR 0009 *Seuraukset*. 9.12.: 51 pyörää (esim. B042751), kaikilla IC-päivä, 0 IC-käsiteltyä, 0 kauppakirjaa.
- [ ] Taloustiimille tiedoksi heti: näitä ei IC-käsitellä ennen importtia.
- [ ] Kohde importtipäivänä uudelleen kyselyllä: OOMI, tapa 1, `paid_at` tyhjä, `subsc_end_date` ≥ 1.12.2026 (tarkista myös työnantajan lasku, ettei maksettua siirretä).
- [ ] CSV: tapa 9, `liab_settled_at` tyhjäksi (puolipiste, DD.MM.YYYY).
- [ ] Seuraavan 1480-ajon jälkeen: IC-päivä ja -hinta tyhjiä, status 2.

### [ ] T102 — Jälkiveloituksen kaksoislasku: korjaa `handler_jalki` ja `cr_scheduler` (cr-scripts, erillinen istunto), **ennen 10.12.**

**Löydös 10.11.2026:** [`findings/2026-11-10-jalkiveloitus-kaksoislasku-governance.md`](findings/2026-11-10-jalkiveloitus-kaksoislasku-governance.md).
1199 katkesi 5.11. governance-rajaan (`Usage Limit Exceeded`) heti CR 7779:n laskun jälkeen. Seuraava ajo teki CR:n uudelleen, ja B023108:lle syntyi
kaksi laskua (INVGBF1050845 ja INVGBF1050846). Kumpikaan vahti ei näe tyypin 7 laskuja.
**Päätetty suunta 10.11.:** CR varataan tilaan 3 In Progress ennen handleria, ja scheduler saa governance-lattian.
Jumiutunut In Progress -CR vaatii ihmisen tarkistuksen (tarkoituksella, tupla on pahempi).
- [x] 10.11. Sisarrepotarkistukset: UE:t reagoivat vain siirtymään Doneen, dispatcher on ainoa tuotantopolku, ei handlerin itsehakuja.
- [x] 10.11. Korjaus A (kirjoitettu, tarkistettu, **ei commitoitu eikä ladattu NetSuiteen**): status-vahti (vain Pending) ja varaus tilaan 3 (`cr_dispatcher.js`).
- [x] 10.11. Korjaus B (kirjoitettu, tarkistettu, **ei commitoitu eikä ladattu**): `MIN_USAGE = 1000` (`cr_scheduler.js`). Kulutus per CR on arvio, mittaa ensimmäisessä ajossa.
- [x] 10.11. cr-scripts-dokumentaatio päivitetty (CLAUDE.md, CHANGELOG, README, docs/scripts, fields-reference). Kirjoitettu diffistä, ei todennettu NetSuitessa.
- [x] 10.11. Ladattu File Cabinetiin (`/SuiteScripts/gbb-cr-processor/`, tiedostot 183790 ja 183791, muokattu 10.11.). Todennettu vain koon ja päiväyksen perusteella: koot 5941 ja 4116 täsmäävät tavu tavulta repon uusiin versioihin, vanhan latauspuun koot ovat 4905 ja 3431. Sisältöä ei luettu, koska `ns_getFile` ei saa kansiota (ei Allowed Paths -listalla).
- [x] 10.11. Käyttäjä takaa, ettei CR-tietueella ole työnkulkua. Lähteettömiä UE-skriptejä ei ole erikseen tarkistettu.
- [x] 10.11. Commit `8bac4c1` ja push haaraan `fix/cr-in-progress-claim-governance-floor` (9 tiedostoa). Haara on pushattu, mutta **PR on luomatta ja `main` ei sisällä muutosta**.
- [x] 10.11. PR #15 yhdistetty `main`iin (merge-commit `bcdafa5`). `main` vastaa nyt NetSuiteen ladattua koodia.
- [ ] Sisarrepojen ja reunatapausten muutokset ovat omina tehtävinään: T103 (status-sync 2.0), T104 (maksulinkki), T105 (`handler_konserni_alustus`), T106 (cf-gbb-tools). Kunnes T103 ja T104 ovat tuotannossa: selvitä tilaan 3 jääneet CR:t ennen yöajoa 00:30.
- [ ] Ajon jälkeen: lokissa rivi `Governance floor reached`, ja yksikään CR ei jää tilaan 3 onnistuneen ajon jälkeen.
- [ ] Kysely: tilassa 3 yli tunnin olleet CR:t kuukausitarkistuslistalle (`queries/kuukausiajo-tarkistuslista.md`).
- [ ] Valinnainen: memo-merkki `CR <id>` laskulle (`handler_jalki.js:149`), vain jos jumiutuneita tulee usein.
- [x] 10.11. Samanpäiväiset tuplat B018026, B026535 ja B039531: **ei skriptivirhe, ei hyvitettävää.** Laskut ovat INVGBB-laskuja (ei INVGBF), luotu käsin tehdyistä myyntitilauksista 6–10 s välein ja kattavat eri kuukaudet (välikuukausien ennakot), kaikki Paid In Full. Lähde: NetSuite-agentti 10.11., laskutiedot tarkistettu SuiteQL:llä.
- [x] 10.11. B005391 (INVGBF1050750, 116,21 €) ja B008847 (INVGBF1050814, 115,46 €): **aiheelliset jälkiveloituslaskut, ei hyvitettävää.** Paylink-lunastus oli lunastushinta miinus 80,00 € brutto (ADR 0012), joten laskut kattavat erotuksen. Kukaan ei ole maksanut kahdesti, laskut luotu kerran. Hyvitys jättäisi 80 € kattamatta.

### [ ] T103 — status-sync 2.0 (1480): lue CR-tila 3 (In Progress) kauden loppu -päättelyssä (netsuite-bike-redemption-status-sync-rss2, erillinen istunto)

**Tausta:** T102 (10.11.) otti CR-tilan 3 käyttöön. Tilaan 3 jäänyt (jumittunut) CR putoaa pois `gbb_mr_redemption_sync2.js:385`:n ehdosta `cr_2_10 IN (1, 2, 6)`. Silloin pyörä tulkitaan kauden loppu -pyöräksi, ja OOMI-haara voi merkitä sen lunastetuksi ilman maksua.
- [ ] Lisää 3 listaan (harkitse myös 5, joka on jo samassa asemassa). Tarkista muut CR-tilaehdot samassa tiedostossa (`:143` on `status = 2`, ei vaikutusta).
- [ ] Yksikkötesti tai kyselytarkistus, ja lataus tuotantoon ennen 10.12.
Löydös: [`findings/2026-11-10-jalkiveloitus-kaksoislasku-governance.md`](findings/2026-11-10-jalkiveloitus-kaksoislasku-governance.md). Riippuvuuslähde: sisarrepotarkistus 10.11., luettu koodista, ei ajettu.

### [ ] T104 — Maksulinkki (1479): lue CR-tila 3 S5-jälkiveloitustunnistuksessa (netstuite-send-end-redemption-payment-link, erillinen istunto)

**Tausta:** `gbb_mr_send_end_redemption_paylink.js:159` tunnistaa jälkiveloituksen tyypin 7 pidennys-CR:stä ehdolla `status IN (1, 2)`. Tilaan 3 jumittunut pidennys-CR ei estä linkin lähetystä, joten linkki voi lähteä väärällä hinnalla (sama ongelmaluokka kuin T30–T38).
- [ ] Muuta `IN (1, 2)` muotoon `IN (1, 2, 3)`. Tarkista, että `:165-167` (`cr_2_10`, `status <> 7`) ei muutu.
- [ ] Lataus tuotantoon ennen seuraavaa linkkiajoa.

### [ ] T105 — `handler_konserni_alustus.js:388` luo tuplan jatko-CR:n, jos tyypin 13 ajo katkeaa (cr-scripts, erillinen istunto, matala kiire)

**Tausta:** `createOrReuseDownstreamCR` hakee uudelleenkäytettävän jatko-CR:n ehdolla `status = 1 AND closed_date IS NULL`. Tilaan 3 jäänyt jatko-CR ei löydy, ja uusi tyypin 13 CR luo toisen. Reunatapaus: tapahtuu vain, jos tyypin 13 ajo katkeaa. Löytyi 10.11. tarkistuksessa.
- [ ] Päätä: lisätäänkö 3 hakuun vai hyväksytäänkö reunatapaus (jumittunut CR vaatii joka tapauksessa ihmisen tarkistuksen).

### [ ] T106 — cf-gbb-tools: tilaan 3 jäänyt CR ei hälytä eikä näy hakutyökalussa (cf-gbb-tools, erillinen istunto)

**Tausta:** sisarrepotarkistus 10.11., luettu koodista:
- `netsuite-alerts/queries.ts:228`: hälytys `IN (1, 5)` ei näe tilaa 3, joten jumittunut CR ei hälytä.
- `subscription-change-requests/queries.ts:207` ja `bike-search.ts:202`: auki olevat CR:t `IN (1,5,6) OR closed_date >= …`, joten tila 3 ilman `closed_date`:a ei näy.
- Tarkistukset `lu1`, `lu9`, `ml3`, `ml4`, `ex1`, `kl3`, `lu15` (`IN (1,2)` tai `= 1`): antavat väärän "CR puuttuu" -löydöksen tilaan 3 jääneelle CR:lle. `lu14` ja `kl2` (`<> 7`) eivät muutu.
- [ ] Lisää 3 hälytykseen ja CR-hakuun. Päätä, korjataanko tarkistukset vai pidetäänkö jumittunut CR omana hälytyksenään (esim. tila 3 yli tunnin).

### [ ] T107 — netsuite-reporting-työkalun on sisällettävä kaikki määritellyt tarkistukset (cf-gbb-tools, erillinen istunto)

**Tausta:** T51 arkistoitiin 10.11.2026 (raportointi on netsuite-reporting-työkalu, erillistä raporttia ei tehdä), mutta työkalun on silti katettava koko määrittely
[`docs/poikkeamaraportointi-vaatimukset.md`](docs/poikkeamaraportointi-vaatimukset.md).
**Vertailu 10.11.2026** (tarkistus-ID:t vaatimustaulukoissa vs. `cf-gbb-tools/src/app/lib/tools/netsuite-reporting/checks/*.ts`, vain tiedostojen olemassaolo):
määritelty 56, koodissa 32, **puuttuu 24**. Ei todennettu: vastaako olemassa olevien 32:n sisältö määrittelyä.

| Perhe | Puuttuu |
|---|---|
| LU | LU18 (voimassa kunnes T11) |
| KL | KL4 |
| EX | EX3 |
| KK | KK1, KK5 |
| VV | VV1 |
| RI | RI1–RI9 (T100 kattaa RI3, RI4, RI9) |
| SR | SR1–SR3 (T100 kattaa SR3, SR1/SR2) |
| CR | CR1 |
| HY | HY1–HY3 |
| AV | AV1, AV2 |

- [ ] Päätä jokaisesta puuttuvasta: toteutetaan, tai poistetaan määrittelystä perusteluineen (esim. KK1 ei ehkä ole SuiteQL:llä havaittavissa, LU18 raukeaa T11:n myötä).
- [ ] Toteuta päätetyt. RI3, RI4, SR3, RI9, SR1/SR2 ja työnantajayhteenveto tehdään T100:ssa, älä tee kahdesti.
- [ ] Tarkista olemassa olevien 32 sisältö ehtoihin nähden (otanta tai kaikki).
- [ ] Lisää vertailu testiksi: jokainen määrittelyn ID on rekisterissä tai merkitty poistetuksi, ettei aukko avaudu uudelleen.
**Valmis kun** jokainen määrittelyn tarkistus on rekisterissä tai poistettu määrittelystä, ja ID-vertailutesti menee läpi.

### [ ] T108 — Extension 2.0 (1437): ota ajastus käyttöön tai päätä sen siirto joulukuulle, **eräpäivä 30.11.2026**

Skripti ajaa kerran kuussa tuotantokirjoituksilla. Tuotantodeploymentin `customdeploy_gbb_sub_extension` ajastus **ei ole päällä** (käyttäjä 10.11.2026).
Marraskuun kohortti ajettiin 4.11. (T61, arkistossa). Ajastus on päättämättä: Monthly, päivä 10, klo 03:00, tai ajastuksen siirto joulukuulle.
- [ ] Päätä ajastus.
- [ ] Aseta ajastus UI:ssa ja tarkista, että parametrit ovat tyhjät ja neljä vanhaa parametria on poistettu (SuiteQL ei näytä kumpaakaan).

**Valmis kun** ajastus on päätetty ja asetettu, ja sen ajo näkyy `scriptnote`ssa (`scripttype = 1437`) summary-rivinä. **Eräpäivä 30.11.2026**, ettei joulukuun ajo jää väliin.

### [ ] T110 — Kauppakirjat nettohinnalla 5.–11.11.2026: uusintalähetys vain päätöksellä (ei eräpäivää)

Kauppakirjan PDF näytti `custrecord_sta_end_redemption_price`-kentän (netto) tekstillä "sis. ALV 25,5 %". Korjaus (netto × 1,255, `VAT_MULTIPLIER` `lib_bill_of_sale.js`:ssä, netsuite-send-bill-of-sale-pdf PR #1) ladattiin File Cabinetiin 11.11.2026. Syy: commit `89e781b` (5.11.) vaihtoi hinnan lähteen haun 793 Amountista nettokenttään. Esimerkki: B044432, netto 139,47 €, maksettu 175,00 €, oikea brutto 175,03 €.
**Laajuus (verified in Brevo + NetSuite):** pohja 808, 5.–11.11. (Helsinki) lähti 256 kauppakirjaa, joista 146 selvitystapa 1 ja hinta > 0 (118 delivered, 22 hardBounce, 4 blocked, 2 softBounce). Päivittäin: 5.11. 7, 6.11. 113 (101 kpl klo 16:00–16:03), 7.11. 15, 9.11. 5, 10.11. 2, 11.11. 4. Muissa 110:ssä PDF näyttää 0,00 €. Testipyörä B017530 pois.
**Vahvistettu liitteestä 11.11.2026 (käyttäjä):** B044432:n Brevo-viestin (lähti 9.11.) PDF näyttää "Sales price (incl. VAT 25.5%) 139,47 €", eli nettohinnan; oikea brutto 175,03 €. Yksittäinen tapaus: muiden PDF:ien summat ovat edelleen pääteltyjä.
**Epävarmaa (inferred):** 5.11.:n 7 kirjaa on voinut lähteä ennen `89e781b`:n käyttöönottoa; 11.11.:n 4 kirjaa riippuu korjauksen latausajasta; ennen 5.11. lähteneiden (850 kpl) hintoja ei tarkistettu (oletus: oikein, koska vanha koodi luki haun 793).
**Päätettävää (päättäjä ei nyt tavoitettavissa):**
1. Lähetetäänkö uusi kauppakirja, ja kenelle (118 toimitettua vai 146)?
2. Kerrotaanko asiakkaalle, että vanha kirja mitätöityy (pohjan 808 teksti ei sano sitä)?
3. Miten 28 bounce/blocked -tapausta käsitellään (ei kirjaa asiakkaalla, osoite selvitettävä)?
4. Rajapäivä (5.11.:n 7 kirjaa).
**Suunnitelma päätöksen jälkeen (päätelty koodista):** (1) lista 146 pyörästä on tallennettu: [`findings/2026-11-11-kauppakirjat-nettohinnalla.csv`](findings/2026-11-11-kauppakirjat-nettohinnalla.csv) (pyörä, lähetysaika, netto, odotettu brutto, Brevo-tila; ei osoitteita; tilanne 11.11., tarkista ennen nollausta lippu ja hinta NetSuitesta; tuotettu pohjalta 808, selvitystapa 1, hinta > 0); (2) nollataan `custrecord_gbb_bill_of_sale_sent_to_user` vain listan pyöriltä, nollaustapa valitaan listan jälkeen (massapäivitys XEDIT, ei CSV-import-skriptejä); (3) testi `test_bike_id` + `dry_run`; (4) 5–10 pyörän erä, tarkistus Brevosta, sitten loput; (5) jälkitarkistus: lippu päällä ja yksi uusi viesti per pyörä. Ajonmuutokset kulkevat sibling-change-työnkulun kautta, jos koodiin kosketaan.
- [ ] Päätös 1–4.
- [x] Avaa yksi liite (B044432, lähti 9.11.) ja varmista, että siinä on 139,47 €. — 11.11.2026: varmistettu, liitteessä 139,47 € (netto) tekstillä "incl. VAT 25.5%".
- [x] Varmista 5.11.:n kirjojen osalta (7 kpl, klo 08:01), oliko `89e781b` jo käytössä. — 11.11.2026: B005004:n liitteessä (Espoo 04.11.2026, omistus 05.11.) on **202,06 €**, ei nettoa 161,29 €. Viesti lähti siis vielä vanhalla koodilla (haun 793 Amount), eikä virhe koske sitä; 5.11.:n 7 kirjaa ovat todennäköisesti oikein (verifioitu vain B005004:stä). Huomio: 202,06 € poikkeaa odotetusta bruttosta 202,42 € (netto × 1,255) 36 senttiä: tarkista B005004:n lasku NetSuitesta (T110:n listan "gross_eur_expected" on laskettu kaavalla, ei laskusta).
- [ ] Rajaa uusintalista: poista 5.11.:n 7 kirjaa (B005004, B005312, B028540, B015145, B030550, B001156, B011776), ellei jonkin liitteen summa osoittaudu nettohinnaksi.
- [ ] Tuota lista ja tee uusintalähetys vain päätöksen jälkeen.

**Valmis kun** päätös on tehty ja kirjattu tähän, ja joko uudet kauppakirjat on lähetetty (jokaisesta yksi uusi Brevo-viesti) tai on päätetty, ettei niitä lähetetä.

### [ ] T83 — cf-gbb-tools: "Huoltohyvitys lunastushinnasta" -kenttä pyörärekisterityökaluun (erillinen istunto, ei takarajaa)

[ADR 0024](docs/adr/0024-huoltohyvitys-keskenkauden-lunastuksessa-ja-lookup-kentta.md), työohje ADR:n kohdassa *Toteutus cf-gbb-toolsissa*.
*Lunastushinta*-osion ylimmäksi riviksi, panelista riippumatta: KS § 11:n kaava (myös keskenkauden lunastukselle), OOMI-poikkeus,
pelkkä brutto, porrastaulu kovakoodattuna 48 arvona. Kaikki statukset.
**Valmis kun** muutos on tuotannossa, vitest kattaa ADR:n testilistan, ja hyvitys täsmää 1479:n `hyvitys`-lokikenttään vähintään kolmella `SENT`-pyörällä.

### [ ] T112 — S10-pyörät: tarkista ja korjaa Staria-hookin pidennykset T111 B:n käyttöönoton jälkeen (ei eräpäivää, alkaa B:n latauksesta)

T111 B (päätös 17.11.2026, vaihtoehto c) kirjoittaa positiivisen huoltosumman portaan ylärajaan myös S10-pyörille.
Staria-hook `sta_ue_bike_register_hook.js:1213–1260` luo pidennysrivit ja IC-laskun, kun summa muuttuu > 0 ja portaan kuukaudet
ylittävät tehdyt pidennykset (päätelty koodista; `ignoreTriggers`-esto todentamatta). Käyttöönoton jälkeen: hae pyörät, joille
1479 kirjasi `S10` ja kirjoitti summan, ja tarkista niiden uudet pidennysrivit (`isprolongation = 'T'`) ja IC-laskut; korjaa
käsin aiheettomat. Kirjaa ensimmäisellä kerralla, laukaisiko kirjoitus hookin lainkaan.

**Laajennus 17.11.2026 (koodikantatarkistus, päätös a = hyväksytään ja seurataan):**
- **Lunastuksen jälkeen saapuva huoltolasku.** `sta_mr_vendor_bill_logic.js:328` lisää laskun huoltosummaan ilman tilarajausta
  (todennettu koodista). Kun 1479 on nostanut negatiivisen summan nollaan, myöhäinen lasku tekee summasta positiivisen ja hook voi
  luoda pidennyksen lunastetulle pyörälle (ennen T111:tä summa olisi jäänyt negatiiviseksi). Tarkista samalla kertaa: ostolaskut
  (`custbody_sta_bike_id`) pyörille, joilla `eredem_link_sent = 'T'`, luotu linkin jälkeen → uudet pidennysrivit/IC-laskut.
  Mittakaava: 15 laskua / 13 linkitettyä pyörää 2.10.–17.11. (yläraja, ajoitusta linkkiin ei eroteltu).
- **Kilpatilanne (päätelty):** 1479 ja ostolaskuskripti lukevat summan ja kirjoittavat absoluuttisen arvon; limittäin ajettuna
  laskun summa tai kulutus häviää. `eredem_payable_net` pysyy oikeana. Tarkista lokista, ajetaanko ne päällekkäin.
- Korjaus lähteessä (ostolaskuskripti ohittaa linkitetyt pyörät, repo `netsuite-staria-suitescripts`) harkitaan vasta, jos
  tapauksia kertyy.

### [ ] T113 — Asiakaspalvelun työkalu keskenkauden lunastuksen maksulinkille hyvitysrivillä (idea, ei eräpäivää)

T111 B rajattiin kauden lopun lunastukseen (1479), päätös 17.11.2026. Keskenkauden lunastuksessa hyvitys on nyt pelkkä näyttö
cf-gbb-toolsissa (ADR 0024 K9). Tavoite: asiakaspalvelu lähettää keskenkauden lunastuksen maksulinkin työkalusta niin, että
Paylink-tilauksella on *Hyvitys*-rivi (kuten T111 A) ja käytetty huoltohyvitys kulutetaan huoltosummasta samalla kaavalla kuin
T111 B:ssä. Todennäköinen paikka cf-gbb-tools (ADR 0024:n näyttö on jo siellä). Kumoaa ADR 0024 K9:n "ei automatisoida" → vaatii
`/grill-with-docs`. Aloitetaan vasta, kun T111 B on tuotannossa ja T112 tarkistettu.

### [ ] T84 — B033466: varkauden lunastus peruttu (pyörä löytyi), seurantapisteet 29.10.–1.11.

Varkaus → CR 7074 (tyyppi 2, "vakuutus") + 7075 (tyyppi 11, CRMGBF0004049 −230,92) Done 6.10. → pyörä löytyi.
**Peruttu 27.–28.10.:** rekisteri palautettu (Active, `subsc_end_date` 30.11., tapa/`settled_at`/`decided_at`/`date_to_non_active` tyhjät),
RI 153082 (2026-11 Ended) → Deleted, WARNING-RI 155084 → Active, CR:t 7074 ja 7075 → Cancelled (SuiteQL 28.10.),
talous: kumoava lasku INVGBF1047148 (+230,92, loka–marras) ja käsittelykulun hyvitys CRMGBB0002772 (−200).
Ennen CR:ien perumista 1479 olisi ohittanut pyörän (`cr_2_10`) ja 1480 pitänyt sitä ennenaikaisena (ei kauden lopun vaihetta 2).

- [x] **to 29.10. aamu:** `ic_redemption_dt` (30.09.2026) ja `ic_redemption_pr` (269,10) — 1480:n pitäisi tyhjentää ne yöllä
  **Todennettu 30.10.2026: molemmat tyhjiä**, status 1, tapa tyhjä.
  (vaihe 4, ei tapaa; päätelty koodista). Käyttäjä varmistaa IC-tilanteen taloustiimiltä ennen IC-ajoa (haku 797, raja 31.10.).
- [x] **pe 30.10. klo 8 jälkeen:** 1479 `SENT B033466`, hinta 108,87 € (huoltosumma 0, ei pidennystä). Valintaehdot todennettu SuiteQL:llä 28.10.
  **Todennettu 30.10.2026:** `SENT B033466`, `hinta_netto=108.87`, linkki 136,63 € brutto, eräpäivä 30.11., Paylink 360965, Brevo ok, `eheys` tyhjä, `link_sent` = T.
- [x] **1.11. ri_update:** RI 155084 (`WARNING_BIKE-33466_2026-11`) saa `lease_fee_vat0` = 80,64541833 vaiheessa 1b
  (`can_be_updated` = T, työnantaja 2264; päätelty koodista). **Todennettu 1.11.2026 SuiteQL:** status 1 (Active), `lease_fee_vat0 = 80.64541833`.
- [ ] Talous: CRMGBF0004049 ja INVGBF1047148 ovat molemmat Open eikä niitä ole kohdistettu toisiinsa (28.10.). CRMGBB0002772 (−200) Open.

### [ ] T127 — Lunastusmaksupyyntöjen lähetys: vastaanottajan sähköpostiosoite haetaan Hubista (tai siirto Trigger.dev:iin)

**Tausta ja nykytila (SuiteScript):**
- Loppulunastuksen maksulinkkiskripti 1479 (`customscript_send_redemption_link`, repo `netstuite-send-end-redemption-payment-link`, `gbb_mr_send_end_redemption_paylink.js`) ajaa päivittäin klo 08:00 Helsinki-aikaa.
- Se valitsee lunastusikkunassa olevat Active-pyörät SuiteQL:llä, laskee hinnan huoltohyvityksineen (`lib_gbb_redemption_price.js`), luo Paylink-tilauksen (`lib_gbb_paylink_api.js`), leimaa pyörän (`custrecord_gbb_eredem_link_sent = T`) ja lähettää Brevolla viestin (`/SuiteScripts/Brevo/lib_brevo_api.js`).
- Vastaanottajan sähköposti haetaan NetSuiten `customer`-tietueesta (`LEFT JOIN customer c ON c.id = br.custrecord_sta_enduser`). Tämä osoite on usein vanhentunut työsähköposti (työsuhde päättynyt tai sähköpostiosoite muuttunut), jolloin viestit päätyvät bouncereihin tai fallback-osoitteeseen (`info@gobybike.fi`).

**Hubin rajapinnat ja tietomalli (`GoByBike`):**
- Hubin Prisma-tietomallissa `User`-taulusta löytyvät ajantasaiset kentät: `email` (ensisijainen), `secondaryEmail` (toissijainen/henkilökohtainen) ja `phoneNumber`.
- Pyörät ja tilaukset linkittyvät `BikePurchaseOrder`-taulun kautta: `order.netsuiteBikeRegistryExternalId` vastaa NetSuiten rekisterin `externalid`-kenttää (`getSafeOrderByBikeRegistryExternalId`).
- Hubissa on jo valmis API-reitti `POST /api/buyoutPaymentRequests/v1` (Bearer-token `ORDER_API_INCOMING_API_TOKEN`), joka luo Paylink-tilauksen ja lähettää Brevo-viestin käyttäjän ajantasaiseen sähköpostiin.

**Suositus (NetSuite vs. Trigger.dev):**
- **Strateginen suositus: Siirretään prosessi Trigger.dev:iin (`triggerd.dev`).**
  - Trigger.devissä on jo valmis tuotantoinfrastruktuuri, Hubi-integraatio (`src/lib/hubi-api`), NetSuite-integraatio (`src/lib/netsuite-api`) ja Brevo-integraatio (`src/lib/brevo-api`).
  - NetSuiten sisällä tehtävä `N/https`-kutsu toisi Map/Reduce-ajoon kolmannen ulkoisen API-riippuvuuden (Hubi + Paylink + Brevo), mikä lisää timeout- ja governance-riskejä SuiteCloudissa.
  - Trigger.dev tarjoaa vaiheittaisen orkestroinnin automaattisilla retryillä (esim. jos Brevo tai Paylink palauttaa 429/5xx, tila ei korruptoidu).
- **Välivaiheen ratkaisu NetSuitessa (jos halutaan nopea paikkaus ennen Trigger.dev-siirtoa):**
  - Skriptiin 1479 lisätään `N/https`-haku Hubin rajapintaan pyörän `externalid`:llä; jos Hubi ei vastaa tai tietoa ei löydy, käytetään NetSuiten `c.email`-osoitetta fallbackina.

- [ ] Päätös arkkitehtuurista: toteutetaanko suoraan Trigger.dev-ajona vai välivaiheen NetSuite-laajennuksena.
- [ ] Määrittele Hubin API-endpoint käyttäjätietojen noutoon pyörän `externalid`:n perusteella (tai käytä suoraan Hubin `POST /api/buyoutPaymentRequests/v1` -reittiä).
- [ ] Varmista osoitteen valintalogiikka: `secondaryEmail` vs. `email` (jos ensisijainen on vanha työsähköposti).
- [ ] Varmista idempotenssi ja NetSuite-leimojen (`custrecord_gbb_eredem_link_sent`) oikeellisuus.

### [ ] T128 — Kauppakirjojen lähetys: vastaanottajan sähköpostiosoite haetaan Hubista (tai siirto Trigger.dev:iin)

**Tausta ja nykytila (SuiteScript):**
- Kauppakirjojen lähetysskripti 2021 (repo `netsuite-send-bill-of-sale-pdf`, `gbb-mr-send-bill-of-sale-pdf.js`) poimii Map/Reducella lunastetut pyörät (`status = 2`, kaikki leasingmaksut maksettu, `custrecord_gbb_bill_of_sale_sent_to_user = F`).
- Saajan sähköpostiosoite luetaan NetSuiten `customer`-tietueelta (`join: custrecord_sta_enduser`, `email`), mikä aiheuttaa osoitteiden vanhentuessa bouncereita (esim. T110:ssa havaittiin 22 hardBouncea).
- PDF renderöidään NetSuiten sisäisellä `N/render`-moduulilla XML-pohjasta (`custtmpl_gbb_kauppakirja_2_bill_of_sale_attachment.xml`), jonka ulkoasumuokkaukset ja fonttituki ovat erittäin rajoitettuja.

**Hubin rajapinnat ja Trigger.dev (`triggerd.dev`):**
- Repossa `triggerd.dev` on **jo valmiina tuotantotason Puppeteer/Chromium-pohjainen kauppakirjojen PDF-renderöinti** (`src/trigger/bill-of-sale-pdf/bill-of-sale-pdf.ts`), joka korvaa NetSuiten XML-pohjan ja tuottaa pikselintarkan A4-PDF:n.
- Trigger.dev-ympäristö sisältää jo valmiit kirjastot Hubi-rajapinnoille (`getHubiClientCompanies` ym.), NetSuite SuiteQL -kyselyille ja Brevo-lähetykselle.

**Suositus (NetSuite vs. Trigger.dev):**
- **Yksiselitteinen suositus: SIIRRETÄÄN KAUPPAKIRJOJEN LÄHETYS TRIGGER.DEV:IIN.**
  - NetSuite-skriptin laajentaminen Hubi-rajapintakutsuilla (`N/https`) ei ole kannattavaa, koska sen PDF-moottori (`N/render`) on vanhanaikainen ja Trigger.devissä on jo valmis Chromium-pohjainen ratkaisu.
  - Trigger.dev-työnkulku:
    1. Hakee lunastetut ja lähettämättömät pyörät NetSuitesta SuiteQL:llä (`custrecord_gbb_bill_of_sale_sent_to_user = 'F'`).
    2. Hakee saajan ajantasaiset yhteystiedot Hubista (`User.email`, `User.firstName`, `User.lastName`).
    3. Generoi PDF:n Trigger.devin omalla `bill-of-sale-pdf`-taskilla.
    4. Lähettää PDF-liitteen käyttäjälle Brevo API:lla (`src/lib/brevo-api`).
    5. Merkitsee NetSuiteen `custrecord_gbb_bill_of_sale_sent_to_user = 'T'`.

- [ ] Toteuta Trigger.dev-ajastettu työnkulku (`bill-of-sale-scheduler`), joka korvaa skriptin 2021.
- [ ] Kytke saajan sähköpostin haku Hubista pyörän `externalid`:n avulla.
- [ ] Testaa PDF-renderöinti ja Brevo-toimitus staging-ympäristössä.
- [ ] Passivoi NetSuiten Map/Reduce-skriptin 2021 ajastus (`NOTSCHEDULED`), kun Trigger.dev-työnkulku on tuotannossa.

### [ ] T129 — Paylink-tilauksiin mukaan aina käyttäjän puhelinnumero

**Tausta ja nykytila:**
- Paylink REST API:n tilausmallissa osoiteobjekti (`address`) sisältää kentän `phone` (`docs/PAYLINK_API.md`).
- Hubissa (`GoByBike/src/services/paylinkService.ts`) puhelinnumero välitetään jo nyt Paylinkille:
  `phone: order.bikeOwner.phoneNumber || "-"` sekä käsiraha- että lunastustilauksissa.
- NetSuiten `netstuite-send-end-redemption-payment-link`-repon `lib_gbb_paylink_api.js`:ssä `phone`-kenttää ei kuitenkaan aseteta lainkaan (`address: { firstname, lastname, address, city, postcode, country }`).
- NetSuiten tietokannassa `customer.phone` on täytettynä noin 76%:lla aktiivisista pyöristä (23 232 / 30 274), mutta puuttuu lähes 7 000 asiakkaalta. Hubissa käyttäjäprofiilissa numero on kattavammin ajan tasalla.

**Suositus:**
1. **Välitön korjaus NetSuitessa (`netstuite-send-end-redemption-payment-link`):**
   - Päivitetään `lib_gbb_paylink_api.js` tukemaan `address.phone`-kenttää.
   - Päivitetään `gbb_mr_send_end_redemption_paylink.js`:n `readBike`-kysely hakemaan `c.phone AS enduser_phone` ja välittämään se Paylink-tilauksen osoitetietoihin (`phone: bike.enduser_phone || '-'`).
   - Tämä korjaa puhelinnumeron heti niille asiakkaille, joilla numero on NetSuitessa.
2. **Kattava ratkaisu osana Trigger.dev- tai Hubi-integraatiota (T127):**
   - Kun maksupyynnöt orkestroidaan Trigger.devin kautta tai kutsutaan Hubin rajapintaa, puhelinnumero luetaan suoraan Hubin `User.phoneNumber`-kentästä, mikä varmistaa 100% kattavuuden myös silloin kun numero puuttuu NetSuiten customer-tietueelta.

- [ ] Päivitä `lib_gbb_paylink_api.js`: lisää `phone` osoiteobjektiin.
- [ ] Päivitä `gbb_mr_send_end_redemption_paylink.js`: valitse `c.phone` ja välitä se Paylink-tilaukseen.
- [ ] Varmista, että Trigger.dev / Hubi -integraatioissa käytetään aina `bikeOwner.phoneNumber`-kenttää.
- [ ] Testaa Paylink API -kutsu testitilauksella ja todenna puhelinnumero Paylink-käyttöliittymästä/API-vastauksesta.

### [ ] T130 — Kauppakirjan omistusoikeuden siirtymispäivä: vuokrakauden päättymistä seuraavan kuun 1. päivä (kehitysehdotus 4.12.2026)

**Ehdotus (käyttäjä 4.12.2026):** kauppakirjaan omistusoikeuden siirtymispäiväksi vuokrakauden päättymistä seuraavan kuun
1. päivä, ei kauppakirjan luontipäivää.

**Nykytila (päätelty arkistoidusta suunnitelmasta [`archive/netsuite-send-bill-of-sale-pdf-v1.0.md`](archive/netsuite-send-bill-of-sale-pdf-v1.0.md):75, ei todennettu NetSuitesta):**
skripti 2021 (repo `netsuite-send-bill-of-sale-pdf`) saa `BIKE_OWNERSHIP_STARTS_DATE`:n tallennetun haun kaavakentästä `Today`.
Sama päivä on PDF:n tiedostonimessä.

- [ ] Todenna nykyinen lähde: tallennetun haun kaava tai skriptin koodi.
- [ ] Päätä päivän lähde: rekisterin `subsc_end_date` (ADR 0010: keskenkauden lunastuksessakin totuus) + 1 kk:n 1. päivä. Tarkista OOMI-pyörät (ADR 0009) ja keskenkauden lunastus erikseen.
- [ ] Toteutus siellä, missä kauppakirjat silloin lähtevät: skripti 2021 tai T128:n Trigger.dev-työnkulku. Älä tee kahdesti.
- [ ] Tiedostonimi seuraa samaa päivää (tai päätetään erikseen).

**Valmis kun** uusi kauppakirja näyttää siirtymispäiväksi päättymistä seuraavan kuun 1. päivän vähintään kolmella pyörällä,
joista yksi keskenkauden lunastus.

### [ ] T131 — Huoltohyvityksen kulutus takautuvasti: linkki lähetetty ennen 17.11.2026, vuokrakausi ei ole päättynyt (kehitysehdotus 4.12.2026)

**Tausta:** [ADR 0027](docs/adr/0027-huoltohyvityksen-kaytto-lunastusmaksupyynnossa.md) (T111 B tuotannossa 17.11.2026): 1479
kuluttaa linkin lähetyksessä käytetyn huoltohyvityksen `custrecord_sta_maintenance_sum`-kentästä ja kirjoittaa
`custrecord_gbb_eredem_payable_net`-kentän. Ennen 17.11. lähetetyillä linkeillä kumpaakaan ei tehty, joten Hubi näyttää yhä
käyttämättömän huoltobudjetin, joka on jo vähennetty lunastushinnasta: sama budjetti voidaan käyttää kahdesti. Ehdotus
(käyttäjä 4.12.2026): korjataan takautuvasti ne sopimukset, joiden vuokrakausi ei ole vielä päättynyt.

**Tarkistus 4.12.2026 (agentti, vain luku; aineisto `imports/2026-12-04-t131-huoltohyvitys-takautuva/`):** perusjoukko
(`link_sent = T`, `eredem_payable_net` tyhjä, `subsc_end_date >= 4.12.2026`) = 2 213 pyörää. Niistä 1 986:lla huoltosumma 0
ja 786:n linkki lähti 18.11. jälkeen (1479 hoiti jo). **Rajaus "huoltosumma < 0" oli väärä:** kaksoiskäyttö syntyy pääosin
positiivisen summan käyttämättömästä porrasosuudesta (korjaus nostaa summan porraan ylärajaan). Päätettäviä 205, ryhmät R1–R5
(`03-paatettavat.csv`, sarakkeet A = hyvitys lähetyshetkellä, B = laskettu nykyisestä huoltosummasta, C = ei kirjoitusta).
Lähetyshetken hyvitys on pääosin päätelty Paylink-rivistä (1479:n loki alkaa 4.11. aamusta); R1:ssä A = B kaikilla 62:lla.

**Päätökset (käyttäjä 4.12.2026):** avoin tilaus = `custrecord_pl_ns_status = 6` (*Pending payment*).
- **R1 (62):** ajetaan CSV-importilla, jossa UE-skriptit eivät käynnisty (Staria-hookin riski, T112).
- **R2 (85, maksettu):** kulutetaan vain avoimelta tilaukselta → kaikki 85 ovat Completed, ei kirjoitusta.
- **R3 (47, jälkiveloitus-CR / tapa 2):** kulutetaan vain avoimelta tilaukselta → 34 riviä. Arvo B, koska A sisältää
  jälkiveloituskuukausien kattavuuden (noin 64 € netto / kk), joka ei ole huoltohyvitystä (ADR 0012).
- **R4 (4, OOMI):** väliaikaissääntö 26.10.–11.11. kulutti OOMI-linkeissä. Avoin tilaus vain B044713 (loki 9.11.: hyvitys
  97,21, rivi 4,66 brutto) → huoltosumma 0,00, `payable_net` 3,71. Muut kolme Completed, ei kirjoitusta.
- **R5 (7):** T133.

- [x] Importti tehty 4.12.2026 (käyttäjä, UE-skriptit pois): `01-testirivi.csv` klo 15:34, `02-loput.csv` klo 15:36.
  Todennettu SuiteQL:llä: kaikki 96 pyörää = tiedoston huoltosumma ja `eredem_payable_net` (0 poikkeamaa), ja yhdellekään
  ei syntynyt uusia sopimusrivejä eikä tapahtumia (`custbody_sta_bike_id`) vuorokauden aikana: Staria-hook ei lauennut.
- [x] Ennen importtia tilaukset tarkistettu 4.12.2026: Paylink-export 1.9.–31.12. (sisältää vain maksetut) + SuiteQL
  `customrecord_payment_requests` (synk 3.12. 23:40 lokiaikaa). B021806 (tilaus 362931) maksettu 4.12. → poistettu importista.
  Muut 96 ovat NetSuitessa tilassa 6, eivät exportissa maksettuina. Huom.: B003047:llä toinenkin avoin tilaus (340722);
  R3-tilausten summat ovat 80 € brutto per jälkiveloituskuukausi linkkiriviä pienemmät (1.12. hyvitysrivit), ei vaikuta kulutukseen.
- [ ] Importin jälkeen: ei uusia pidennysrivejä eikä IC-laskuja importoiduille pyörille; 1437/1480 lukevat `eredem_payable_net`:n
  ja jälkiveloituskuukaudet eivät muutu otannassa; Hubi näyttää budjetin 0 tai ylijäämän (otanta 3 pyörää).

**Valmis kun** importin 96 riviä ovat NetSuitessa, yllä olevat tarkistukset menevät läpi ja T133 on avattu.

### [ ] T133 — T131:n yksittäistapaukset R5 (7 pyörää, erillinen istunto)

T131:n tarkistuksen ryhmä R5 (`imports/2026-12-04-t131-huoltohyvitys-takautuva/03-paatettavat.csv`, `paatosryhma` R5).
Jokainen käydään läpi pyörä kerrallaan: lue tilauksen notes ja raaka-JSON ennen luokittelua.

| Pyörä | Tilauksen NS-tila | Havainto (agentti 4.12.) |
|---|---|---|
| B004234 | 3 Completed | Käsin luotu linkki 31.7. ennen 1479:ää, hyvitys eroaa |
| B011005 | 3 Completed | Käsin luotu linkki 31.8., rivi ei täsmää hintaan millään sentillä |
| B028345 | 6 Pending payment | Done tyypin 2 CR ja kaksi tilausta, toinen tehty käsin (notesissa GBB:n työntekijän sähköposti), rekisteri Redeemed |
| B030361 | 7 Payment cancelled | Linkkirivi tasan 80,00 € brutto hinnan alle, loput 7,33 € huoltoa |
| B031836 | 7 Payment cancelled | Ei eritelty |
| B031964 | ei tilausta | `link_sent = T`, mutta Paylink-tilausta ei ole (sama havainto 1.12. hyvitystyökalun ajosta) |
| B035216 | 3 Completed | Ei eritelty |

- [ ] Päätä jokaiselle: kulutus (arvo A tai B), ei kirjoitusta tai muu korjaus (esim. `link_sent` pois B031964:ltä).
- [ ] Tee päätetyt kirjoitukset samalla tavalla kuin T131 (CSV, UE-skriptit pois).

### [ ] T132 — Paylinkissä poistettu tilaus: `custrecord_pl_status = 'deleted'`, tarkistus ensimmäisen ajon jälkeen, **5.12.2026** (paylink-order-tracking)

**Tehty 4.12.:** PR #1 (`8139d01`) on yhdistetty, ja `paylink_order_sync.ss2.js` on ladattu File Cabinetiin. Tiedoston id on 298728, koko 24 576 tavua, mikä vastaa paikallista CRLF-kopiota. Muutos: kun tilaus palauttaa 404, sama `submitFields` kirjoittaa tilan 7 lisäksi kenttään `custrecord_pl_status` arvon `deleted`. Takautuva korjaus tehtiin CSV-tuonnilla 250 tietueelle. Tuonnin jälkeen kysely näytti: tila 7 = 250 × `deleted`, tila 6 = 1790 × `pending`.

- [ ] **5.12., synkronointiajon jälkeen:** `SELECT custrecord_pl_ns_status, custrecord_pl_status, COUNT(*) FROM customrecord_payment_requests WHERE custrecord_pl_ns_status IN (6,7) GROUP BY custrecord_pl_ns_status, custrecord_pl_status`.
  Odotettu tulos on, että tila 7 on vain `deleted`. Todennäköisesti CSV-korjausta ei tarvita: vanha koodi ei ehtinyt ajaa tuonnin ja latauksen välillä. Jos tilassa 7 on yhä `pending`-rivejä, ne syntyivät ennen latausta, ja ne korjataan samalla CSV-tuonnilla (`Internal ID,custrecord_pl_status`).
- [ ] Jos tila 7 -rivejä tuli ajossa lisää: tarkista, että niillä on `deleted`. Tarkista myös `scriptnote`-lokista, että ajo meni läpi ilman virheitä `Vanished order check failed`.

---

## Pyöräkohtaiset päätökset

Kaikki 28.09.2026 listatut pyörät on päätetty ja arkistoitu (viimeisenä B046508 4.12.2026).

### [ ] T114 — B036718 (Erik Halttunen, Keyloop): tilausketjun puuttuvat osat käsin, **ennen 1.12.2026 kuukausiajoa**

**Tausta (23.11.2026):** HubSpotin tiketti 21984263832 / pyörä 25857333039 migroitiin NetSuiteen (rekisteri id 36718) 3.10.2025 suoraan tilaan
*Delivered*. Normaali tilausketju (Staria: `sta_ue_bike_register_hook.js`, `sta_ss_create_ic_purchase_order_and_inventory_adjustment.js`,
`sta_mr_vendor_bill_logic.js`) ei ole ajettu: pyörällä ei ole yhtään tapahtumaa (`custbody_sta_bike_id` = 36718), ei sarjanumeroa varastossa,
ei FAM-erää eikä sopimusrivejä. Laskutus on ollut käynnistämättä kuukausia. Päätökset (käyttäjä, 23.11.): vuokra-aika 28 kk (HubSpotin sopimus),
vuokra = tiketin *Pyöräedun arvo (sis. ALV)* 100 € brutto, hallintamaksu = tiketin toimisto- ja käsittelykulu 15 € brutto, alku **1.11.2026**,
työsuhde ei ole päättynyt, vaihtoehto A (käsin, ei ostotilauksia). Lunastuslasku PL270852 (HubSpot, "Erääntynyt", eräpäivä 12.1.2026) on ristiriidassa
päätetyn kanssa: käyttäjä vahvisti, että työsuhde jatkuu.

**Tehty ja todennettu SuiteQL:llä 23.11.2026 (käyttäjä muokkasi, pääsessio tarkisti):**

| Kohde | Arvo |
|---|---|
| Rekisteri `bike_status` | 1 (Active) |
| `appr_rec_date` | 31.10.2026 (alku = seuraavan kuukauden 1. päivä) |
| `bike_rent_months` | 28 |
| `subsc_start_date` / `subsc_end_date` / `subsc_org_end_date` | 01.11.2026 / 28.02.2029 / 28.02.2029 |
| `curr_subs_rent` / `curr_subs_admin` | 79.6813 / 11.9522 (netto, **ei 1,255 uudelleen**) |
| `init_subs_rent_fee`, `init_subs_adm_fee` | **tyhjät** (täytettynä ohittaisivat hinnan) |
| `order_status`, `contract_signing_status` | 3 (Delivered), 6 (GBB signed), **ei muutettu** |
| Sopimusrivi 116826 (vuokra) | parent 1282 (A001282), item 30, tyyppi 1, määrä 1, `not_openended` T, tila 1, 01.11.2026–28.02.2029, `price_month` 79.68167, `price` 956.18 |
| Sopimusrivi 116827 (hallintamaksu) | sama, item 31, `price_month` 11.9525, `price` 143.43 |
| Laskutushistoria | tyhjä (**ei tyhjennetä koskaan**; tyhjä historia = takautuva laskutus marras- ja joulukuulle seuraavassa 701-ajossa, Keyloop `next_invoice` 1.1.2027) |

**Taloustiimin tehtävä (käsin, ei vielä tehty).** Tavoite: tila kuin tilausketju olisi mennyt loppuun kuten muillakin pyörillä (esimerkki B046805).
Järjestys on sidottu varastoon: GBF:n varastokirjaus ja FAM-erä vaativat paketin sarjanumeron GBF:n varastossa.

1. **IC-ostotilaus (GBF, tytäryhtiö 2):** toimittaja IC001 IC-Gobybike Finland Oy, tuote *IC pyöräpaketti / Bike package*, määrä 1, hinta ja summa
   **1831,87**, sijainti GBF (2), `custbody_sta_bike_id` = B036718. (Skripti tekee saman, kun `order_status` → 4.)
2. **Varastokirjaus GBB Finland:** +1 *IC pyöräpaketti*, sarjanumero **B036718**, yksikköhinta **1831,87**, sijainti GBB Finland, muistio
   `[B036718] bike package adjustment`, `custbody_sta_bike_id`. Alkuperäisiä ostotilausrivejä ei ole, joten poistorivejä ei ole (kirjanpidon päätös,
   vastatili skriptiparametrista, spesifikaatiossa 4410).
3. **IC-myyntitilaus (GBB, asiakas IC002 IC-Gobybike Finance Oy)** ostotilauksesta (*Manage Intercompany Sales Orders*): tuote IC-paketti, määrä 1,
   `custbody_sta_bike_id` 36718, toimitus sijainnista GBB sarjanumerolla B036718. Samalla GBF:n IC-ostotilaukselle tavaranvastaanotto (sijainti GBF, sama sarjanumero).
   `sta_ue_salesorder_hook.js` tekee toimituksen ja vastaanoton automaattisesti myyntitilauksen luonnista, jos `intercotransaction` on paritettu.
4. **IC-lasku** (*Invoice Sales Orders*): "Staria Auto IC Bill" tekee GBF:lle IC-ostolaskun (Open, hyväksytty, `custbody_sta_bike_id`, `custbody_sta_gbb_postatus` = 4).
5. **Ennen kuin `sta_mr_vendor_bill_logic` poimii ostolaskun** (ehdot: luotu alle 30 pv, Open/Paid, pyörän id, postatus 4, pyöräpaketti rivillä):
   aseta ostolaskulle `custbody_sta_subs_lines_created` = **T** (rivit 116826–7 ovat jo olemassa, muuten MR luo kaksoisrivit ja ylikirjoittaa rekisterin päivät).
   Jos FAM tehdään käsin: aseta myös `custbody_sta_inv_and_fam_created` = **T**.
6. **FAM-erä (`customrecord_ncfar_asset`)** — arvot kuten skripti asettaisi (esimerkki: erä 37540, B046805):

   | Kenttä | Arvo |
   |---|---|
   | `name`, `altname` | B036718 |
   | `custrecord_sta_fam_bikeid` | 36718 |
   | `custrecord_assetsubsidiary` | 2 (GBF) |
   | `custrecord_assetcost` | 1831.87 |
   | `custrecord_assetresidualperc` / `custrecord_assetresidualvalue` | 5 / 91.59 |
   | `custrecord_assetaccmethod` | 3 (Straight Line) |
   | `custrecord_assetlifetime` | 28 |
   | `custrecord_assettype` | 28 (*Bikes to be leased 28*, jäännösarvo 0,05) |
   | `custrecord_assetpurchasedate` | IC-ostolaskun päivä (normaalissa ketjussa) |
   | `custrecord_assetdeprstartdate` | **01.11.2026** (päätös 23.11.) |
   | pyörärekisterin `custrecord_sta_asset_id` | FAM-erän id |

   Poistojen loppu laskennallisesti 28.02.2029. Tili- ja muut kentät tulevat FAM-tyypin oletuksista.
7. **Älä vaihda `order_status`ia 3 → 4 käsin**, jos IC-ostotilaus ja varastokirjaus tehdään käsin: koukku tekisi ne uudelleen (kaksoiskirjaus) ja
   asettaisi `appr_rec_date`:ksi tämän päivän (alku siirtyisi 1.12.:een). Jos vaihdat tilan 4:ään, jotta skripti tekee kohdat 1–2, palauta
   `appr_rec_date` heti 31.10.2026:ksi. Normaali lopputila on 4 (B046805), mutta tilan voi jättää 3:een, jos sillä ei ole muuta vaikutusta (tarkista kohdassa jälkitarkistus).

**Jälkitarkistus, kun taloustiimi on kuitannut (ei ajettu):**
- [ ] Rekisterin ja rivien arvot ennallaan (yllä oleva taulukko); `appr_rec_date` 31.10.2026; `asset_id` täytetty; ei kaksoisrivejä (`docs/laskutusmoottori-701.md` § 6 kysely 1).
- [ ] IC-ketju: yksi IC-ostotilaus (GBF), yksi IC-myyntitilaus + lasku + paritettu ostolasku, varastokirjaukset GBB ja GBF, sarjanumero B036718 varastosta pois GBF:ssä.
- [ ] FAM-erä: arvot kuten yllä, poistokirjaus alkaa 11/2026, ei kaksoiserää (`custrecord_sta_fam_bikeid` = 36718).
- [ ] Laskutus: seuraavan 701-ajon jälkeen Keyloopin SO:ssa B036718:lle marras- ja joulukuun catch-up-rivit + tammikuu; rivin historia `["2027-01-01"]` (catch-up-kuukaudet eivät kirjaudu historiaan, § 4).
- [ ] Kuukausiraportointi 1.12.2026: kohdat alla (*Raportointi 1.12.*).

**Raportointi 1.12.2026 (esitarkistus 23.11.2026, luettu `mr_monthly_reporting_ri_creation.js` ja SuiteQL; `ri_update`:n Warning-ehtoja ei luettu):**

- [x] **Valintaehdot täyttyvät.** `ri_creation` ottaa pyörät, joiden `bike_status` on 1/2/3 (suodatin on yhä statuksessa, rivi 998): B036718:n status oli tyhjä, joten se oli
  poissa kaikista raporteista lokakuusta asti. Nyt status 1, `subsc_start_date` 1.11. ≤ 1.12. (ei `active_no_start_date`/`active_future_start`).
  Rivit löytyvät avaimella pyörä + työnantaja (rekisterin työnantaja 1589 = sopimuksen A001282 asiakas 1589 ✓). Ennuste 1.12.: Active-rivi (1), työnantaja Keyloop,
  `lease_fee_vat0` ≈ 79,68167 (RI1: ero rekisteriin 0,0004 < 0,01 ✓), ei Warningia (`hasOngoingSubscriptionLine` ✓ item 30, 1.11.2026–28.2.2029).
- [ ] **Syyskuun RI-rivi 93725 (Active, `lease_fee_vat0` 0, huomio "Pyörän lunastus tai palautus on myöhässä.")** on luotu väärillä tiedoilla 30.8.2026: pyörä oli lunastettavana,
  mutta lunastus peruttiin, koska vuokrakausi ei ollut koskaan alkanut. **Päätös 23.11.2026 (käyttäjä): rivi saa asettaa tilaan Deleted (6)**, kuten elokuun rivi 2605.
  Vaikutus 1.12. ajoon: ei mitään (`existingActive`/`existingActiveNew` luetaan vain raportointipäivältä 1.12.). Syyskuun CSV on voinut jo kantaa rivin Keyloopille; poisto ei peruuta lähetettyä.
- [ ] **Joulukuun rivi luodaan käsin ennen 1.12. ajoa, jotta se raportoidaan uutena (päätös 23.11.2026).** `ri_creation` tekisi muuten tilan 1 (Active), koska uusi-tila (2) syntyy vain, kun
  `subsc_start_date` = raportointipäivä (rivi 578), ja alku on 1.11. Käsin tehty tilan 2 -rivi estää tuplan (`active_already_exists_other_active_status`, rivit 596–601); CSV vie tilan 2 rivit sekä
  Active- että New-tiedostoon (`mr_monthly_reporting_csv.js:553`). `ri_creation` ajaa kuun alussa (`getReportingDate`: päivä < 7 → kuluvan kuun 1.; muuten seuraavan kuun 1.), joten rivin pitää
  olla olemassa ennen 1.12. klo 01:02 (1452). Kentät (samat kuin `createRiRecord`, rivit 539–562): nimi `B036718 - 2026-12`; pyörä 36718; työnantaja 1589 (Keyloop (Finland) Oy);
  loppukäyttäjä 7950; raportointipäivä 01.12.2026; **tila 2 (Active/New)**; `can_be_updated` T; `lease_start_date` 01.11.2026; `lease_end_date` 28.02.2029; `lease_fee_vat0` 79.6813
  (stage 1b päivittää vain jos sentit poikkeavat sopimusrivin 79,68167:stä, eikä poikkea); kustannuspaikka `-`; työntekijätunnus tyhjä; lisätieto tyhjä (rekisterin lisätieto on tyhjä);
  `tax_exemption` = rekisterin `verovapaa` (ks. alla, päätettävä); **huomio (`custrecord_gbb_ri_gbb_notification`, CSV-sarake 14): "Sopimus on käynnistetty takautuvasti 1.11.2026 lähtien."**
  Marraskuulle ei tehdä RI-riviä: marraskuun vähennys on kommentin varassa. `ri_update` ei kirjoita huomiota yli (stage 1b koskee vain vuokraa, kustannuspaikkaa, tunnusta, lisätietoa ja loppupäivää);
  `employerFieldCheck` vaatii vähintään kaksi riviä samalle pyörälle ja päivälle, joten yksittäinen rivi ei laukaise sitä.
- [x] **Todennettu SuiteQL:llä 23.11.2026 (käyttäjän muokkausten jälkeen):** rivi 93725 ja elokuun rivi 2605 ovat Deleted (6); RI 190414 (`B036718 - 2026-12`) tila 2, työnantaja 1589, loppukäyttäjä 7950,
  alku 01.11.2026, loppu 28.02.2029, vuokra 79.6813, `can_be_updated` T, `tax_exemption` T, huomio "Sopimus on käynnistetty takautuvasti 1.11.2026 lähtien."; rekisteri ja sopimusrivit 116826–7 ennallaan
  (kuten yllä), `verovapaa` T. Joulukuulle yksi RI-rivi. Jäljellä: IC-ketju ja FAM (talous), sitten ajo 1.12.
- [x] **`custrecord_gbb_verovapaa` oli F, HubSpotissa `veroetu` = true; käyttäjä asetti T:ksi 23.11.2026.** Alkuperäinen havainto: (TT allekirjoittanut 2.4.2025, ennen 24.4.2025; perustelu "TT aikaisin allekirjoitus ennen 24.4.").
  Keyloopin muista 8 aktiivisesta pyörästä 8 on T. Kenttä kopioituu RI-riville (`custrecord_gbb_ri_tax_exemption`) ja ratkaisee, mihin palkkakirjauksen sarakkeeseen
  pyöräedun arvo menee. Käyttäjän päätettävä; ei kirjoiteta tässä (sääntö `docs/verovapaus-saannot.md`, ei automatiikkaa).
- [ ] **`custrecord_gbb_ri_lease_start_date` (sarake 8 "Vuokrakausi alkanut") tulee 1.11.2026**, kun HubSpotin toimitus on 3.4.2025 ja verovapauden alkuperäinen käyttöönotto
  2.4.2025. Tämä on päätetty alku (23.11.), mutta vaikuttaa työnantajan näkemään alkupäivään. Tarkista käyttäjän kanssa, ettei Keyloop odota 2025-päivää.
- [ ] **Kun talous on kuitannut:** aja kuukausiajon tarkistuslista (`queries/kuukausiajo-tarkistuslista.md`) kohdat 4 (Warning), 5–6 (lokit, tuplarivit) ja T99-kysely
  (`ri.lease_fee_vat0` vs `br.curr_subs_rent`) sekä katso, että B036718:lle syntyi tasan yksi Active-rivi 1.12., työnantaja Keyloop, vuokra 79,68, ei Warningia. Pysäytä ennen CSV:tä, jos
  Keyloopilla on Warning-rivi (D8: koko työnantajan aineisto pidätetään).

## Korjattavat dokumentit

- **Lokikellon aikaero (löydetty 1.11.2026):** Yhdysvaltain kesäaika päättyi 1.11., joten noin klo 11 Helsinkiä jälkeen ero on taas **10 h** (ennen sitä 9 h). [`queries/kuukausiajo-tarkistuslista.md`](queries/kuukausiajo-tarkistuslista.md) § 5 ("9 h talviaikana") ja [`docs/laskutusmoottori-701.md`](docs/laskutusmoottori-701.md) § 7 sanovat yhä "9 h talviaikana". Todenna uudelleen `scriptnote`-kellolla ja korjaa molemmat.

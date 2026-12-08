# ADR 0029 — Työnantajasiirron alustus (CR-tyyppi 14): Hubi ilmoittaa, NetSuite tekee siirtopaketin

- **Päivämäärä:** 2026-12-08
- **Tila:** Hyväksytty (tuoteomistaja, grilling-istunto 8.12.2026)
- **Koskee:** `netsuite-subscrption-cr-scripts` (uusi käsittelijä, `cr_scheduler.js`, `cr_dispatcher.js`,
  `cr_bike_register_apply.js`), `netsuite-monthly-reporting` (`ue_reporting_item_transfers.js`), GoByBike (Hubi) issue #1275
- **Tarkentaa:** [ADR 0021](0021-cr-ien-kasittelysaannot.md) kohta 11 (hallintamaksun hinta työnantajasiirrossa)
- **Käsitteet:** [`CONTEXT.md`](../../CONTEXT.md) *Työnantajasiirron alustus*

## Konteksti

Työnantajasiirrossa Hubi kirjoittaa pyörärekisteriin uuden työnantajan, laskutusasiakkaan, sopimusnumeron, käyttäjäkentät
ja verovapauden heti, kun uusi työnantaja allekirjoittaa. Sopimusrivit siirtyvät vain, jos asiakaspalvelu tekee
siirtopaketin (tyyppi 1, tarvittaessa 11 ja 7) käsin. Joulukuun 2026 ajossa näkyi kaksi seurausta: CR puuttui kokonaan
(B007284, B014317, B016165), ja rekisteri vaihtui ennen CR:n voimaantuloa (B035361). Konsernisiirto ei kärsi tästä:
Hubi lähettää vain alustuksen (tyyppi 13), ja NetSuite tekee loput.

Tarkistettu 8.12.2026 Hubin kannasta ja NetSuitesta: konsernijonon rivit vastaavat tyypin 13 CR:iä kenttä kentältä, ja
Hubin sopimusnippujen tiedot (vanhan nipun loppu, vanha ja uusi sopimusnumero) vastaavat käsin tehtyjä
työnantajasiirtopaketteja (esim. CR:t 8272–8274, 7652–7654).

## Päätös

1. **Hubi luo työnantajasiirrosta alustuksen (tyyppi 14)** eikä kirjoita rekisteriin siirron yhteydessä. Hubin työ on
   GoByBike #1275 (kenttätaulukko ja rajapintakutsun malli issuen rungossa, uusittu 8.12.2026). Hubi julkaistaan vasta, kun tämän ADR:n NetSuite-osat
   ovat tuotannossa: ajastin ei poimi tuntematonta tyyppiä, ja alustus jäisi Pending-tilaan.
2. **Erillinen käsittelijä**, konsernisiirron alustuksen rinnakkainen, jotta CR-skriptit pysyvät symmetrisinä. Tyyppi 14
   rekisteröidään ajastimen valmisteleviin tyyppeihin ja dispatcheriin.
3. **Siirtopaketti johdetaan laskutushistoriasta kuten konsernisiirrossa:** virallisen päättymisen jälkeen vanhalta
   työnantajalta jo laskutetut kuukaudet → hyvitys (11) vanhalle ja jälkiveloitus (7) uudelle; aina tyypin 1 siirto, jonka
   uudet rivit alkavat ensimmäisestä laskuttamattomasta kuukaudesta.
4. **Takautuvuudelle ei ole rajaa.** Hubin päivä käytetään sellaisenaan, ja kaikki jo laskutetut kuukaudet oikaistaan.
5. **Virallinen päättyminen on aina kuun viimeinen päivä.** Muu päivä on ihmisen tai järjestelmän virhe: alustus Error,
   ei pyöristystä. Hubiin ei tehdä estoa.
6. **Sopimusnumerot:** uusi sopimusnumero tyypin 1 CR:lle (päätyy rekisteriin) ja jälkiveloitukselle; vanha (rekisterin
   nykyinen) hyvitykselle. Konsernisiirrosta poiketen, koska työnantajasiirto aloittaa uuden sopimuksen.
7. **Virallinen päättyminen kopioidaan tyypin 1 CR:lle**, koska raportointiskripti lukee sen tyypin 1 CR:ltä (tyypin 9
   kohdalla se haetaan tyypin 13 CR:ltä).
8. **Hallintamaksu tulee uuden asiakkaan hinnastosta** (nykyinen tyypin 1 käsittelijä), vuokra säilyy samana. ADR 0021
   kohta 11 tarkennettu.
9. **Rekisteri voimaantulossa (tyyppi 1):** NetSuite kirjoittaa työnantajan, laskutusasiakkaan, sopimusnumeron,
   **verovapauden F** ja **kustannuspaikan, henkilönumeron ja lisätiedot CR:n arvoina, myös tyhjinä** (tyhjä tyhjentää).
   Koskee myös asiakaspalvelun käsin tekemiä tyypin 1 CR:iä, joilla näitä kenttiä ei ole: ne tyhjenevät, kuten Hubi
   tähän asti teki allekirjoituksessa.
10. **Alustus tarkistaa kaiken ennen kuin luo mitään:** pyörä ja uusi asiakas löytyvät tunnisteillaan, uudella asiakkaalla
    on asiakassopimus, vanha asiakas on yksiselitteinen, päivä on kuun viimeinen, eikä samaa siirtoa ole jo olemassa
    (pyörällä tyypin 1 CR samalle uudelle asiakkaalle ja alkukuukaudelle missä tahansa muussa tilassa kuin Cancelled).
    Mikä tahansa puute → alustus **Error**, virheviestissä syy (olemassa olevan siirron CR-numero). Korjauksen jälkeen
    alustus ajetaan uudelleen palauttamalla se Pending-tilaan. Error eikä Done, koska Done näyttäisi onnistuneelta
    siirrolta, vaikka alustus ei tehnyt mitään.
11. **Siirtopäivän raporttirivipari:** Active/New-rivi (uusi työnantaja) ottaa kustannuspaikan, henkilönumeron ja
    lisätiedot tyypin 1 CR:ltä ja verovapauden F; Ended-rivi (vanha työnantaja) kopioi ne vanhan työnantajan viimeisimmältä
    raporttiriviltä tälle pyörälle. Nykyään molemmat lukevat rekisteristä CR:n Done-hetkellä, joten ajoituksesta riippuen
    toinen rivi saa väärän työnantajan arvot. Muutos `netsuite-monthly-reporting`-repoon sen `docs/rules`-työnkulun kautta.

## Tunnetut rajoitukset

- **Alustus on valokuva allekirjoitushetkestä.** Jos uusi työnantaja kirjaa kustannuspaikan tai henkilönumeron Hubiin
  allekirjoituksen ja voimaantulon välissä, Hubi synkronoi sen rekisteriin heti, mutta voimaantulo kirjoittaa sen päälle
  alustuksen (yleensä tyhjän) arvon, kunnes kenttää muokataan Hubissa uudelleen. Korjaus myöhemmin: voimaantulossa arvot
  haetaan Hubin Orders-rajapinnasta (`/api/orders/v1`, haku pyörän tunnisteella palauttaa `employeeIdentifier`,
  `costCenter`). Ei tehdä nyt, koska se avaa uuden integraatiosuunnan (NetSuite → Hubi).
- **Konsernisiirron alustus luo jatko-CR:t tarkistamatta, että ne voidaan käsitellä**, ja tunnistaa duplikaatin vain
  Pending-tilaisista. Sama riski kuin kohdan 10 tarkistuksissa; ei muuteta tässä.

## Vaihtoehdot, joita ei valittu

- **Tyypin 13 käsittelijän yleistäminen tyypille 14:** hylätty, erilliset käsittelijät pitävät repon symmetrisenä.
- **Takautuvuusraja käsittelijään (Needs Review) tai Hubiin (validointi):** hylätty, automaattinen oikaisu tuottaa saman
  kuin käsin tehty paketti.
- **Kesken kuun päivän pyöristys kuun loppuun:** hylätty, päivä on aina virhe ja pitää näkyä.
- **Duplikaatti Done- tai Needs Review -tilaan:** hylätty, Error näkyy virheenä ja sallii uudelleenajon.
- **Rekisteriin vain ei-tyhjät arvot:** hylätty, vanhan työnantajan kustannuspaikka ja henkilönumero raportoitaisiin
  uudelle työnantajalle.
- **Verovapaus Hubista:** hylätty, työnantajasiirto poistaa sen aina, joten NetSuite asettaa sen.

# ADR 0028 — RI-rivin raportointipäivä määräytyy CR:n käsittelykuukaudesta, pidennys poikkeuksena

- **Päivämäärä:** 2026-12-02
- **Tila:** Hyväksytty (tuoteomistaja, grilling-istunto 1.–2.12.2026)
- **Koskee:** `netsuite-monthly-reporting`: viisi UE:tä (`ue_reporting_item_late_redemption_prolongation.js` C3,
  `ue_reporting_item_maintenance_prolongation.js` C4, `ue_reporting_item_intermediary_months.js`,
  `ue_reporting_item_transfers.js`, `ue_reporting_item_mid_term_redemption_return_theft_loss.js`)
- **Kumoaa:** liiketoimintapäätöksen 15.9.2026 "C3 ja C4 kirjoittavat aina seuraavan kuun 1. päivälle" (C3:n kommentti
  `ue_reporting_item_late_redemption_prolongation.js:180-189`)
- **Käsitteet:** [`CONTEXT.md`](../../CONTEXT.md) *Raportointipäivä*
- **Toteutus:** TASKS T115

## Konteksti

Viisi UE:tä valitsee RI-rivin raportointipäivän itse kolmella eri säännöllä: C3 ja C4 aina seuraava kuu (Helsinki),
tauko-UE kuluva kuu 1. päivänä ennen klo 02:00, siirto- ja keskenkauden lunastus -UE seuraava kuu palvelimen kellosta
(~10 h Helsinkiä jäljessä, joten kuun 1. päivän aamuna ne osuvat kuluvaan kuuhun vahingossa). Uusi ajojärjestys
(pidennys 1437 → CR-käsittely 1199 → 1452 → 1453 → 1451, kuun 1. päivänä) käsittelee pidennykset ennen kuukauden rivien
luontia, mutta C3 kirjoitti ne seuraavaan kuuhun: 1.12.2026 332 pidennystä meni 1.1.2027:lle ja korjattiin kolmella importilla.

Kuukausiraportointi kuvaa tilannetta raportointihetkellä; takautuvia rivejä ei raportoida. Jälkiveloitus (tyyppi 7) ja
hyvitys (tyyppi 11) ovat erillisiä laskuja eivätkä muuta sopimusrivejä, jotka laskuttavat etukäteen kuussa M kuukauden M+1
(todennettu 2.12.2026: koodi `handler_jalki.js`, `handler_hyvitys.js`; laskujen vuokrakausi vs. päiväys).

## Päätös

1. **Muu kuin pidennys:** CR:n UE kirjoittaa rivin käsittelykuukautta (Helsingin kalenteri) seuraavan kuun 1. päivälle,
   tai myöhemmälle, jos muutos tulee voimaan myöhemmin (nykyinen `max(official_end + 1, …)` säilyy). Koskee tyyppejä
   1, 2, 3, 6, 8, 9, 13 ja 14. Tauko-UE:n klo 02:00 -poikkeus poistuu. Asiakaspalvelu luo tauko- ja siirto-CR:iä minä
   päivänä tahansa, joten ajoitukseen ei voi nojata.
2. **Pidennyksellä on yksi kirjoittaja, C3.** Pidennys = tyypin 7 CR, jonka nimessä on "pidennys" (1437:n
   `… - pidennys - jälkiveloitus`). C3 kirjoittaa käsittelykuukauden 1. päivän riville **molemmat tekstit**: päättymispäivän
   muutoksen (*"Vuokrakauden päättymispäivä on muuttunut: vanha → uusi."*) ja myöhästyneen lunastuksen (*"Pyörän lunastus on
   myöhässä…"*). Vanha päättymispäivä = CR:n jakson alku − 1 päivä, uusi = `official_end` (päätelty; CR:n tilannekuva
   `cr_bike_snapshot.js` ei tallenna vanhaa päättymispäivää).
3. **C4 ohittaa pidennyksen.** C4 ei näe syytä rekisteristä, joten se hakee pyörältä tyypin 7 CR:n, joka on tilassa 3
   (In Progress) ja jonka nimessä on "pidennys" (`handler_jalki` päivittää rekisterin ennen kuin dispatcher asettaa CR:n
   Doneksi). Löytyessä C4 ei kirjoita mitään. Muut päättymispäivän siirrot (Staria-huoltopidennys, käsin muokkaus, muut
   käsittelijät) C4 kirjoittaa kuten ennenkin, seuraavaan kuuhun (kohta 1).
4. C3 ja C4 muutetaan samassa muutoksessa. Jos C4:n tunnistus pettää, C3:n rivillä on silti molemmat tekstit ja C4:n
   teksti tulee lisäksi seuraavaan kuuhun: virhe näkyy tuplahuomiona, ei puuttuvana tietona.
5. 1452/1453/1451:n "päivä < 7" -sääntöön ei kosketa.

## Hylätyt vaihtoehdot

- **"Seuraava vapaa raportointipäivä" ja sulkemismerkki** (1452 sulkee päivän käynnistyessään; merkkinä 1452:n rivit,
  `scriptnote`-loki tai oma tietue): ratkaisi saman, mutta vaati uuden tietueen tai epäsuoran signaalin, ja testiajot ja C4:n
  CR-linkittömät rivit tekivät rivi- ja lokisignaalista epäluotettavan. Käsittelykuukausisääntö ei tarvitse sulkemista.
- **1452:n "päivä < 7" kaikille UE:ille:** päivinä 2–6 käsitelty CR kirjoittaisi jo raportoituun kuuhun.
- **`can_be_updated` raportoitu-merkkinä + 1453:n jälkikorjaus:** kaksi merkitystä yhdessä kentässä, ~32 000 kirjoitusta
  kuussa, korjaus kuukautta myöhässä.
- **Pyöräkohtaiset paikat (kuluva + seuraava, ylivuoto Warningiin):** siirtoparit, paketit ja C3+C4 tuottavat tarkoituksella
  useamman kirjoituksen samalle kuulle; Warning pidättäisi koko työnantajan (D8).
- **C3 ja C4 kirjoittavat kumpikin oman tekstinsä samalle kuulle** (C4 tunnistaa pidennyksen ja valitsee käsittelykuukauden):
  lopputulos riippuisi kahden UE:n yhteistyöstä, ja C4:n tunnistuksen pettäessä tekstit jakautuisivat kahdelle kuukaudelle
  (*"lunastus on myöhässä"* yhtenä, *"päättymispäivä muuttunut"* seuraavana) ilman että mikään kaatuu.
- **Uusi CR-tyyppi 15 *Vuokrakauden pidennys* omalla käsittelijällä** (päivittää rekisterin, luo jälkiveloitus-CR:n tyypiksi 7
  ilman `official_end`ia ja kirjoittaa RI-rivin): yksi kirjoittaja, mutta ei poista juurta. Käsittelijän rekisteripäivitys
  laukaisee C4:n joka tapauksessa, joten C4:n on silti tunnistettava ja ohitettava pidennys. Lisäksi uusi listan arvo,
  käsittelijä ja dispatcherin haara, toinen CR jokaista pidennystä kohti (~330 kuussa), RI-rivien kirjoitus siirtyisi osin
  cr-scriptsiin (raportointisäännöt kahteen repoon), ja lukijat on käytävä läpi: 1437 (luonti ja tuplaehto 5), 1479
  (S5:n jälkiveloitustunnistus, T104), 1480 (jälkiveloituksen kattavuus), `tools/paylink-hyvitys.mjs`, cf-gbb-toolsin
  tarkistukset, kuukausitarkistuslista ja ADR:t 0009, 0012, 0019. Sama tulos (yksi kirjoittaja) saadaan muuttamalla C3:a ja
  C4:ää, jotka T115 muuttaa muutenkin. Oma tyyppi harkitaan vasta, jos pidennys tarvitsee muutakin omaa käsittelyä.
- **Laskutussääntö** ("kuluva kuu, jos CR muuttaa kuluvan kuun laskutusta"): tyypit 7 ja 11 eivät muuta laskutusta, joten
  sääntö perustui väärään oletukseen.

## Seuraukset

- Rivi, joka kirjoitettaisiin jo raportoidulle kuukaudelle, ei koskaan näkyisi (1452 ohittaa pyörän, jolla on Ended-rivi
  millä tahansa päivällä, `hasAnyEndedRiEver`; 1453 lukee vain ajopäivän ja myöhemmät). Sääntö estää tämän kaikilta
  muilta kuin pidennykseltä.
- **Tarkistus:** seuraavan kuun rivi, jolla on pelkkä päättymispäivän muutosteksti (C4), vaikka pyörän pidennys-CR käsiteltiin
  edellisessä kuussa, tarkoittaa että C4:n tunnistus petti (T115:n hyväksymiskriteeri ja kuukausiajon kysely). Pelkkä C4-teksti
  ilman pidennys-CR:ää on oikein (muu päättymispäivän siirto).
- **Pidennys 1452:n jälkeen:** C3 yhdistää muutoksen jo raportoituun riviin. Seuraavan kuun 1452 luo rivin oikealla
  päättymispäivällä, mutta huomioteksti jää raportoimatta. Ajojärjestyksen portti G3 (kaikki pidennys-CR:t Done ennen
  1452:ta) on siksi pysyvä.
- 1.12.2026 siirtopaketit (CR 8637, 8640), jotka kirjoittivat joulukuulle palvelimen kellon takia, kirjoittaisivat tällä
  säännöllä tammikuulle.
- Tyypillä 14 (*Siirto TA – alustus*) ei ole käsittelijää eikä UE:ta (0 CR:ää 2.12.2026); sääntö koskee sitä, kun sellainen tehdään.
- Tarkistukset RI3/RI4 (T100) tulkitsevat "seuraavan raportointipäivän" saman säännön mukaan.

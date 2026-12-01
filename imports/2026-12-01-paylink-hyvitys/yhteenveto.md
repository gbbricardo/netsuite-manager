## 2026-12-01T04:03:47.246Z: KUIVAHARJOITUS

- Kuukausi: 2026-12
- Parametrit: --month 2026-12
- Valittuja CR:iä: 332
- Hyvitysrivin netto/ALV on kuivaharjoituksessa paikallinen arvio; Paylink laskee oikean jaon.
- Sääntö: hyvitys 80,00 € brutto (ALV 25,5 %, fi_standard) rivinä `Hyvitys MM/YYYY` viimeisenä; summa ≥ 80,65 € → hyvitysrivi, < 80,65 € → tilaus poistetaan (ADR 0012 k. 5, päätös 1.12.2026)

| status | kpl |
|---|---|
| muutettaisiin | 257 |
| poistettaisiin | 73 |
| ohitettaisiin | 2 |

- Hyvitysrivejä lisättäisiin: 257 kpl, yhteensä 20560,00 €
- Tilauksia poistettaisiin: 73 kpl, arvo yhteensä 3693,40 €

### Läpikäynnin syyt
- tilausta ei löydy: 1
- useampi avoin loppulunastustilaus: 1

### Läpikäyntipyörät
- B031964, CR 8550, tilaus -: tilausta ei löydy
- B003047, CR 8584, tilaus 351160 340722: useampi avoin loppulunastustilaus

### Virheet
- ei yhtään

## 2026-12-01T04:08:35.691Z: TESTI

- Testitilaus 372382, kuukausi 2026-12

### Vaiheet
- OK: luotu tilaus 372382 (5503), summa 250,00 €, ei lähetetty asiakkaalle
- OK: päätös: add
- OK: hyvitysrivi: muutettu; tarkistus ok; 
- OK: summa jälkeen 170,00 € (odotettu 170,00), rivit: Työsuhdepyörän loppulunastus 300,00 € | Hyvitys -50,00 € | Hyvitys 12/2026 -80,00 €
- OK: hyvitysrivin netto -63,75 €, ALV -16,25 € (odotettu noin -63,75 / -16,25)
- OK: uusinta-ajo: tilauksella on jo rivi Hyvitys 12/2026
- OK: poisto: poistettu; DELETE HTTP 204; GET HTTP 404; tarkistus ok
- Sääntö: hyvitys 80,00 € brutto (ALV 25,5 %, fi_standard) rivinä `Hyvitys MM/YYYY` viimeisenä; summa ≥ 80,65 € → hyvitysrivi, < 80,65 € → tilaus poistetaan (ADR 0012 k. 5, päätös 1.12.2026)

| status | kpl |
|---|---|
| muutettu | 1 |
| poistettu | 1 |

- Hyvitysrivejä lisätty: 1 kpl, yhteensä 80,00 €
- Tilauksia poistettu: 1 kpl, arvo yhteensä 170,00 €

### Läpikäynnin syyt
- ei yhtään

### Läpikäyntipyörät
- ei yhtään

### Virheet
- ei yhtään

## 2026-12-01T04:10:03.954Z: APPLY

- Kuukausi: 2026-12
- Parametrit: --month 2026-12 --apply
- Valittuja CR:iä: 332
- Sääntö: hyvitys 80,00 € brutto (ALV 25,5 %, fi_standard) rivinä `Hyvitys MM/YYYY` viimeisenä; summa ≥ 80,65 € → hyvitysrivi, < 80,65 € → tilaus poistetaan (ADR 0012 k. 5, päätös 1.12.2026)

| status | kpl |
|---|---|
| muutettu | 257 |
| poistettu | 73 |
| ohitettu | 2 |

- Hyvitysrivejä lisätty: 257 kpl, yhteensä 20560,00 €
- Tilauksia poistettu: 73 kpl, arvo yhteensä 3693,40 €

### Läpikäynnin syyt
- tilausta ei löydy: 1
- useampi avoin loppulunastustilaus: 1

### Läpikäyntipyörät
- B031964, CR 8550, tilaus -: tilausta ei löydy
- B003047, CR 8584, tilaus 351160 340722: useampi avoin loppulunastustilaus

### Virheet
- ei yhtään


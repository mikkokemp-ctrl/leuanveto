# Vetoloki

Suomenkielinen lisäpainoleuanvedon harjoituspäiväkirja. Ohjelmassa on 18 viikkoa ja kaksi kilpailua. Julkaisuvalmis sovellus löytyy tiedostosta `index.html`. Sen tarvitsemat resurssit ovat kansiossa `assets`.

## Julkaise GitHub Pagesissa

1. Pura ZIP omalla koneellasi ja luo GitHubissa tyhjä repositorio, esimerkiksi `vetoloki`.
2. Valitse **Add file → Upload files**. Siirrä puretun kansion sisältö repositorion juureen. Varmista, että `index.html` ja `assets` näkyvät rinnakkain heti juuritasolla.
3. Tallenna tiedostot **main**-haaraan. Valitse **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Valitse **main** ja **/ (root)**. Paina **Save** ja avaa GitHubin näyttämä sivuston osoite julkaisun valmistuttua.

Julkaisu toimii ilman rakennusvaihetta, palvelinta, API-avaimia tai ulkoisia kirjastoja lataavia verkkopyyntöjä. GitHubin ilmaisella tasolla Pages edellyttää julkista repositoriota. Huomioi sivuston ja lähdekoodin näkyvyys ennen julkaisua. [GitHubin julkaisuohje](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Ensimmäinen käyttö ja tietojen siirto

- Vaihda esimerkkipainot kohdasta **Asetukset**. Toinen vaihtoehto on tuoda omat tiedot aiemmasta Vetolokista.
- Lataa aiemmassa versiossa **Kehitys → Lataa varmuuskopio**. Avaa julkaistu GitHub Pages -versio ja valitse **Kehitys → Palauta varmuuskopio**. Valitse lataamasi JSON-tiedosto. Tarkista tiedot ennen vahvistamista. Palautus korvaa saman sivuston nykyiset selaintiedot.
- Kirjaa aamupaino viikon tiedoista. Oletuspäivä on maanantai. Voit antaa viikolle oman maksimilisäpainon. Muussa tapauksessa sovellus käyttää jakson lähtöarvoa.
- Kirjaa sarjojen todelliset lisäpainot ja toistot ja paina **Tallenna treeni**. Hylätty veto on 0 toistoa. Kisapäivinä on kolme yritystä. Onnistuneen tuloksen voi ottaa käyttöön seuraavan jakson maksimina.
- Teho lasketaan kokonaiskuormasta. Esimerkiksi 80 kg:n kehonpainolla ja 50 kg:n maksimilisäpainolla 100 % vastaa 130 kg. Kun teho on 80 %, lisäpaino on 0,80 × 130 − 80 = 24 kg.

## Tietosuoja

GitHub Pages -versio tallentaa kirjaukset käyttämäsi selaimen paikalliseen tallennustilaan. Tallennus on selain- ja osoitekohtainen. Laite tai selain ei synkronoi tietoja toisen laitteen, GitHubin tai yksityisen Vetolokin kanssa. Samassa selainprofiilissa sivun avaava henkilö voi nähdä kirjaukset. Älä käytä jaettua selainprofiilia. Saman verkkotunnuksen muut sivut voivat päästä saman alkuperän selaintietoihin. Käytä luotettavaa omaa sivustoa.

Lataa JSON-varmuuskopio säännöllisesti, erityisesti ennen laitteen vaihtoa tai selaimen tietojen tyhjentämistä. Säilytä varmuuskopiot ja CSV-viennit yksityisesti repositorion ulkopuolella. CSV on tarkoitettu taulukkolaskentaan. JSON on palautettava varmuuskopio. Tallentamattomat luonnokset eivät sisälly varmuuskopioon.

## Kilpailukausi 2027

| Ajankohta | Ohjelma |
| --- | --- |
| 4.1.–13.2. | Voima, viimeistely ja SM-kilpailu Helsingissä 13.2. |
| 15.–21.2. | Palautuminen |
| 22.2.–21.3. | Perusvoimaa ja nousujohteisia ykkösiä |
| 27.3. | Jakson raskain harjoitusveto 95 %, jos lämmittely on sujuva |
| 3.4. | Varman avauspainon kokeilu 93 % |
| 5.4. ja 7.4. | 2 × 2 / 75 % ja 2 × 1 / 70 % |
| 8.–9.4. | Lepo leuanvedosta |
| 10.4. | Suomen Cup, M40, Hämeenlinna |
| 12.4.–9.5. | Palautuminen ja perusvoima |

Ohjelma on suunniteltu terveelle, kokeneelle harjoittelijalle. Säädä työpainot päivän kunnon mukaan. [Kilpailukalenteri](https://www.slry.fi/kilpailukalenteri/) · [Taustaa voimaharjoittelun keventämisestä](https://pmc.ncbi.nlm.nih.gov/articles/PMC7552788/)

## Kehittäjälle

Muokattavat lähteet löytyvät kansiosta `src`. Harjoitukset, päivämäärät ja laskenta ovat tiedostossa `src/plan.ts`. Selainversio käyttää Reactia, Lucidea, Zodia ja esbuildia. Rakentamiseen ja testeihin sopii Node.js 24.

```sh
npm ci
npm test
npm run build
```

Julkaise myös päivittyneet `assets/vetoloki.js` ja `assets/vetoloki.css`. Selain käyttää valmiita tiedostoja. Väliaikaista paikallista kokeilua varten voi käyttää komentoa `python3 -m http.server 8000 --bind 127.0.0.1` ja avata selaimessa osoitteen `http://127.0.0.1:8000/`. Kolmansien osapuolten lisenssit löytyvät tiedostosta `THIRD_PARTY_NOTICES.txt`.

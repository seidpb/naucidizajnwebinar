# Nauči Dizajn: landing stranica za webinar

Besplatni Zoom webinar „3 sata dnevno. 30 dana. Tvoj prvi plaćeni sajt.”, petak, 11. decembar 2026. u 19h.

Statičan sajt (HTML, CSS, JS), bez build koraka. Radi direktno na GitHub Pages.

## Struktura

```
nauci-dizajn-webinar/
├── index.html        cela stranica
├── css/style.css     stilovi (desktop, tablet, mobilni)
├── js/main.js        odbrojavanje + iskačuća forma
└── images/           sve fotografije i logo
    ├── logo.svg                trenutno se ne koristi na stranici (za podnožje ili favicon)
    ├── nikola-brojac.webp      Nikola naslonjen na brojač (hero)
    ├── nikola-predavanje.webp  sekcija „Ko je Nikola”
    ├── justin-nikola.webp      Justinova priča
    ├── dragana.webp
    ├── silvana.webp
    ├── gordana.webp
    └── katarina.webp
```

## Objavljivanje na GitHub Pages

1. Napravi novi repozitorijum i ubaci sadržaj ovog foldera u njegov koren (`index.html` mora biti u korenu).
2. **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
3. Posle minut-dva sajt je na `https://<korisnik>.github.io/<repozitorijum>/`.
4. Za sopstveni domen: u istom meniju upiši domen u **Custom domain** i podesi DNS kod registra.

## Kad menjaš CSS ili JS

U `index.html` povećaj broj verzije u linkovima (`css/style.css?v=3` → `?v=4`, isto za `js/main.js`). Tako pregledači i GitHub Pages odmah učitaju novi fajl umesto starog iz keša.

## Pre objavljivanja treba popuniti

- [ ] **Forma:** u `index.html` (traži `TODO`) upiši `action` URL forme iz email servisa (MailerLite, ActiveCampaign, Zoom registracija…). Polja se zovu `ime` i `email`. Proveri da li servis traži drugačije nazive polja. Dok je `action="#"`, prijava se ne šalje nigde, nego se samo prikazuje poruka zahvalnosti.
- [ ] **Politika privatnosti i uslovi korišćenja:** zameni `#politika-privatnosti` i `#uslovi-koriscenja` u podnožju pravim linkovima. Politika je obavezna jer forma prikuplja ime i email.
- [ ] **Termin:** datum i vreme su u `index.html` (tekst) i u `js/main.js` (konstanta `START`, za odbrojavanje). Ako se termin promeni, menjaj oba mesta, kao i link „Dodaj u kalendar” (`dates=` u UTC).

## Još nije na stranici (u izradi)

- Sekcija „Za koga je / za koga nije”
- Česta pitanja (FAQ)
- Završni poziv na prijavu
- Stranica zahvalnosti posle prijave

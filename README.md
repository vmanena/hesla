# Hesla krok za krokem

Praktický průvodce bezpečnou správou hesel krok za krokem.

Web: https://hesla.manena.info/

## Snímky obrazovky

### Jednotné parametry

| Parametr | Hodnota |
| --- | --- |
| Rozměry | 1440 × 900 px (16 : 10) |
| Formát | PNG |
| Přiblížení prohlížeče | 100 % |
| DPR (Device Pixel Ratio) | 1 |
| Barevný režim | Světlý |
| Jazyk | Čeština |
| Obsah | Pouze webová stránka, bez lišt prohlížeče |
| Kurzor | Nezobrazovat |

Snímky nezmenšujeme ani nepřevádíme do JPEG.

### Ruční pořízení v Chrome nebo Edge

1. Nastavte přiblížení prohlížeče na 100 % (Ctrl+0).
2. Otevřete vývojářské nástroje (F12).
3. Zapněte režim zařízení (Ctrl+Shift+M).
4. Vyberte Responsive a nastavte 1440 × 900 px, DPR 1 (případně zobrazte volbu DPR v nabídce režimu zařízení).
5. Zkontrolujte češtinu a světlý režim stránky.
6. Otevřete příkazovou nabídku vývojářských nástrojů (Ctrl+Shift+P).
7. Vyberte **Capture screenshot**, nikoli Capture full size screenshot.

### Uložení a pojmenování

Snímky ukládáme do `public/screenshots/<nazev-navodu>/`. Používáme pořadové číslo a krátký popis bez diakritiky.

Příklad pro založení účtu (plánované názvy dalších snímků):

- `public/screenshots/zalozeni-uctu/01-registrace.png`
- `public/screenshots/zalozeni-uctu/02-overeni-emailu.png`
- `public/screenshots/zalozeni-uctu/03-hlavni-heslo.png`
- `public/screenshots/zalozeni-uctu/04-dokonceni-registrace.png`

V návodech používáme prvek figure s třídou `guide-screenshot`, obrázek s alternativním textem a popiskem a odkaz na originál v nové kartě. Společný styl je v `src/layouts/Guide.astro`.

### Automatické pořizování

Používáme Playwright (Chromium) v GitHub Actions. Aktuálně je implementován pouze snímek veřejného registračního formuláře Bitwardenu na evropském serveru. Další kroky registrace a ověření e-mailu pořizujeme ručně.

- Workflow: [screenshots.yml](.github/workflows/screenshots.yml)
- Skript: [registration.mjs](scripts/screenshots/registration.mjs)
- Prostředí: Ubuntu 24.04, Node.js 22, Playwright 1.58.2; závislosti jsou instalovány odděleně od webu.

Postup:

1. V repozitáři otevřete **Actions → Generování snímků obrazovky → Run workflow** a vyberte větev main.
2. Skript otevře registrační formulář, počká na e-mailové pole a načtení písem a pořídí PNG s jednotnými parametry.
3. Výsledek je dostupný jako artefakt `bitwarden-registrace` po dobu 14 dnů.
4. Pokud se snímek změnil, workflow vytvoří samostatnou větev a pull request pomocí Git a GitHub CLI. Pokud se nezměnil, PR nevznikne.
5. Zkontrolujte jazyk, čitelnost, obsah a nepřítomnost citlivých údajů. Teprve poté PR slučte do main.
6. Cloudflare Pages sestaví a nasadí aktualizovaný web.

Pro vytváření PR musí být v Settings → Actions → General → Workflow permissions povoleno **Allow GitHub Actions to create and approve pull requests**.

### Bezpečnost a plán další automatizace

- Nikdy nezveřejňujeme skutečná hesla, osobní údaje, platné ověřovací odkazy, TOTP klíče, autentizační QR kódy ani obnovovací kódy.
- Citlivé údaje nesmí být ani v artefaktech nebo historii veřejného repozitáře. Kontrolujeme je před nahráním.
- Pro budoucí automatizaci práce s trezorem plánujeme samostatný testovací účet s výhradně fiktivními údaji a MFA pomocí TOTP.
- Přihlašovací údaje a TOTP klíč budou uloženy v GitHub Actions Secrets (nikoli v kódu). Workflow s těmito údaji bude spouštěno pouze z důvěryhodné větve main. Oba faktory budou automatizaci dostupné, proto nejde o nezávislé faktory z pohledu zabezpečení automatizace.
- Přístup automatizace do e-mailové schránky neplánujeme. Registraci a ověření účtu provedeme ručně.
- Automatizace přihlášení do trezoru zatím není implementována.

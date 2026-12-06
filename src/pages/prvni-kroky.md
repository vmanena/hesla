---
layout: ../layouts/Guide.astro
title: "Práce s hesly"
---

> **Než začnete**
>
> Ujistěte se, že jste v Bitwardenu přihlášeni a máte odemčený trezor. Poznáte to podle modré ikony <img src="/screenshots/prvni-kroky/01-odemceno.png" alt="Bitwarden" width="20" height="20" style="display:inline-block;vertical-align:middle;width:20px;height:20px" /> bez zámečku v liště prohlížeče.
>
> Pokud je ikona šedá <img src="/screenshots/pomoc/02-neprihlaseno.png" alt="" width="20" height="20" style="display:inline-block;vertical-align:middle;width:20px;height:20px" /> nebo je na ní malý zámeček <img src="/screenshots/pomoc/03-uzamceno.png" alt="" width="20" height="20" style="display:inline-block;vertical-align:middle;width:20px;height:20px" />, podívejte se do sekce [Potřebuji poradit](/pomoc/#automaticke-vyplnovani).


Vyberte, co se chcete naučit:

<nav aria-label="Přehled návodu">
  <a href="#vytvoreni-noveho-uctu-na-webu" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Vytvoření nového účtu na webu</span></a>
  <a href="#prihlaseni-pomoci-ulozeneho-hesla" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Přihlášení pomocí uloženého hesla</span></a>
  <a href="#rucni-pridani-udaju" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Ruční přidání údajů do trezoru</span></a>
</nav>

<h2 id="vytvoreni-noveho-uctu-na-webu">Vytvoření nového účtu na webu</h2>

Na příkladu registrace v e-shopu Datart si ukážeme, jak vytvořit heslo a uložit přihlašovací údaje. Na snímcích jsou fiktivní registrační údaje.

### Vygenerujte heslo

**Heslo nemusíte vymýšlet sami.** Klikněte do pole pro heslo. Bitwarden vám nabídne vygenerované heslo. Klikněte na **Vyplnit vygenerované heslo**. Pokud chcete jiné heslo, klikněte na ikonu kruhových šipek vpravo.

<figure class="guide-screenshot">
  <a href="/screenshots/prvni-kroky/02-generator.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/prvni-kroky/02-generator.png" alt="Nabídka vygenerovaného hesla při registraci." width="1476" height="768" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nabídka vygenerovaného hesla při registraci. Kliknutím snímek zvětšíte.</figcaption>
</figure>

### Uložte přihlašovací údaje

Po vyplnění hesla klikněte na **Uložit do Bitwardenu**. V pravém horním rohu prohlížeče se zobrazí nabídka **Uložit přihlašovací údaje**. Zkontrolujte adresu webu a uživatelské jméno a klikněte na **Uložit**.

<figure class="guide-screenshot">
  <a href="/screenshots/prvni-kroky/03-ulozeni.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/prvni-kroky/03-ulozeni.png" alt="Nabídka uložení přihlašovacích údajů do Bitwardenu." width="1706" height="844" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nabídka uložení přihlašovacích údajů do Bitwardenu. Kliknutím snímek zvětšíte.</figcaption>
</figure>

Bitwarden si zapamatuje přihlašovací údaje za vás. Vygenerované heslo si nemusíte pamatovat ani nikam zapisovat. Dokončete registraci podle pokynů webu. Samotné uložení údajů do Bitwardenu účet na webu nevytvoří.

### Jak poznáte, že máte heslo uložené?

U ikony Bitwardenu <img src="/screenshots/prvni-kroky/04-pocet-polozek.png" alt="Bitwarden s číslem 1" width="26" height="26" style="display:inline-block;vertical-align:middle;width:26px;height:26px" /> v liště prohlížeče se zobrazí číslo 1. Znamená to, že máte v trezoru uložené jedny přihlašovací údaje pro právě otevřený web. Pokud máte na stejném webu více účtů, může být číslo vyšší.

<h2 id="prihlaseni-pomoci-ulozeneho-hesla">Přihlášení pomocí uloženého hesla</h2>

**Otevřete web, na kterém se chcete přihlásit.** Číslo 1 u ikony Bitwardenu v liště prohlížeče znamená, že pro tento web máte v trezoru uložené jedny přihlašovací údaje.

<figure class="guide-screenshot">
  <a href="/screenshots/prvni-kroky/05-web.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/prvni-kroky/05-web.png" alt="Ikona Bitwardenu s jedničkou na otevřeném webu." width="1482" height="274" loading="lazy" decoding="async" />
  </a>
  <figcaption>Ikona Bitwardenu s jedničkou na otevřeném webu. Kliknutím snímek zvětšíte.</figcaption>
</figure>

**Klikněte do pole pro e-mail nebo uživatelské jméno.** Bitwarden vám nabídne uložené přihlašovací údaje pro tento web. Klikněte na požadovaný účet. Bitwarden vyplní uživatelské jméno i heslo. Poté klikněte na tlačítko **Přihlásit se**. Heslo nemusíte znát, opisovat ani kopírovat.

<figure class="guide-screenshot">
  <a href="/screenshots/prvni-kroky/06-vyplneni.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/prvni-kroky/06-vyplneni.png" alt="Nabídka uložených přihlašovacích údajů ve formuláři." width="643" height="690" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nabídka uložených přihlašovacích údajů ve formuláři. Kliknutím snímek zvětšíte.</figcaption>
</figure>

### Když automatické vyplňování nefunguje

Klikněte na ikonu Bitwardenu v liště prohlížeče. U příslušné položky můžete použít tlačítko **Vyplnit**. Pokud ani tento způsob nefunguje, klikněte na ikonu kopírování a vyberte **Kopírovat uživatelské jméno** nebo **Kopírovat heslo**. Zkopírované údaje vložte do příslušných polí formuláře pomocí Ctrl + V.

<figure class="guide-screenshot">
  <a href="/screenshots/prvni-kroky/07-kopirovani.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/prvni-kroky/07-kopirovani.png" alt="Nabídka kopírování uživatelského jména nebo hesla." width="610" height="638" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nabídka kopírování uživatelského jména nebo hesla. Kliknutím snímek zvětšíte.</figcaption>
</figure>

<h2 id="rucni-pridani-udaju">Ruční přidání údajů do trezoru</h2>

### Přidání položky v rozšíření

Otevřete v prohlížeči rozšíření Bitwardenu a klikněte na modré tlačítko **+** v pravém dolním rohu. Vyberte typ položky, kterou chcete vytvořit.

Bitwarden nemusíte používat pouze k ukládání hesel k webovým stránkám. Pomocí položky **Poznámka** můžete bezpečně uchovávat například PIN k SIM kartě, kombinaci k číselnému zámku nebo licenční klíče k programům.

<figure class="guide-screenshot">
  <a href="/screenshots/prvni-kroky/08-rucni-pridani.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/prvni-kroky/08-rucni-pridani.png" alt="Nabídka typů nových položek v rozšíření Bitwardenu." width="492" height="611" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nabídka typů nových položek v rozšíření Bitwardenu. Kliknutím snímek zvětšíte.</figcaption>
</figure>

### Přidání položky ve webovém trezoru

Nové položky můžete přidávat také přímo ve webovém trezoru. Pokud jste si založili účet podle našeho návodu, používáte evropský server.

Otevřete [vault.bitwarden.eu](https://vault.bitwarden.eu/), přihlaste se a klikněte na tlačítko **+ Přidat** v pravém horním rohu.

<figure class="guide-screenshot">
  <a href="/screenshots/prvni-kroky/09-webovy-trezor.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/prvni-kroky/09-webovy-trezor.png" alt="Tlačítko Přidat ve webovém trezoru Bitwardenu." width="1102" height="649" loading="lazy" decoding="async" />
  </a>
  <figcaption>Tlačítko Přidat ve webovém trezoru Bitwardenu. Kliknutím snímek zvětšíte.</figcaption>
</figure>

## Co dál?

<a class="action-link" href="/zabezpeceni/">Zabezpečení účtu →</a>

<a class="action-link" href="/prenos-hesel/">Přenos stávajících hesel →</a>


---
layout: ../layouts/Guide.astro
title: "Bitwarden na počítači"
verified: "6. 12. 2026"
---

## 1. Nainstalujte rozšíření do prohlížeče

Bitwarden můžete používat přímo ve svém webovém prohlížeči pomocí rozšíření (doplňku). To vám umožní ukládat a automaticky vyplňovat přihlašovací údaje.

<a class="action-link" href="https://get.bitwarden.com/" target="_blank" rel="noopener noreferrer">Nainstalovat rozšíření Bitwarden</a>

Odkaz vás přesměruje na instalaci rozšíření pro prohlížeč, který právě používáte.

Další instalační soubory a rozšíření pro jiné prohlížeče najdete na [stránce Bitwarden ke stažení](https://bitwarden.com/download/).

V následujících krocích si ukážeme instalaci v prohlížeči Google Chrome. V ostatních prohlížečích je postup podobný.

## 2. Dokončete instalaci

V Chrome Web Store zkontrolujte, že vydavatelem rozšíření je **Bitwarden Inc.** Klikněte na **Add to Chrome (Přidat do Chromu)**.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/01-chrome-web-store.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/01-chrome-web-store.png" alt="Bitwarden v Chrome Web Store." width="1120" height="245" loading="lazy" decoding="async" />
  </a>
  <figcaption>Bitwarden v Chrome Web Store. Kliknutím snímek zvětšíte.</figcaption>
</figure>

Chrome zobrazí požadovaná oprávnění. Přístup k webovým stránkám umožňuje rozšíření rozpoznávat přihlašovací formuláře a vyplňovat údaje. Instalaci potvrďte tlačítkem **Přidat**.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/02-potvrzeni-instalace.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/02-potvrzeni-instalace.png" alt="Potvrzení instalace rozšíření." width="494" height="300" loading="lazy" decoding="async" />
  </a>
  <figcaption>Potvrzení instalace rozšíření. Kliknutím snímek zvětšíte.</figcaption>
</figure>

## 3. Nastavte výchozího správce hesel

Bitwarden nabídne nastavení jako výchozí správce hesel prohlížeče. Doporučujeme používat jednoho správce hesel, aby se nabídky automatického vyplňování nepřekrývaly. Klikněte na **Pokračovat**.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/03-vychozi-spravce.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/03-vychozi-spravce.png" alt="Nastavení výchozího správce hesel." width="650" height="655" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nastavení výchozího správce hesel. Kliknutím snímek zvětšíte.</figcaption>
</figure>

Chrome požádá o další oprávnění ke změně nastavení souvisejících s ochranou soukromí. Bitwarden je potřebuje k vypnutí vestavěného správce hesel. Klikněte na **Povolit**. Toto nastavení je volitelné a můžete je také přeskočit.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/04-dalsi-opravneni.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/04-dalsi-opravneni.png" alt="Dodatečné oprávnění ke změně nastavení prohlížeče." width="492" height="255" loading="lazy" decoding="async" />
  </a>
  <figcaption>Dodatečné oprávnění ke změně nastavení prohlížeče. Kliknutím snímek zvětšíte.</figcaption>
</figure>

## 4. Přihlaste se

Po úspěšném nastavení klikněte na **Přihlásit se**.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/05-uvitani.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/05-uvitani.png" alt="Úvodní obrazovka rozšíření po nastavení." width="520" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption>Úvodní obrazovka rozšíření po nastavení. Kliknutím snímek zvětšíte.</figcaption>
</figure>

> **Důležité: Pokud jste si založili účet podle našeho návodu, vyberte evropský server bitwarden.eu.** Volbu serveru najdete dole pod textem Přistupujete na. Účty na evropském a americkém serveru jsou oddělené.

Zadejte e-mailovou adresu svého účtu a klikněte na **Pokračovat**.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/06-email-server.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/06-email-server.png" alt="Přihlašovací formulář se zvýrazněnou volbou evropského serveru." width="520" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption>Přihlašovací formulář se zvýrazněnou volbou evropského serveru. Kliknutím snímek zvětšíte.</figcaption>
</figure>

Zadejte hlavní heslo, které jste vytvořili při zakládání účtu, a klikněte na **Přihlásit se**.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/07-hlavni-heslo.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/07-hlavni-heslo.png" alt="Zadání hlavního hesla (e-mailová adresa skryta)." width="520" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption>Zadání hlavního hesla (e-mailová adresa skryta). Kliknutím snímek zvětšíte.</figcaption>
</figure>

Pokud máte zapnuté vícefázové ověřování pomocí ověřovací aplikace, zadejte aktuální kód z této aplikace a klikněte na **Pokračovat v přihlášení**. Při použití jiné metody postupujte podle zobrazených pokynů.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/08-overovaci-kod.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/08-overovaci-kod.png" alt="Výzva k zadání kódu z ověřovací aplikace." width="520" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption>Výzva k zadání kódu z ověřovací aplikace. Kliknutím snímek zvětšíte.</figcaption>
</figure>

## 5. Otevřete svůj trezor

**Hotovo!** Nyní máte přístup ke svému trezoru přímo z prohlížeče. Pokud jste si ještě žádné údaje neuložili, může být trezor prázdný.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/09-trezor.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/09-trezor.png" alt="Trezor v rozšíření Bitwardenu (e-mailová adresa skryta)." width="520" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption>Trezor v rozšíření Bitwardenu (e-mailová adresa skryta). Kliknutím snímek zvětšíte.</figcaption>
</figure>

**Tip:** Pokud ikonu Bitwardenu na liště Chromu nevidíte, klikněte na ikonu rozšíření (dílek skládačky) a připněte Bitwarden pomocí ikony špendlíku.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/10-pripnuti.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/10-pripnuti.png" alt="Připnutí Bitwardenu na lištu prohlížeče Chrome." width="345" height="256" loading="lazy" decoding="async" />
  </a>
  <figcaption>Připnutí Bitwardenu na lištu prohlížeče Chrome. Kliknutím snímek zvětšíte.</figcaption>
</figure>

## Co dál?

<a class="action-link" href="/telefon/">Bitwarden v telefonu →</a>

<a class="action-link" href="/zabezpeceni/">Zabezpečení účtu →</a>

### Zdroje

[Rozšíření Bitwarden – oficiální dokumentace](https://bitwarden.com/help/getting-started-browserext/)

[Výběr serveru](https://bitwarden.com/help/choose-my-server/)


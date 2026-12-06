---
layout: ../layouts/Guide.astro
title: "Potřebuji poradit"
---

Vyberte problém, který potřebujete vyřešit:

<nav aria-label="Přehled otázek">
  <a href="#prihlaseni" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Nedaří se mi přihlásit, i když zadávám správné údaje</span></a>
  <a href="#automaticke-vyplnovani" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Nefunguje mi automatické vyplňování</span></a>
</nav>

<h2 id="prihlaseni">Nedaří se mi přihlásit, i když zadávám správné údaje</h2>

Nejprve zkontrolujte, zda se přihlašujete na správný server. Bitwarden používá dva oddělené regiony:

- **bitwarden.eu** – evropský server.
- **bitwarden.com** – americký server.

Pokud jste si založili účet podle našeho návodu, vyberte **bitwarden.eu**. Při přihlášení na nesprávný server se může zobrazit chyba, jako kdybyste zadali nesprávné hlavní heslo.

V rozšíření prohlížeče najdete volbu serveru ve spodní části přihlašovací obrazovky u textu **Přistupujete na**. Klikněte na aktuální server a vyberte správný region.

<figure class="guide-screenshot">
  <a href="/screenshots/pocitac/06-email-server.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pocitac/06-email-server.png" alt="Přihlašovací formulář se zvýrazněnou volbou evropského serveru." width="520" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption>Volba serveru v rozšíření Bitwardenu. Kliknutím snímek zvětšíte.</figcaption>
</figure>

Pokud se přihlašujete přímo do webového trezoru Bitwardenu, můžete server přepnout ve spodní části přihlašovací stránky u textu **Přistupujete na**.

<figure class="guide-screenshot">
  <a href="/screenshots/pomoc/01-webovy-server.png" target="_blank" rel="noopener noreferrer" aria-label="Zvětšit snímek">
    <img src="/screenshots/pomoc/01-webovy-server.png" alt="Přihlášení do webového trezoru se zvýrazněnou volbou serveru." width="505" height="840" loading="lazy" decoding="async" />
  </a>
  <figcaption>Volba serveru ve webovém trezoru. Kliknutím snímek zvětšíte.</figcaption>
</figure>

Můžete se také zkusit přihlásit přímo do webového trezoru na serveru, kde jste si účet založili.

<a class="action-link" href="https://vault.bitwarden.eu/" target="_blank" rel="noopener noreferrer">Otevřít evropský trezor ↗</a>

Pokud problém přetrvává, zkontrolujte e-mailovou adresu, rozložení klávesnice a klávesu Caps Lock.

<h2 id="automaticke-vyplnovani">Nefunguje mi automatické vyplňování</h2>

Nejprve se podívejte na ikonu Bitwardenu v liště prohlížeče.

<img src="/screenshots/pomoc/02-neprihlaseno.png" alt="" width="20" height="20" style="display:inline-block;vertical-align:middle;margin:0 4px 2px 0;width:20px;height:20px" /> **Šedá ikona Bitwardenu** – nejste přihlášeni. Klikněte na ikonu a přihlaste se.

<img src="/screenshots/pomoc/03-uzamceno.png" alt="" width="20" height="20" style="display:inline-block;vertical-align:middle;margin:0 4px 2px 0;width:20px;height:20px" /> **Modrá ikona Bitwardenu s malým zámečkem** – jste přihlášeni, ale trezor je uzamčený. Klikněte na ikonu a odemkněte trezor.

Pokud automatické vyplňování nefunguje ani po odemknutí trezoru, ověřte, zda je rozšíření aktivní a automatické vyplňování povolené.

### Zdroje

- [Výběr serveru – oficiální dokumentace](https://bitwarden.com/help/choose-my-server/)
- [Oficiální nápověda Bitwardenu](https://bitwarden.com/help/)

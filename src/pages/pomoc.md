---
layout: ../layouts/Guide.astro
title: "Potřebuji poradit"
---

## Nedaří se mi přihlásit, i když zadávám správné údaje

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

## Nefunguje mi automatické vyplňování

Ověřte, že je trezor odemčený a rozšíření nebo automatické vyplňování povolené.

### Zdroje

- [Výběr serveru – oficiální dokumentace](https://bitwarden.com/help/choose-my-server/)
- [Oficiální nápověda Bitwardenu](https://bitwarden.com/help/)

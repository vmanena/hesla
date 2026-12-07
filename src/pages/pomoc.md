---
layout: ../layouts/Guide.astro
title: "Potřebuji poradit"
---

Vyberte problém, který potřebujete vyřešit:

<nav aria-label="Přehled otázek">
  <a href="#prihlaseni" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Nedaří se mi přihlásit, i když zadávám správné údaje</span></a>
  <a href="#automaticke-vyplnovani" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Nefunguje mi automatické vyplňování</span></a>
  <a href="#zapomenute-heslo" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Zapomněl jsem hlavní heslo k Bitwardenu</span></a>
  <a href="#druhy-faktor" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Nemám přístup k dvoufázovému ověření</span></a>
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

<a class="action-link" href="https://vault.bitwarden.eu/" target="_blank" rel="noopener noreferrer">Otevřít evropský trezor</a>

Pokud problém přetrvává, zkontrolujte e-mailovou adresu, rozložení klávesnice a klávesu Caps Lock.

<h2 id="automaticke-vyplnovani">Nefunguje mi automatické vyplňování</h2>

Nejprve se podívejte na ikonu Bitwardenu v liště prohlížeče.

<img src="/screenshots/pomoc/02-neprihlaseno.png" alt="" width="20" height="20" style="display:inline-block;vertical-align:middle;margin:0 4px 2px 0;width:20px;height:20px" /> **Šedá ikona Bitwardenu** – nejste přihlášeni. Klikněte na ikonu a přihlaste se.

<img src="/screenshots/pomoc/03-uzamceno.png" alt="" width="20" height="20" style="display:inline-block;vertical-align:middle;margin:0 4px 2px 0;width:20px;height:20px" /> **Modrá ikona Bitwardenu s malým zámečkem** – jste přihlášeni, ale trezor je uzamčený. Klikněte na ikonu a odemkněte trezor.

Pokud automatické vyplňování nefunguje ani po odemknutí trezoru, ověřte, zda je rozšíření aktivní a automatické vyplňování povolené.

<h2 id="zapomenute-heslo">Zapomněl jsem hlavní heslo k Bitwardenu</h2>

U běžného osobního účtu vám Bitwarden nemůže obnovit ani zaslat hlavní heslo. Je to důsledek způsobu šifrování trezoru, který chrání vaše údaje i před samotným provozovatelem služby.

> **Neodhlašujte se z Bitwardenu na ostatních zařízeních a nemažte aplikaci.** Možná ještě máte přístup ke svým uloženým údajům.

- Nejprve ověřte [správný server a přihlašovací údaje](#prihlaseni).
- Pokud jste si nastavili nápovědu k hlavnímu heslu, nechte si ji zaslat e-mailem. Nápověda není samotné heslo.
- Zkontrolujte ostatní zařízení. Pokud můžete trezor odemknout PINem nebo biometrií, zachraňte dostupné údaje ručním přenesením do nového trezoru. Neodhlašujte se, dokud neověříte, že máte vše potřebné.
- Pokud jste si předem nastavili nouzový přístup, přihlášení pomocí zařízení nebo vhodného přístupového klíče, vyzkoušejte tuto možnost. U školního či pracovního účtu se obraťte na správce, pokud organizace podporuje obnovu účtu.

<a class="action-link" href="https://vault.bitwarden.eu/#/hint">Vyžádat nápovědu k hlavnímu heslu (EU)</a>

Pokud žádná možnost nepomůže, budete muset založit nový účet. Smazání původního účtu je nevratné a odstraní jeho osobní uložené údaje. Přistupujte k němu až jako k poslední možnosti.

[Další možnosti při zapomenutí hlavního hesla – oficiální návod](https://bitwarden.com/help/forgot-master-password/)

<h2 id="druhy-faktor">Nemám přístup k dvoufázovému ověření</h2>

Ztratili jste telefon, pořídili si nový nebo už nemáte přístup k ověřovací aplikaci? Pokud znáte hlavní heslo, stále můžete mít možnost získat přístup k trezoru.

Nejprve zkuste obnovit ověřovací aplikaci z její zálohy, pokud ji máte, nebo využít jinou dříve nastavenou metodu ověření.

### Mám obnovovací kód

Pokud jste si při aktivaci dvoufázového přihlášení bezpečně uložili obnovovací kód Bitwardenu, otevřete stránku pro obnovu přístupu na správném serveru.

<a class="action-link" href="https://vault.bitwarden.eu/#/recover-2fa/">Obnovit přístup pomocí obnovovacího kódu (EU)</a>

Zadejte e-mailovou adresu, hlavní heslo a obnovovací kód. U běžného osobního účtu se tím vypnou nastavené metody dvoufázového přihlášení. Poté si ověřování znovu nastavte a bezpečně uložte nový obnovovací kód.

### Nemám obnovovací kód

> **Neodhlašujte se z ostatních zařízení, na kterých ještě máte přístup k trezoru.**

Pokud jste stále přihlášeni ve webovém trezoru, zkuste zobrazit obnovovací kód v nastavení zabezpečení. Pokud máte přístup pouze v jiné aplikaci Bitwardenu, zkuste bezpečně exportovat dostupná data nebo je ručně zachránit před založením nového účtu.

U pracovního či školního účtu může pomoci správce, pokud byla předem nastavena obnova účtu. Pomoci může také dříve nastavený nouzový přístup s oprávněním převzít účet.

Pokud žádná možnost nefunguje, může být přístup k původnímu trezoru nenávratně ztracen.

Jak si obnovovací kód uložit a dvoufázové přihlášení znovu nastavit, najdete v našem návodu [Zabezpečení účtu](/zabezpeceni/).

### Zdroje

[Výběr serveru – oficiální dokumentace](https://bitwarden.com/help/choose-my-server/)

[Oficiální nápověda Bitwardenu](https://bitwarden.com/help/)

[Zapomenuté hlavní heslo – Bitwarden](https://bitwarden.com/help/forgot-master-password/)

[Ztráta přístupu k dvoufázovému přihlášení – Bitwarden](https://bitwarden.com/help/lost-two-step-device/)

[Obnovovací kód – Bitwarden](https://bitwarden.com/help/two-step-recovery-code/)

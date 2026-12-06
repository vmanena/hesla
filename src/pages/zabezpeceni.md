---
layout: ../layouts/Guide.astro
title: "Zabezpečení účtu"
---

Dvoufázové přihlašování chrání váš účet dalším ověřovacím krokem. Kromě hlavního hesla budete při přihlášení potřebovat také ověřovací kód.

## Dvoufázové ověření pomocí mobilní aplikace

### 1. Připravte si mobilní ověřovací aplikaci

Pokud již používáte mobilní ověřovací aplikaci, můžete ji použít i pro Bitwarden. Pokud žádnou nemáte, nainstalujte si do telefonu například jednu z následujících aplikací. Obě jsou zdarma a dostupné pro Android i iOS.

**Google Authenticator** – [Google Play](https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2) · [App Store](https://apps.apple.com/cz/app/google-authenticator/id388497605)

**Bitwarden Authenticator** – [Oficiální stránka s odkazy ke stažení pro Android a iOS](https://bitwarden.com/products/authenticator/)

### 2. Otevřete nastavení zabezpečení účtu

Otevřete webový trezor Bitwardenu a přihlaste se. Pokud jste si účet založili podle našeho návodu, použijte evropský server.

<a class="action-link" href="https://vault.bitwarden.eu/">Otevřít webový trezor Bitwardenu (EU)</a>

V levé nabídce klikněte na **Nastavení → Zabezpečení**. V horní části vyberte záložku **Dvoufázové přihlášení**.

<figure class="guide-screenshot">
  <a href="/screenshots/zabezpeceni/01-nastaveni.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/zabezpeceni/01-nastaveni.png" alt="Nastavení dvoufázového přihlašování." width="1329" height="861" loading="lazy" decoding="async" /></a>
  <figcaption>Nastavení dvoufázového přihlašování.</figcaption>
</figure>

### 3. Aktivujte ověřování pomocí mobilní aplikace

V části **Poskytovatelé** najděte položku **Ověřovací aplikace** a klikněte na **Spravovat**. Zelená fajfka označuje již aktivní metodu.

<figure class="guide-screenshot">
  <a href="/screenshots/zabezpeceni/02-poskytovatele.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/zabezpeceni/02-poskytovatele.png" alt="Výběr ověřovací aplikace." width="942" height="399" loading="lazy" decoding="async" /></a>
  <figcaption>Výběr ověřovací aplikace.</figcaption>
</figure>

Zadejte hlavní heslo ke svému trezoru a klikněte na **Pokračovat**.

<figure class="guide-screenshot">
  <a href="/screenshots/zabezpeceni/03-hlavni-heslo.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/zabezpeceni/03-hlavni-heslo.png" alt="Potvrzení totožnosti hlavním heslem." width="544" height="258" loading="lazy" decoding="async" /></a>
  <figcaption>Potvrzení totožnosti hlavním heslem.</figcaption>
</figure>

Bitwarden zobrazí QR kód a tajný klíč.

<figure class="guide-screenshot">
  <a href="/screenshots/zabezpeceni/04-qr-kod.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/zabezpeceni/04-qr-kod.png" alt="Nastavení ověřovací aplikace. QR kód a klíč jsou pouze ilustrační." width="544" height="663" loading="lazy" decoding="async" /></a>
  <figcaption>Nastavení ověřovací aplikace. QR kód a klíč jsou pouze ilustrační.</figcaption>
</figure>

V mobilní ověřovací aplikaci vyberte možnost přidání účtu a namířte fotoaparát telefonu na QR kód zobrazený na monitoru počítače.

<figure class="guide-screenshot">
  <a href="/screenshots/zabezpeceni/05-skenovani.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/zabezpeceni/05-skenovani.png" alt="Ilustrační snímek – vzhled a ovládání se mohou lišit podle použité ověřovací aplikace." width="600" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Ilustrační snímek – vzhled a ovládání se mohou lišit podle použité ověřovací aplikace.</figcaption>
</figure>

Šestimístný kód z mobilní aplikace zadejte do pole **Ověřovací kód** a klikněte na **Zapnout**.

### 4. Bezpečně si uložte obnovovací kód

Na stránce **Dvoufázové přihlášení** klikněte na tlačítko **Zobrazit kód pro obnovení**.

<figure class="guide-screenshot">
  <a href="/screenshots/zabezpeceni/06-kod-pro-obnoveni.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/zabezpeceni/06-kod-pro-obnoveni.png" alt="Tlačítko Zobrazit kód pro obnovení." width="936" height="316" loading="lazy" decoding="async" /></a>
  <figcaption>Zobrazení kódu pro obnovení.</figcaption>
</figure>

Kód si vytiskněte nebo opište a uložte na bezpečné místo mimo trezor. Pomůže vám vypnout dvoufázové přihlašování, pokud ztratíte přístup k ověřovací aplikaci.

> Obnovovací kód ani tajný klíč nikomu nesdělujte. Neukládejte obnovovací kód pouze do trezoru, ke kterému byste mohli ztratit přístup.

### 5. Vyzkoušejte přihlášení

V anonymním okně prohlížeče otevřete webový trezor a přihlaste se. Pokud Bitwarden požádá o ověřovací kód, opište aktuální kód z mobilní aplikace. Původní přihlášenou relaci zatím ponechte otevřenou.

## Další možnosti zabezpečení

Další nastavení a způsoby zabezpečení najdete v oficiální dokumentaci Bitwardenu (v angličtině).

[Další způsoby dvoufázového přihlašování – ověřování e-mailem](https://bitwarden.com/help/setup-two-step-login-email/)

[Automatické zamykání a odhlašování trezoru](https://bitwarden.com/help/vault-timeout/)

[Odemykání trezoru pomocí PINu](https://bitwarden.com/help/unlock-with-pin/)

[Odemykání trezoru pomocí biometrických údajů](https://bitwarden.com/help/biometrics/)

[Rozdíl mezi přihlášením a odemknutím trezoru](https://bitwarden.com/help/understand-log-in-vs-unlock/)

[Oficiální nápověda Bitwardenu](https://bitwarden.com/help/)

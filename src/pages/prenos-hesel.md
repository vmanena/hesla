---
layout: ../layouts/Guide.astro
title: "Přenos hesel"
---

Pokud už máte hesla uložená v prohlížeči nebo jiném správci hesel, nemusíte je do Bitwardenu přepisovat ručně. Můžete je přenést pomocí importu.

## Oficiální návody

Vyberte, odkud chcete hesla přenést. Následující návody Bitwardenu jsou v angličtině.

<nav aria-label="Oficiální návody">
  <a href="https://bitwarden.com/help/import-from-chrome/" style="display:block;margin:8px 0"><span>Google Chrome, Microsoft Edge a další prohlížeče založené na Chromiu</span></a>
  <a href="https://bitwarden.com/help/import-from-firefox/" style="display:block;margin:8px 0"><span>Mozilla Firefox</span></a>
  <a href="https://bitwarden.com/help/import-from-safari/" style="display:block;margin:8px 0"><span>Safari a macOS</span></a>
  <a href="https://bitwarden.com/help/import-from-1password/" style="display:block;margin:8px 0"><span>1Password</span></a>
  <a href="https://bitwarden.com/help/import-from-lastpass/" style="display:block;margin:8px 0"><span>LastPass</span></a>
  <a href="https://bitwarden.com/help/import-from-keepass/" style="display:block;margin:8px 0"><span>KeePass</span></a>
  <a href="https://bitwarden.com/help/import-data/" style="display:block;margin:8px 0"><span>Další možnosti importu</span></a>
</nav>

> **Pozor:** Exportované soubory CSV obsahují hesla v nešifrované podobě. Nikomu je neposílejte a po úspěšném importu a kontrole údajů je odstraňte i z koše.

## Přenos hesel z Google Chrome do Bitwardenu

Následující postup ukazuje přenos hesel pomocí rozšíření Bitwardenu v prohlížeči Chrome ve Windows.

### 1. Exportujte hesla z Google Chrome

Do adresního řádku prohlížeče Chrome zadejte `chrome://password-manager/settings` a stiskněte Enter. Vyhledejte sekci **Export hesel** a klikněte na tlačítko **Stáhnout soubor**.

<figure class="guide-screenshot">
  <a href="/screenshots/prenos-hesel/01-export-chrome.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/prenos-hesel/01-export-chrome.png" alt="Export hesel ve Správci hesel Google." width="801" height="756" loading="lazy" decoding="async" /></a>
  <figcaption>Export hesel ve Správci hesel Google.</figcaption>
</figure>

Zobrazí-li se výzva k ověření totožnosti, zadejte heslo k počítači a klikněte na **OK**.

<figure class="guide-screenshot">
  <a href="/screenshots/prenos-hesel/02-overeni-windows.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/prenos-hesel/02-overeni-windows.png" alt="Ověření totožnosti ve Windows." width="457" height="356" loading="lazy" decoding="async" /></a>
  <figcaption>Ověření totožnosti ve Windows.</figcaption>
</figure>

Hesla se uloží do souboru CSV. Zapamatujte si, kam jste soubor uložili.

### 2. Importujte hesla do Bitwardenu

Otevřete rozšíření Bitwardenu a odemkněte svůj trezor. V pravém dolním rohu klikněte na **Nastavení** a vyberte **Volby trezoru**.

<figure class="guide-screenshot">
  <a href="/screenshots/prenos-hesel/03-volby-trezoru.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/prenos-hesel/03-volby-trezoru.png" alt="Nastavení a Volby trezoru." width="482" height="601" loading="lazy" decoding="async" /></a>
  <figcaption>Nastavení a Volby trezoru.</figcaption>
</figure>

Klikněte na položku **Import**.

<figure class="guide-screenshot">
  <a href="/screenshots/prenos-hesel/04-import.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/prenos-hesel/04-import.png" alt="Položka Import ve volbách trezoru." width="482" height="601" loading="lazy" decoding="async" /></a>
  <figcaption>Položka Import ve volbách trezoru.</figcaption>
</figure>

V novém okně vyberte v části **Formát souboru** možnost **Chrome**. Klikněte na **Vybrat soubor** a vyhledejte dříve uložený soubor CSV. Poté klikněte na **Importovat**.

<figure class="guide-screenshot">
  <a href="/screenshots/prenos-hesel/05-format-a-soubor.png" target="_blank" rel="noopener noreferrer"><img src="/screenshots/prenos-hesel/05-format-a-soubor.png" alt="Výběr formátu Chrome, souboru CSV a tlačítka Importovat." width="466" height="623" loading="lazy" decoding="async" /></a>
  <figcaption>Výběr formátu Chrome, souboru CSV a tlačítka Importovat.</figcaption>
</figure>

### 3. Zkontrolujte importovaná hesla

Otevřete svůj trezor a zkontrolujte, zda se přihlašovací údaje přenesly. Vyzkoušejte přihlášení k některému ze svých účtů. Import zbytečně neopakujte, mohl by vytvořit duplicitní položky.

### 4. Odstraňte exportovaný soubor

Po úspěšném importu a kontrole hesel smažte soubor CSV i z koše. Pokud se uložil také do synchronizované složky, zkontrolujte i její koš a případné další kopie.

Pokud používáte Bitwarden jako výchozího správce hesel, zkontrolujte v nastavení Správce hesel Google, že je vypnutá volba **Nabízet ukládání hesel a přístupových klíčů**. Na prvním snímku je tato volba již vypnutá a ovládaná rozšířením Bitwarden.

## Co dál?

<a class="action-link" href="/prvni-kroky/">První kroky →</a>

<a class="action-link secondary" href="/zabezpeceni/">Zabezpečení účtu →</a>


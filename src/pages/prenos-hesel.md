---
layout: ../layouts/Guide.astro
title: "Přenos hesel"
---

Pokud už máte hesla uložená v prohlížeči nebo jiném správci hesel, nemusíte je do Bitwardenu přepisovat ručně. Můžete je přenést pomocí importu.

Vyberte, odkud chcete hesla přenést:

<nav aria-label="Přehled návodů">
  <a href="#chrome" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Přenos hesel z Google Chrome do Bitwardenu</span></a>
  <a href="#dalsi" style="display:flex;align-items:flex-start;gap:8px;margin:8px 0"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:3px"><path d="m6 9 6 6 6-6"/></svg><span>Přenos z dalších prohlížečů a aplikací</span></a>
</nav>

> **Pozor:** Exportované soubory CSV obsahují hesla v nešifrované podobě. Nikomu je neposílejte a po úspěšném importu a kontrole údajů je odstraňte i z koše.

<h2 id="chrome">Přenos hesel z Google Chrome do Bitwardenu</h2>

Následující postup ukazuje přenos hesel pomocí rozšíření Bitwardenu v prohlížeči Chrome ve Windows.

### 1. Exportujte hesla z Google Chrome

V prohlížeči Chrome otevřete nabídku se třemi tečkami, přejděte do **Nastavení** a vyhledejte Správce hesel Google. V něm otevřete **Nastavení**.

Nebo zkopírujte následující adresu, vložte ji do adresního řádku prohlížeče Chrome a stiskněte Enter.

<div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:12px 0 20px">
  <code style="overflow-wrap:anywhere">chrome://password-manager/settings</code>
  <button type="button" id="copy-chrome-address" hidden style="font:inherit;font-size:.9rem;color:var(--blue);background:white;border:1px solid var(--line);border-radius:8px;padding:6px 10px;cursor:pointer;align-items:center;gap:6px"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>Kopírovat adresu</button>
  <span id="copy-chrome-status" role="status" style="font-size:.9rem"></span>
</div>

<script>
  const copyButton = document.getElementById('copy-chrome-address');
  const copyStatus = document.getElementById('copy-chrome-status');
  if (copyButton && copyStatus && navigator.clipboard) {
    copyButton.hidden = false;
    copyButton.style.display = 'inline-flex';
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('chrome://password-manager/settings');
        copyStatus.textContent = 'Adresa zkopírována.';
      } catch {
        copyStatus.textContent = 'Adresu označte a zkopírujte ručně.';
      }
    });
  }
</script>

Vyhledejte sekci **Export hesel** a klikněte na tlačítko **Stáhnout soubor**.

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

<h2 id="dalsi">Přenos z dalších prohlížečů a aplikací</h2>

Vyberte, odkud chcete hesla přenést. Následující návody Bitwardenu jsou v angličtině.

<nav aria-label="Oficiální návody">
  <a href="https://bitwarden.com/help/import-from-chrome/" style="display:block;margin:8px 0"><span>Microsoft Edge a další prohlížeče založené na Chromiu</span></a>
  <a href="https://bitwarden.com/help/import-from-firefox/" style="display:block;margin:8px 0"><span>Mozilla Firefox</span></a>
  <a href="https://bitwarden.com/help/import-from-safari/" style="display:block;margin:8px 0"><span>Safari a macOS</span></a>
  <a href="https://bitwarden.com/help/import-from-1password/" style="display:block;margin:8px 0"><span>1Password</span></a>
  <a href="https://bitwarden.com/help/import-from-lastpass/" style="display:block;margin:8px 0"><span>LastPass</span></a>
  <a href="https://bitwarden.com/help/import-from-keepass/" style="display:block;margin:8px 0"><span>KeePass</span></a>
  <a href="https://bitwarden.com/help/import-data/" style="display:block;margin:8px 0"><span>Další možnosti importu</span></a>
</nav>

## Co dál?

<a class="action-link" href="/zabezpeceni/">Zabezpečení účtu →</a>


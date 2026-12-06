---
layout: ../layouts/Guide.astro
title: "Je to bezpečné?"
verified: "6. 12. 2026"
---
Svěřit všechna hesla jedné aplikaci může na první pohled působit riskantně. Bitwarden má ale několik důležitých bezpečnostních mechanismů a jeho zabezpečení pravidelně prověřují nezávislí odborníci.

## Může Bitwarden číst moje hesla?

Bitwarden používá koncové šifrování. Obsah trezoru se šifruje už na vašem zařízení, ještě před odesláním na server. Při běžném používání osobního účtu nemá provozovatel klíč potřebný k přečtení vašich hesel. Tomuto principu se říká *zero knowledge*.

Podrobnosti najdete v [technickém popisu zabezpečení](https://bitwarden.com/help/bitwarden-security-white-paper/).

## Co když někdo napadne servery Bitwardenu?

Krádež zašifrované databáze sama o sobě neznamená, že útočník získal čitelná hesla. Může se však pokoušet uhodnout hlavní heslo a data dešifrovat. Proto je důležité zvolit dlouhé a jedinečné hlavní heslo.

Šifrování není ochranou proti všem typům útoků, například proti škodlivému programu na vašem zařízení nebo podvržené aplikaci.

## Kdo kontroluje bezpečnost Bitwardenu?

Bitwarden zveřejňuje výsledky externích bezpečnostních prověrek. Mezi příklady patří:

- **Cure53 (2023):** prověrky webové a desktopové aplikace a rozšíření prohlížeče.
- **Unit 42 (2025):** prověrka mobilních aplikací.
- **Fracture Labs (2025):** prověrka webové aplikace a síťových komponent.
- **ETH Zürich (2025, zveřejněno v únoru 2026):** analýza kryptografie v situaci, kdy by server ovládal útočník.

Poslední uvedená analýza odhalila i slabiny. Bitwarden popisuje provedené a plánované nápravy i případy, kdy riziko přijal. Audit tedy není potvrzením bezchybnosti, ale příležitostí chyby najít a řešit.

[Přehled auditů a odkazy na zprávy](https://bitwarden.com/help/is-bitwarden-audited/) · [Vyjádření Bitwardenu k analýze ETH Zürich](https://bitwarden.com/blog/security-through-transparency-eth-zurich-audits-bitwarden-cryptography/)

## Splňuje Bitwarden bezpečnostní normy?

Bitwarden uvádí následující certifikaci a nezávislá auditorská posouzení:

- **ISO/IEC 27001:** norma pro systém řízení bezpečnosti informací v organizaci.
- **SOC 2 Type II:** auditorské posouzení vybraných kontrol a jejich fungování během určitého období.
- **SOC 3:** zpráva určená širší veřejnosti.

Tyto dokumenty vypovídají o bezpečnostních procesech a kontrolách v příslušném rozsahu. Neznamenají, že aplikace nemůže obsahovat chybu.

[Certifikace, auditorské zprávy a informace o souladu s normami](https://bitwarden.com/compliance/) (zpráva SOC 3 je dostupná veřejně, SOC 2 na vyžádání).

## Je možné kontrolovat zdrojový kód?

Zdrojový kód Bitwardenu je veřejně dostupný. Odborníci tak mohou zkoumat, jak aplikace funguje, a upozorňovat na chyby. Samotná dostupnost kódu bezpečnost nezaručuje, ale usnadňuje nezávislou kontrolu.

[Zdrojové kódy na GitHubu](https://github.com/bitwarden)

## Je bezpečná i bezplatná verze?

Ano. Základní ochrana osobního trezoru šifrováním není podmíněna placeným předplatným. Pro běžnou správu hesel můžete používat bezplatný účet.

## Co mohu pro bezpečnost udělat já?

- Používejte dlouhé, jedinečné hlavní heslo a bezpečně si uložte jeho záložní kopii.
- Zapněte dvoufázové přihlašování (MFA) a bezpečně uložte obnovovací kód.
- Instalujte aplikace a rozšíření pouze z důvěryhodných oficiálních zdrojů.
- Aktualizujte aplikace, prohlížeč i operační systém a zamykejte trezor, když jej nepoužíváte.

> Žádná aplikace nezaručuje stoprocentní bezpečnost. Správně používaný správce hesel ale výrazně snižuje rizika spojená se slabými a opakovaně používanými hesly.

<a class="action-link" href="/zabezpeceni/">Jak zabezpečit svůj účet →</a>

### Další informace

- [Časté otázky k bezpečnosti (Bitwarden)](https://bitwarden.com/help/security-faqs/)
- [Technická dokumentace zabezpečení (Bitwarden)](https://bitwarden.com/help/bitwarden-security-white-paper/)

Odkazované odborné materiály jsou převážně v angličtině. Tato stránka je nezávislým vysvětlením, nikoli vlastním bezpečnostním auditem Bitwardenu.

---
layout: ../layouts/Guide.astro
title: Proč zvolit Bitwarden ve škole?
---

Tato stránka je určena správcům IT, ICT koordinátorům a vedení škol, kteří hledají vhodného správce hesel pro zaměstnance nebo chtějí učit žáky bezpečné práci s hesly.

## Proč právě Bitwarden?

- **Nízká vstupní bariéra.** Bezplatný individuální tarif zahrnuje ukládání hesel, synchronizaci mezi zařízeními, generátor hesel a dvoufázové přihlášení pomocí ověřovací aplikace. [Porovnání tarifů](https://bitwarden.com/help/password-manager-plans/).
- **Nezávislost na platformě.** K dispozici jsou rozšíření prohlížečů, mobilní a desktopové aplikace i webový trezor. [Podporované platformy](https://bitwarden.com/help/enterprise-feature-list/).
- **Čeština.** Český jazyk patří mezi podporované překlady. [Lokalizace](https://bitwarden.com/help/localization/).
- **Transparentnost.** Zdrojové kódy jsou veřejně dostupné; jednotlivé části podléhají různým licencím. [Zdrojové kódy a licence](https://bitwarden.com/open-source/).
- **Nezávislé bezpečnostní kontroly.** Výrobce zveřejňuje výsledky externích auditů a informace o certifikacích. [Audity a certifikace](https://bitwarden.com/help/is-bitwarden-audited/). Více také v našem článku [Je to bezpečné?](/je-to-bezpecne/).

## Individuální účty, nebo centrální správa?

Bezplatný individuální účet může být vhodný pro výuku a osvojení bezpečných návyků. Není však náhradou za centrální správu služebních přístupových údajů.

| Tarif | Možnosti |
| --- | --- |
| Free (individuální) | Osobní trezor bez centrální správy školy. |
| Free (organizace) | Sdílení mezi dvěma uživateli, nejvýše dvě kolekce. |
| Teams | Placené organizační řešení, skupiny, protokoly událostí a integrace adresářů. |
| Enterprise | Navíc SSO, vynucování bezpečnostních pravidel, obnova účtů a možnost vlastního hostování organizace. |

[Podrobné porovnání tarifů](https://bitwarden.com/help/password-manager-plans/)

[Organizace a sdílené trezory](https://bitwarden.com/help/about-organizations/)

[Bezpečnostní zásady Enterprise](https://bitwarden.com/help/policies/)

Pro školu doporučuji oddělit osobní hesla od služebních a u sdílených služebních údajů nastavit vlastnictví a přístupová oprávnění tak, aby nezávisela na jediném zaměstnanci. Při odchodu zaměstnance odeberte přístupy a změňte sdílená hesla, která mohl znát.

[Začleňování uživatelů a předávání správy](https://bitwarden.com/help/onboarding-and-succession/)

## Nasazení na školní počítače

Rozšíření lze distribuovat pomocí nástrojů pro správu zařízení a prohlížečů, například zásad skupiny nebo Microsoft Intune. Samotná distribuce rozšíření ovšem neznamená centrální správu trezorů.

[Technický přehled možností nasazení a správy](https://bitwarden.com/help/enterprise-feature-list/)

Doporučuji nejprve pilotní nasazení na několika počítačích, ověřit automatické vyplňování ve školních aplikacích a nastavit pravidla zamykání trezoru. Na sdílených počítačích věnujte zvláštní pozornost oddělení uživatelských profilů a odhlašování.

## Cloud, nebo vlastní server?

Bitwarden umožňuje využít cloud s evropským nebo americkým regionem. Účty a organizace v jednotlivých regionech jsou oddělené. Region proto zvolte před zakládáním účtů.

[Výběr serveru](https://bitwarden.com/help/choose-my-server/)

Alternativou je vlastní provoz serveru. Ten ale přenáší odpovědnost za aktualizace, dostupnost, zálohování a obnovu na provozovatele. Vlastní hostování organizačního řešení pro školu je součástí tarifu Enterprise; vlastní server tedy automaticky neznamená bezplatné organizační funkce.

[Dokumentace vlastního hostování](https://bitwarden.com/help/self-host-bitwarden/)

## GDPR a ochrana osobních údajů

Výrobce popisuje šifrování trezorů, bezpečnostní audity a mechanismy předávání osobních údajů. Evropský region může být jedním z kritérií výběru, ale sám o sobě nezaručuje soulad školy s GDPR.

[Informace o ochraně soukromí](https://bitwarden.com/privacy/)

[GDPR, audity a certifikace](https://bitwarden.com/help/is-bitwarden-audited/)

Před plošným nasazením doporučuji s pověřencem posoudit účel zpracování, smluvní podmínky, role školy a dodavatele, případnou zpracovatelskou smlouvu a pravidla uchovávání údajů. Při použití žáky ověřte také aktuální věkové a smluvní podmínky služby; bezplatnost sama o sobě neznamená vhodnost pro všechny věkové skupiny.

## Jak začít ve škole

1. Rozhodněte, zda potřebujete individuální používání, nebo organizační správu.
2. Vyzkoušejte řešení s malou skupinou zaměstnanců.
3. Stanovte pravidla pro hlavní heslo, dvoufázové přihlášení, obnovu přístupu a sdílení služebních hesel.
4. Připravte postup pro nástup a odchod zaměstnanců.
5. Proškolte uživatele a teprve potom rozšiřujte nasazení.

Nemusíte vytvářet vlastní uživatelské návody. Na tomto webu jsou zdarma k dispozici české postupy pro [založení účtu](/zalozeni-uctu/), [instalaci na počítači](/pocitac/), [práci s hesly](/prvni-kroky/), [přenos hesel](/prenos-hesel/) i [zabezpečení účtu](/zabezpeceni/).

<a class="action-link" href="/">Přejít na přehled návodů</a>

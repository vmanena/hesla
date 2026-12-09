---
layout: ../../layouts/Guide.astro
title: Proč zvolit Proton Pass ve škole?
---

> Návod vychází z oficiální dokumentace. České názvy ovládacích prvků a vlastní snímky ještě ověřujeme.

Tato stránka je určena správcům IT, ICT koordinátorům a vedení škol. Rozlišujeme výuku bezpečných návyků a nasazení správce hesel pro provoz školy.

## Proč právě Proton Pass?

Bezplatný individuální tarif umožňuje seznámit uživatele s generováním, ukládáním a vyplňováním hesel. Klientské aplikace mají otevřený zdrojový kód a výrobce zveřejňuje bezpečnostní audity. Viz [Je to bezpečné?](/proton/je-to-bezpecne/).

## Individuální účty, nebo centrální správa?

| Varianta | Využití |
| --- | --- |
| Free | Individuální používání, výuka na fiktivních účtech. |
| Plus | Rozšířené osobní funkce; nenahrazuje organizační správu. |
| Pass Basic | Bezplatná organizační varianta uváděná v některých verzích ceníku; dostupnost a omezení ověřte před nasazením. |
| Pass Essentials | Organizační správa a bezpečné sdílení. |
| Pass Professional | Pokročilé zásady, skupiny, protokolování, SSO a SCIM. |

[Oficiální porovnání tarifů (česky)](https://proton.me/cs/business/pass/pricing) · [Anglický ceník](https://proton.me/business/pass/pricing)

Nabídka se může lišit podle regionu a času. Speciální školní licenci ani plošnou slevu pro české školy nemáme potvrzenou. Vyžádejte si individuální nabídku a ověřte podmínky pro žáky, zaměstnance a minimální počet licencí.

## Centrální správa

Organizační správce může podle tarifu přidávat a odebírat uživatele, spravovat oprávnění a relace a vyžadovat MFA. Dokumentace popisuje také hromadné přidávání uživatelů prostřednictvím CSV. Před nákupem ověřte podporu požadovaného poskytovatele identity a konkrétní pravidla obnovy účtů.

[Oficiální návod pro administrátory s obrázky (anglicky)](https://proton.me/support/pass-business-admin-guide)

## Nasazení na školní počítače

Pro řízenou instalaci rozšíření lze využít zásady prohlížečů nebo MDM. Výrobce uvádí tyto identifikátory:

- Chrome: `ghmbeldphafepmbegfdlkpapadhbakde`
- Edge (vlastní obchod): `gcllgfdnfnllodcaambdaknbipemelie`

[Hromadné nasazení rozšíření](https://proton.me/support/deploy-browser-extension) · [Nasazení přes Microsoft Intune](https://proton.me/support/intune-windows-pass-browser)

Instalace rozšíření sama nezakládá účty ani nezajišťuje centrální správu trezorů. Na sdílených počítačích nastavte oddělené uživatelské profily a pravidla odhlašování.

## Cloud a vlastnická struktura

Proton AG sídlí ve Švýcarsku. Nepředpokládejte možnost vlastního hostování serverové části jako u Bitwardenu. Ověřte umístění a zpracování jednotlivých kategorií dat, nikoli pouze sídlo dodavatele.

[Proton Foundation](https://proton.me/foundation)

## GDPR a ochrana osobních údajů

Proton zveřejňuje [zpracovatelskou smlouvu (DPA)](https://proton.me/legal/dpa). S pověřencem ověřte její použitelnost pro vybraný tarif, role stran, subdodavatele, předávání dat, dobu uchování a ukončení služby. Posuďte také věkové podmínky a právní titul pro případné účty žáků. Šifrování samo nezaručuje soulad s GDPR.

## Jak začít ve škole

1. Rozhodněte, zda jde o výuku, nebo provozní hesla školy.
2. Vyzkoušejte pilot s fiktivními daty a ověřte dostupnost funkcí.
3. Nastavte MFA, obnovu účtů, oprávnění a oddělení osobních a pracovních trezorů.
4. Připravte postup pro odchod zaměstnance, odebrání přístupu a změnu sdílených hesel.
5. Proškolte uživatele a vyhodnoťte pilot před plošným nasazením.

Pro výuku nevyžadujte, aby žáci sdíleli skutečná hesla nebo obsah osobních trezorů.

[Oficiální návod pro uživatele organizačních účtů (anglicky)](https://proton.me/support/proton-pass-for-business-user-guide)

<a class="action-link" href="/proton/">Přejít na přehled návodů</a>

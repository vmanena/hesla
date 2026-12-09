# Pravidla údržby projektu

Před každou úpravou projektu si přečti tento soubor a zkontroluj aktuální stav repozitáře.

## Obsah

- Bitwarden je hlavní a referenční verze webu (kořen webu). Proton Pass je paralelní verze v `/proton/`.
- Není-li výslovně určeno jinak, obecné obsahové změny nejprve proveď v části Bitwarden a následně zkontroluj odpovídající obsah Proton Passu. Přenes relevantní změny a přizpůsob názvy, odkazy, funkce, postupy a ilustrace cílovému správci.
- Změny specifické pro jeden produkt prováděj pouze v jeho části. Nevynucuj totožný obsah, pokud se produkty liší.
- Řízená duplicita obsahu je záměrná. Neslučuj obsah do univerzálních šablon pouze kvůli odstranění duplicity.
- Zachovávej obdobnou strukturu, navigaci a rozsah návodů, včetně sekce pro ajťáky a ICT koordinátory a tiskových materiálů.

- Leták je společný pro všechny správce hesel. Používej stejné soubory `/letaky/hesla-letak-A4.pdf` a `/letaky/hesla-letak.png`; nevytvářej produktové kopie. Stránky letáku zachovávají navigaci příslušné verze.

- Zachovávej návaznost návodů pomocí sekce `Co dál?` a tlačítek `action-link` podle referenční verze. Samostatné odkazy na zdroje uváděj na jednotlivých řádcích bez odrážek.

## Technické řešení

- Sdílej komponenty, šablony a styly Astro tam, kde je to praktické. Zachovej lokální písmo Inter a stávající adresy.
- Bitwarden používá modrou, Proton Pass fialovou. Odkazy mezi správci mají nenápadnou barvu cílového produktu; využívej společnou třídu `manager-link` a atribut `data-manager`.
- Ověřuj produktové informace podle aktuální oficiální dokumentace. U převzatých snímků eviduj zdroj a oprávnění k použití; bez vyřešených práv používej odkazy, vlastní snímky nebo zástupné obrázky.
- Před dokončením změn zkontroluj obě části, funkčnost odkazů a podle dostupnosti sestavení webu. Uveď, co bylo změněno v každé části, co záměrně zůstalo beze změny a co nebylo možné ověřit.
- Tato pravidla platí i pro případné další správce hesel; Bitwarden zůstává referenční verzí, dokud uživatel nerozhodne jinak.

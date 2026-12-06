# Automatický import návodů

Nahrajte sem ZIP s jedním návodem a jeho snímky. Nahrání na větev `main` spustí workflow Import návodů.

Struktura ZIPu (bez nadřazené složky):

```text
src/pages/pocitac.md
public/screenshots/pocitac/01-instalace.png
public/screenshots/pocitac/02-potvrzeni.png
```

Název složky snímků musí odpovídat názvu Markdown souboru. Markdown musí používat layout `../layouts/Guide.astro`. Existující soubory se stejnou cestou budou nahrazeny; ostatní snímky zůstanou zachovány. Balíčky nahrávejte postupně a pouze po kontrole obsahu. Nevkládejte hesla ani jiné citlivé údaje: repozitář je veřejný, včetně historie.

Po úspěšném importu workflow uloží změny na main a odstraní ZIP. Při chybě zůstane ZIP v repozitáři a podrobnosti najdete v Actions. Workflow lze spustit také ručně.

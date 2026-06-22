# kocicka_test — Whac-A-Mole

Jednoduchá hra Whac-A-Mole vytvořená jako statická webová aplikace.

## Spuštění
Otevři `index.html` v prohlížeči (např. dvojklikem nebo přes `Live Server` rozšíření).

## Pravidla
- Klikni na krtkovité "mole" když vyskočí ze díry.
- Každý zásah přidá bod. Hra běží 30 sekund.
- Výsledek se uloží jako `High score` v `localStorage`.

## Obtížnosti
- `Very Easy` — moles se objevují pomaleji (nejjednodušší)
- `Easy` — pomalejší tempo pro pohodové hraní
- `Casual` — klidnější tempo
- `Normal` — výchozí nastavení
- `Hard` — rychlejší spawn
- `Very Hard` — vysoké tempo
- `Insane` — velmi rychlé (neprodyšné)

## Varianty krtků
Moles mají nyní různé přirozené barvy (beige, tan, chocolate, dark, sandy), které se náhodně při spawnování přiřadí.

## Součásti
- `index.html` — struktura hry
- `styles.css` — styly a rozvržení
- `script.js` — logika: spawn, skóre, časovač

Užij si hru!

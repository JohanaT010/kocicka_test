# kocicka_test — Whac-A-Mole

Jednoduchá hra Whac-A-Mole vytvořená jako statická webová aplikace.

## Spuštění
Otevři `index.html` v prohlížeči (např. dvojklikem nebo přes `Live Server` rozšíření).

## Pravidla
- Klikni na krtkovité "mole" když vyskočí ze díry.
- Každý zásah přidá bod. Hra běží 30 sekund.
- Výsledek se uloží jako `High score` v `localStorage`.

## Obtížnosti
- `Relaxed` — moles se objevují nejpomaleji a hra je velmi klidná
- `Gentle` — pomalé tempo pro pohodové hraní
- `Casual` — stále pomalejší tempo pro pohodlné chycení
- `Standard` — výchozí nastavení s mírně pomalejším spawnem
- `Challenge` — trochu rychlejší spawn, ale stále zábavné
- `Intense` — rychlejší tempo pro zkušené hráče
- `Extreme` — nejrychlejší režim, pořád ale snesitelný

## Varianty krtků
Moles mají nyní barevné varianty v odstínech light green, yellow, orange, light blue, purple, violet, pink a red, které se náhodně při spawnování přiřadí.

## Součásti
- `index.html` — struktura hry
- `styles.css` — styly a rozvržení
- `script.js` — logika: spawn, skóre, časovač

Užij si hru!

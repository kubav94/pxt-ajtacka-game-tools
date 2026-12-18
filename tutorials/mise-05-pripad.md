# Mise 5: Případ uzavřen

### @explicitHints false
### @diffs true

## Úvod @showdialog

Případ je vyřešený, až když jsou nalezené všechny potřebné stopy. Naučíš se podmínku a konec hry.

## Krok 1: Dost stop? (1/3)

**Co uděláme:** po každé stopě zkontrolujeme, jestli jich je pět.

- :paper plane: Přetáhni na plochu ``||ajtacka:když je nalezena digitální stopa||``.

```blocks
ajtacka.onClueFound(function () {
})
```

## Krok 1: Dost stop? (2/3)

- :random: Do události dej ``||logic:if||`` a do podmínky zasuň ``||ajtacka:nalezeno alespoň 5 stop?||``.

```blocks
ajtacka.onClueFound(function () {
    if (ajtacka.hasEnoughClues(5)) {
    }
})
```

## Krok 1: Dost stop? (3/3)

- :paper plane: Dovnitř ``||logic:if||`` dej ``||ajtacka:říká||`` se Sofiinou větou.

```blocks
ajtacka.onClueFound(function () {
    if (ajtacka.hasEnoughClues(5)) {
        ajtacka.showDialog(DetectiveHero.Sofia, "Mám všech pět stop! Hurá k portálu.")
    }
})
```

**Proč to děláme:** podmínka rozhodne, jestli se kód uvnitř provede. Bez ní by Sofie mluvila po každé stopě.

**Co se má stát:** věta se objeví jen jednou, po páté stopě.

**Vyzkoušej sám:** přidej **else** s větou „Ještě hledám…“. Kdy se objeví?

~hint Nápověda 1: Přemýšlej
Co přesně musí platit, aby Sofie mohla k portálu?
hint~

~hint Nápověda 2: Kde hledat
**Logic → if**, kulatý blok **nalezeno alespoň … stop?** je v **Ajťácká detektivka → Stopy**.
hint~

~hint Nápověda 3: Konkrétní postup
Dej **if** do události nalezení stopy, do podmínky zasuň **nalezeno alespoň 5 stop?** a dovnitř dialog.
hint~

## Krok 2: Konec případu (1/2)

**Co uděláme:** tlačítkem B Sofie ohlásí vyřešení.

- :game: Přetáhni na plochu ``||controller:on A button pressed||`` a přepni A na **B**.

```blocks
ajtacka.onClueFound(function () {
    if (ajtacka.hasEnoughClues(5)) {
        ajtacka.showDialog(DetectiveHero.Sofia, "Mám všech pět stop! Hurá k portálu.")
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
})
```

## Krok 2: Konec případu (2/2)

- :paper plane: Do události dej ``||ajtacka:dokonči případ||`` s číslem 5.

```blocks
ajtacka.onClueFound(function () {
    if (ajtacka.hasEnoughClues(5)) {
        ajtacka.showDialog(DetectiveHero.Sofia, "Mám všech pět stop! Hurá k portálu.")
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    ajtacka.finishCase(5)
})
```

**Proč to děláme:** blok sám ověří podmínku. Když stopy chybí, řekne kolik. Když jsou všechny, hra skončí vítězstvím.

**Co se má stát:** s méně než pěti stopami se ukáže „Ještě chybí stop: …“. S pěti hra skončí textem „Případ vyřešen!“.

**Vyzkoušej sám:** spusť hru znovu a stiskni B hned na začátku. Co se ukáže?

~hint Nápověda 1: Přemýšlej
Konec hry má přijít jen tehdy, když je případ opravdu vyřešený.
hint~

~hint Nápověda 2: Kde hledat
**Ajťácká detektivka → Případ**.
hint~

~hint Nápověda 3: Konkrétní postup
Přetáhni **on A button pressed**, přepni na B a dovnitř dej **dokonči případ, když máme alespoň 5 stop**.
hint~

## Celý program @resetDiff

Takhle vypadá celý program. Porovnej ho se svým a spusť ho v simulátoru.

```blocks
ajtacka.onClueFound(function () {
    if (ajtacka.hasEnoughClues(5)) {
        ajtacka.showDialog(DetectiveHero.Sofia, "Mám všech pět stop! Hurá k portálu.")
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    ajtacka.finishCase(5)
})
```

## Hotovo! @showdialog

Gratuluji, detektive! Umíš postavu, mapu, stopy, skok i konec hry. Teď zkus hru **Sofie a ztracené digitální stopy**.

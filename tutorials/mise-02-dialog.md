# Mise 2: Rozhovor ve dvou

### @explicitHints false
### @diffs true

## Úvod @showdialog

Valerian a Sofie spolu mluví. Naučíš se, jak se v Arcade vypráví příběh a jak reagovat na tlačítko.

## Krok 1: Dva hrdinové (1/3)

**Co uděláme:** vytvoříme Valeriana a necháme mluvit jeho i Sofii.

- :paper plane: Do ``||loops:on start||`` dej ``||ajtacka:vytvoř postavu||`` a vyber **Valerian**.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.Side)
```

## Krok 1: Dva hrdinové (2/3)

- :paper plane: Pod postavu přidej ``||ajtacka:říká||``, vyber **Valerian** a napiš jeho větu.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.Side)
ajtacka.showDialog(DetectiveHero.Valerian, "Sofie, ztratil se mi papírek s heslem.")
```

## Krok 1: Dva hrdinové (3/3)

- :paper plane: Pod něj přidej druhý ``||ajtacka:říká||``, vyber **Sofie** a napiš, co odpoví.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.Side)
ajtacka.showDialog(DetectiveHero.Valerian, "Sofie, ztratil se mi papírek s heslem.")
ajtacka.showDialog(DetectiveHero.Sofia, "Strejdo, heslo se na papírek nepíše!")
```

**Proč to děláme:** bloky se provádějí shora dolů. Druhá věta přijde až po první.

**Co se má stát:** nejdřív mluví Valerian, po stisku A Sofie.

**Vyzkoušej sám:** přidej třetí větu Bena.

~hint Nápověda 1: Přemýšlej
V jakém pořadí mají postavy mluvit? Tak poskládej bloky.
hint~

~hint Nápověda 2: Kde hledat
**Ajťácká detektivka → Příběh → říká**.
hint~

~hint Nápověda 3: Konkrétní postup
Dvakrát přetáhni **říká** pod blok s postavou. V prvním vyber Valerian, ve druhém Sofie a přepiš texty.
hint~

## Krok 2: Odpověď na tlačítko (1/2)

**Co uděláme:** když hráč stiskne B, Valerian něco řekne.

- :game: Z ``||controller:Controller||`` přetáhni na plochu ``||controller:on A button pressed||`` a přepni A na **B**.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.Side)
ajtacka.showDialog(DetectiveHero.Valerian, "Sofie, ztratil se mi papírek s heslem.")
ajtacka.showDialog(DetectiveHero.Sofia, "Strejdo, heslo se na papírek nepíše!")
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
})
```

## Krok 2: Odpověď na tlačítko (2/2)

- :paper plane: Do události vlož ``||ajtacka:říká||`` s Valerianovou větou.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.Side)
ajtacka.showDialog(DetectiveHero.Valerian, "Sofie, ztratil se mi papírek s heslem.")
ajtacka.showDialog(DetectiveHero.Sofia, "Strejdo, heslo se na papírek nepíše!")
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    ajtacka.showDialog(DetectiveHero.Valerian, "Co víme? Zapíšu to na tabuli.")
})
```

**Proč to děláme:** událost čeká na hráče. Kód uvnitř se spustí až po stisku.

**Co se má stát:** po stisku B (klávesa X nebo Enter) se objeví Valerianova věta.

**Vyzkoušej sám:** přidej i tlačítko A s jinou větou.

~hint Nápověda 1: Přemýšlej
Kód, který čeká na tlačítko, nepatří do on start. Patří do vlastního bloku události.
hint~

~hint Nápověda 2: Kde hledat
**Controller → on A button pressed**, v seznamu změň A na B.
hint~

~hint Nápověda 3: Konkrétní postup
Přetáhni **on A button pressed** na plochu, přepni na **B** a vlož do něj blok **říká**.
hint~

## Celý program @resetDiff

Takhle vypadá celý program. Porovnej ho se svým a spusť ho v simulátoru.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.Side)
ajtacka.showDialog(DetectiveHero.Valerian, "Sofie, ztratil se mi papírek s heslem.")
ajtacka.showDialog(DetectiveHero.Sofia, "Strejdo, heslo se na papírek nepíše!")
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    ajtacka.showDialog(DetectiveHero.Valerian, "Co víme? Zapíšu to na tabuli.")
})
```

## Hotovo! @showdialog

Umíš vyprávět. Příště budeš sbírat digitální stopy.

# Mise 4: Sofie skáče

### @explicitHints false
### @diffs true

## Úvod @showdialog

Z pohledu shora přejdeme do skákačky. Naučíš se gravitaci a skok, který funguje jen na zemi.

## Krok 1: Gravitace (1/3)

**Co uděláme:** Sofie bude padat dolů.

- :tree: Do ``||loops:on start||`` dej ``||scene:set tilemap to||`` a nakresli mapu se zemí dole. Zem nakresli jako **zeď**.
- :paper plane: Přidej ``||ajtacka:vytvoř postavu||`` se **Sofií** a pohledem **z boku**.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
```

## Krok 1: Gravitace (2/3)

- :game: Přidej ``||controller:move detektiv with buttons||``, rozbal ho (+) a nastav vx 80 a vy 0. Sofie pak chodí jen do stran.
- :tree: Přidej ``||scene:camera follow sprite detektiv||``.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv, 80, 0)
scene.cameraFollowSprite(detektiv)
```

## Krok 1: Gravitace (3/3)

- :paper plane: Ze ``||sprites:Sprites||`` přidej ``||sprites:set detektiv ay to||`` a dej 300.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv, 80, 0)
scene.cameraFollowSprite(detektiv)
detektiv.ay = 300
```

**Proč to děláme:** ay je zrychlení dolů. Každou chvíli zrychlí pád, jako skutečná gravitace.

**Co se má stát:** Sofie spadne na zem (na zdi dlaždic) a chodí doleva a doprava.

**Vyzkoušej sám:** zkus ay 100 a 600. Jak se to liší?

~hint Nápověda 1: Přemýšlej
Gravitace mění rychlost směrem dolů, tedy osu y.
hint~

~hint Nápověda 2: Kde hledat
**Sprites → Physics → set mySprite x to**, v seznamu vyber **ay (acceleration y)**.
hint~

~hint Nápověda 3: Konkrétní postup
Pod kameru dej **set detektiv ay to 300**. V pohybu rozbal + a nastav vy na 0.
hint~

## Krok 2: Skok jen ze země (1/3)

**Co uděláme:** na tlačítko A Sofie vyskočí, ale jen když stojí.

- :game: Přetáhni na plochu ``||controller:on A button pressed||``.

```blocks
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv, 80, 0)
scene.cameraFollowSprite(detektiv)
detektiv.ay = 300
```

## Krok 2: Skok jen ze země (2/3)

- :random: Do události vlož ``||logic:if||`` a do podmínky ``||scene:is detektiv hitting wall bottom||``.

```blocks
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (detektiv.isHittingTile(CollisionDirection.Bottom)) {
    }
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv, 80, 0)
scene.cameraFollowSprite(detektiv)
detektiv.ay = 300
```

## Krok 2: Skok jen ze země (3/3)

- :paper plane: Dovnitř ``||logic:if||`` dej ``||sprites:set detektiv vy to||`` a napiš -140.

```blocks
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (detektiv.isHittingTile(CollisionDirection.Bottom)) {
        detektiv.vy = -140
    }
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv, 80, 0)
scene.cameraFollowSprite(detektiv)
detektiv.ay = 300
```

**Proč to děláme:** záporné vy znamená pohyb nahoru. Podmínka zabrání skákání ve vzduchu.

**Co se má stát:** Sofie vyskočí asi dvě dlaždice vysoko. Ve vzduchu znovu neskočí.

**Vyzkoušej sám:** postav na mapě schod vysoký jednu dlaždici a druhý vysoký tři. Který Sofie přeskočí?

~hint Nápověda 1: Přemýšlej
Kdy může člověk vyskočit? Když stojí na zemi. To je podmínka.
hint~

~hint Nápověda 2: Kde hledat
**Logic → if**, **Scene → Collisions → is mySprite hitting wall left** (změň na bottom).
hint~

~hint Nápověda 3: Konkrétní postup
Do **on A button pressed** dej **if**, do podmínky **is detektiv hitting wall bottom** a dovnitř **set detektiv vy to -140**.
hint~

## Celý program @resetDiff

Takhle vypadá celý program. Porovnej ho se svým a spusť ho v simulátoru.

```blocks
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (detektiv.isHittingTile(CollisionDirection.Bottom)) {
        detektiv.vy = -140
    }
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv, 80, 0)
scene.cameraFollowSprite(detektiv)
detektiv.ay = 300
```

## Hotovo! @showdialog

Sofie skáče. V další misi dokončíš celý případ.

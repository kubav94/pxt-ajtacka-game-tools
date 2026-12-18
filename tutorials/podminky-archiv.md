# Valerian a zamčený archiv: podmínky

### @explicitHints false
### @diffs true

## Úvod @showdialog

Valerian prochází bludištěm. Dveře archivu se otevřou jen s klíčem. Naučíš se proměnnou typu ano/ne a podmínku **když – jinak**.

## Krok 1: Valerian v bludišti (1/2)

**Co uděláme:** připravíme bludiště a Valeriana shora.

- :tree: Nakresli bludiště v ``||scene:set tilemap to||``. Zdi kresli nástrojem Wall, chodby široké jednu dlaždici.
- :paper plane: Vytvoř Valeriana s pohledem **shora**.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
```

## Krok 1: Valerian v bludišti (2/2)

- :game: Přidej ``||controller:move detektiv with buttons||`` (rozbal + a dej vx a vy 70) a ``||scene:camera follow sprite detektiv||``.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

**Proč to děláme:** pohled shora má menší postavu (12 × 12 pixelů), takže projde chodbou širokou 16 pixelů.

**Co se má stát:** Valerian chodí chodbami a zdi ho zastaví.

**Vyzkoušej sám:** udělej jednu slepou uličku.

~hint Nápověda 1: Přemýšlej
Bludiště je mapa, kde většina dlaždic jsou zdi.
hint~

~hint Nápověda 2: Kde hledat
**Scene → Tilemaps**; postava v **Ajťácká detektivka**, pohled **shora**.
hint~

~hint Nápověda 3: Konkrétní postup
Nakresli okraj zdí, uvnitř chodby. Pak přidej postavu, pohyb a kameru.
hint~

## Krok 2: Proměnná „mám klíč“ (1/3)

**Co uděláme:** vytvoříme proměnnou, která si pamatuje, jestli má Valerian klíč.

- :align justify: Ve ``||variables:Variables||`` vytvoř proměnnou **maKlic** a v ``||loops:on start||`` ji nastav na ``||logic:false||``.

```blocks
let maKlic = false
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

## Krok 2: Proměnná „mám klíč“ (2/3)

- :mouse pointer: Na mapu nakresli dlaždici klíče (vlastní dlaždice, třeba žlutou).
- :tree: Přidej ``||scene:on sprite of kind Player overlaps tile||`` s dlaždicí klíče a dovnitř ``||variables:set maKlic to||`` ``||logic:true||``.

```blocks
let maKlic = false
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    maKlic = true
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

## Krok 2: Proměnná „mám klíč“ (3/3)

- :tree: Pod to přidej ``||scene:set tile at location||`` s prázdnou dlaždicí, aby klíč zmizel.
- :paper plane: A ``||ajtacka:říká||``: Valerian oznámí, že má klíč.

```blocks
let maKlic = false
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    maKlic = true
    tiles.setTileAt(location, assets.tile`transparency16`)
    ajtacka.showDialog(DetectiveHero.Valerian, "Klíč! Teď k archivu.")
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

**Proč to děláme:** proměnná typu ano/ne (boolean) má jen dvě hodnoty: true = ano, false = ne.

**Co se má stát:** když Valerian šlápne na klíč, klíč zmizí a Valerian promluví.

**Vyzkoušej sám:** nech Valeriana na začátku říct, že klíč nemá.

~hint Nápověda 1: Přemýšlej
Hra si musí něco zapamatovat i potom, co klíč zmizí. K tomu slouží proměnná.
hint~

~hint Nápověda 2: Kde hledat
**Variables → Make a Variable**, **Logic → true/false**, **Scene → Overlaps**.
hint~

~hint Nápověda 3: Konkrétní postup
Do on start dej **set maKlic to false**. Do události překrytí dlaždice dej **set maKlic to true** a dlaždici přepiš na prázdnou.
hint~

## Krok 3: Dveře s podmínkou (1/3)

**Co uděláme:** dveře se otevřou jen s klíčem.

- :mouse pointer: Nakresli dveře jako dlaždici a označ je jako **zeď**.
- :tree: Přidej ``||scene:on sprite of kind Player hits wall||`` a do něj ``||logic:if||`` s podmínkou ``||scene:tile at location is||`` dveře.

```blocks
let maKlic = false
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    maKlic = true
    tiles.setTileAt(location, assets.tile`transparency16`)
    ajtacka.showDialog(DetectiveHero.Valerian, "Klíč! Teď k archivu.")
})
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (tiles.tileAtLocationEquals(location, assets.tile`myTile0`)) {
    }
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

## Krok 3: Dveře s podmínkou (2/3)

- :random: Dovnitř dej ``||logic:if else||`` a do jeho podmínky proměnnou ``||variables:maKlic||``.

```blocks
let maKlic = false
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    maKlic = true
    tiles.setTileAt(location, assets.tile`transparency16`)
    ajtacka.showDialog(DetectiveHero.Valerian, "Klíč! Teď k archivu.")
})
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (tiles.tileAtLocationEquals(location, assets.tile`myTile0`)) {
        if (maKlic) {
        } else {
        }
    }
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

## Krok 3: Dveře s podmínkou (3/3)

- :tree: Do větve **ano** dej ``||scene:set wall at location||`` (vypnuto) a ``||scene:set tile at location||`` s prázdnou dlaždicí.
- :paper plane: Do větve **jinak** dej ``||sprites:say||`` „Zamčeno.“

```blocks
let maKlic = false
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    maKlic = true
    tiles.setTileAt(location, assets.tile`transparency16`)
    ajtacka.showDialog(DetectiveHero.Valerian, "Klíč! Teď k archivu.")
})
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (tiles.tileAtLocationEquals(location, assets.tile`myTile0`)) {
        if (maKlic) {
            tiles.setWallAt(location, false)
            tiles.setTileAt(location, assets.tile`transparency16`)
        } else {
            sprite.sayText("Zamčeno.", 1000, false)
        }
    }
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

**Proč to děláme:** první podmínka zjistí, že to jsou dveře. Druhá rozhodne podle klíče: **když** ano, otevři, **jinak** řekni „Zamčeno“.

**Co se má stát:** bez klíče Valerian řekne „Zamčeno.“, s klíčem dveře zmizí.

**Vyzkoušej sám:** za dveře polož digitální stopu a po jejím nalezení dokonči případ.

~hint Nápověda 1: Přemýšlej
Jsou dvě možnosti: klíč mám, nebo nemám. Na to je **if – else**.
hint~

~hint Nápověda 2: Kde hledat
**Logic → if else**, **Scene → Collisions → on sprite hits wall**, **Scene → tile at location is**.
hint~

~hint Nápověda 3: Konkrétní postup
Do události nárazu dej **if (tile at location is dveře)**, do něj **if maKlic … else …**. Ve větvi ano: **set wall off** a **set tile** na prázdnou dlaždici.
hint~

## Celý program @resetDiff

Takhle vypadá celý program. Porovnej ho se svým a spusť ho v simulátoru.

```blocks
let maKlic = false
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    maKlic = true
    tiles.setTileAt(location, assets.tile`transparency16`)
    ajtacka.showDialog(DetectiveHero.Valerian, "Klíč! Teď k archivu.")
})
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (tiles.tileAtLocationEquals(location, assets.tile`myTile0`)) {
        if (maKlic) {
            tiles.setWallAt(location, false)
            tiles.setTileAt(location, assets.tile`transparency16`)
        } else {
            sprite.sayText("Zamčeno.", 1000, false)
        }
    }
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Valerian, DetectiveLook.TopDown)
controller.moveSprite(detektiv, 70, 70)
scene.cameraFollowSprite(detektiv)
```

## Hotovo! @showdialog

Umíš podmínky. Zkus celou hru **Tajemství zamčeného archivu**.

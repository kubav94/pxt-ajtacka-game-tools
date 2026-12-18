# Mise 3: Digitální stopy

### @explicitHints false
### @diffs true

## Úvod @showdialog

Někdo zanechal ve městě digitální stopy. Nakreslíš mapu, rozmístíš stopy a spočítáš, kolik jich Sofie našla.

## Krok 1: Mapa (1/3)

**Co uděláme:** nakreslíme mapu z dlaždic a pustíme na ni Sofii.

- :tree: Ze ``||scene:Scene||`` přidej do ``||loops:on start||`` blok ``||scene:set tilemap to||``.
- :mouse pointer: Klikni na šedý obdélník a nakresli podlahu. Okraje nakresli jako **zdi** (nástroj Wall).

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
```

## Krok 1: Mapa (2/3)

- :paper plane: Přidej ``||ajtacka:vytvoř postavu||`` se **Sofií** a pohledem **shora**.
- :game: Pod ni ``||controller:move detektiv with buttons||``.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.TopDown)
controller.moveSprite(detektiv)
```

## Krok 1: Mapa (3/3)

- :tree: Ze ``||scene:Scene||`` přidej ``||scene:camera follow sprite detektiv||``.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.TopDown)
controller.moveSprite(detektiv)
scene.cameraFollowSprite(detektiv)
```

**Proč to děláme:** mapa (tilemap) je hrací plocha ze čtverečků 16 × 16 pixelů. Zdi zastaví postavu. Kamera jde se Sofií, takže mapa může být větší než obrazovka.

**Co se má stát:** Sofie chodí po tvé mapě a kamera ji sleduje.

**Vyzkoušej sám:** zvětši mapu na 20 × 15 políček.

~hint Nápověda 1: Přemýšlej
Kde se odehrává hra? Potřebuješ plochu, po které se chodí.
hint~

~hint Nápověda 2: Kde hledat
**Scene → Tilemaps → set tilemap to**. Kamera je ve **Scene → Camera**.
hint~

~hint Nápověda 3: Konkrétní postup
Dej blok mapy nahoru do **on start**, klikni na obrázek mapy, vyber dlaždici a kresli. Zdi kresli nástrojem s cihlou.
hint~

## Krok 2: Stopy (1/2)

**Co uděláme:** položíme na mapu tři digitální stopy.

- :paper plane: Z ``||ajtacka:Ajťácká detektivka||`` přidej ``||ajtacka:přidej digitální stopu||``. Nastav sloupec 3, řádek 2.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.TopDown)
controller.moveSprite(detektiv)
scene.cameraFollowSprite(detektiv)
ajtacka.addClue(tiles.getTileLocation(3, 2), ClueBehavior.Still)
```

## Krok 2: Stopy (2/2)

- :paper plane: Přidej ještě dvě stopy na jiná místa. Jedné dej chování **svítí**, druhé **skrytá, dokud nejsi blízko**.

```blocks
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.TopDown)
controller.moveSprite(detektiv)
scene.cameraFollowSprite(detektiv)
ajtacka.addClue(tiles.getTileLocation(3, 2), ClueBehavior.Still)
ajtacka.addClue(tiles.getTileLocation(6, 4), ClueBehavior.Glowing)
ajtacka.addClue(tiles.getTileLocation(8, 1), ClueBehavior.HiddenUntilNear)
```

**Proč to děláme:** sloupec a řádek určují políčko (počítá se od 0). Chování mění, jak je stopa vidět.

**Co se má stát:** na mapě jsou stopy. Když se jich Sofie dotkne, zmizí a skóre vzroste.

**Vyzkoušej sám:** najdi skrytou stopu. Kdy se ukáže?

~hint Nápověda 1: Přemýšlej
Kde na tvé mapě je volné místo bez zdi? Tam stopu polož.
hint~

~hint Nápověda 2: Kde hledat
**Ajťácká detektivka → Stopy**.
hint~

~hint Nápověda 3: Konkrétní postup
Dej tři bloky stopy pod kameru. V každém nastav jiný sloupec a řádek a jiné chování.
hint~

## Krok 3: Reakce na nalezení (1/2)

**Co uděláme:** po každé stopě Sofie řekne, kolik jich má.

- :paper plane: Přetáhni na plochu ``||ajtacka:když je nalezena digitální stopa||``.

```blocks
ajtacka.onClueFound(function () {
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.TopDown)
controller.moveSprite(detektiv)
scene.cameraFollowSprite(detektiv)
ajtacka.addClue(tiles.getTileLocation(3, 2), ClueBehavior.Still)
ajtacka.addClue(tiles.getTileLocation(6, 4), ClueBehavior.Glowing)
ajtacka.addClue(tiles.getTileLocation(8, 1), ClueBehavior.HiddenUntilNear)
```

## Krok 3: Reakce na nalezení (2/2)

- :paper plane: Do události vlož ``||sprites:detektiv say||`` a do textu zasuň ``||ajtacka:počet nalezených stop||``.

```blocks
ajtacka.onClueFound(function () {
    detektiv.sayText(ajtacka.cluesFoundCount(), 1000, false)
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.TopDown)
controller.moveSprite(detektiv)
scene.cameraFollowSprite(detektiv)
ajtacka.addClue(tiles.getTileLocation(3, 2), ClueBehavior.Still)
ajtacka.addClue(tiles.getTileLocation(6, 4), ClueBehavior.Glowing)
ajtacka.addClue(tiles.getTileLocation(8, 1), ClueBehavior.HiddenUntilNear)
```

**Proč to děláme:** událost se spustí po každé nalezené stopě. Počítadlo si pamatuje číslo za nás.

**Co se má stát:** nad Sofií se ukáže 1, potom 2, potom 3.

**Vyzkoušej sám:** místo čísla napiš větu, třeba „Mám další stopu!“.

~hint Nápověda 1: Přemýšlej
Kód se má spustit, až se něco stane. To je událost.
hint~

~hint Nápověda 2: Kde hledat
**Ajťácká detektivka → Stopy → když je nalezena digitální stopa**; blok **say** je ve **Sprites**.
hint~

~hint Nápověda 3: Konkrétní postup
Do události dej **detektiv say** a do textu zasuň kulatý blok **počet nalezených stop**.
hint~

## Celý program @resetDiff

Takhle vypadá celý program. Porovnej ho se svým a spusť ho v simulátoru.

```blocks
ajtacka.onClueFound(function () {
    detektiv.sayText(ajtacka.cluesFoundCount(), 1000, false)
})
tiles.setCurrentTilemap(tilemap`level1`)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.TopDown)
controller.moveSprite(detektiv)
scene.cameraFollowSprite(detektiv)
ajtacka.addClue(tiles.getTileLocation(3, 2), ClueBehavior.Still)
ajtacka.addClue(tiles.getTileLocation(6, 4), ClueBehavior.Glowing)
ajtacka.addClue(tiles.getTileLocation(8, 1), ClueBehavior.HiddenUntilNear)
```

## Hotovo! @showdialog

Stopy jsou sesbírané. Příště Sofie začne skákat.

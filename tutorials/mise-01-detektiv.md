# Mise 1: Nový detektiv

### @explicitHints false
### @diffs true

## Vítej v akademii @showdialog

Valerian Drake potřebuje pomocníka. Dnes vytvoříš svou první postavu a rozpohybuješ ji.

## Krok 1: Postava

**Co uděláme:** vytvoříme postavu Sofie.

- :paper plane: Z kategorie ``||ajtacka:Ajťácká detektivka||`` přetáhni ``||ajtacka:vytvoř postavu||`` do ``||loops:on start||``.
- :mouse pointer: Vyber **Sofie** a pohled **z boku**.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
```

**Proč to děláme:** každá hra potřebuje hrdinu. Blok ho vytvoří a uloží do proměnné ``||variables:detektiv||``.

**Co se má stát:** v simulátoru uprostřed obrazovky stojí Sofie.

**Vyzkoušej sám:** vyber jinou postavu, třeba Bena. Pak vrať Sofii.

~hint Nápověda 1: Přemýšlej
Kde začíná každý program? Hledej blok, který se spustí hned po startu.
hint~

~hint Nápověda 2: Kde hledat
Zlatá kategorie **Ajťácká detektivka**, skupina **Postavy**.
hint~

~hint Nápověda 3: Konkrétní postup
Přetáhni blok **vytvoř postavu** do **on start**, v prvním rozbalovacím seznamu vyber **Sofie**.
hint~

## Krok 2: Pohyb

**Co uděláme:** Sofie se bude hýbat šipkami.

- :game: Z ``||controller:Controller||`` přidej pod postavu ``||controller:move detektiv with buttons||``.

```blocks
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv)
```

**Proč to děláme:** hráč musí postavu ovládat. Blok čte šipky a mění rychlost postavy.

**Co se má stát:** šipkami (nebo klávesami W A S D) Sofie chodí po obrazovce.

**Vyzkoušej sám:** v bloku je skrytá rychlost. Rozbal ho (+) a nastav vx a vy na 50. Je Sofie pomalejší?

~hint Nápověda 1: Přemýšlej
Kdo ovládá hru? Hráč tlačítky. Hledej kategorii o tlačítkách.
hint~

~hint Nápověda 2: Kde hledat
Kategorie **Controller**, první blok.
hint~

~hint Nápověda 3: Konkrétní postup
Dej **move mySprite with buttons** pod blok s postavou a v něm vyber proměnnou **detektiv**.
hint~

## Krok 3: Pozadí a pozdrav (1/2)

**Co uděláme:** obarvíme pozadí a Sofie pozdraví.

- :tree: Ze ``||scene:Scene||`` přidej ``||scene:set background color||`` úplně nahoru do ``||loops:on start||`` a vyber modrou.

```blocks
scene.setBackgroundColor(9)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv)
```

## Krok 3: Pozadí a pozdrav (2/2)

- :paper plane: Z ``||ajtacka:Ajťácká detektivka||`` přidej úplně dolů ``||ajtacka:říká||``, vyber **Sofie** a napiš její větu.

```blocks
scene.setBackgroundColor(9)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv)
ajtacka.showDialog(DetectiveHero.Sofia, "Ahoj, jsem Sofie. Jdeme pátrat!")
```

**Proč to děláme:** příběh hru oživí. Dialog počká, než hráč stiskne A.

**Co se má stát:** obloha je modrá, dole se objeví Sofiina věta, po stisku A zmizí.

**Vyzkoušej sám:** nech mluvit Valeriana. Co by řekl detektiv, který nerozumí technice?

~hint Nápověda 1: Přemýšlej
Barva pozadí se nastavuje jednou, na začátku.
hint~

~hint Nápověda 2: Kde hledat
**Scene → set background color**, **Ajťácká detektivka → říká**.
hint~

~hint Nápověda 3: Konkrétní postup
Dej **set background color** úplně nahoru do **on start** a blok **říká** úplně dolů. Napiš svou větu.
hint~

## Celý program @resetDiff

Takhle vypadá celý program. Porovnej ho se svým a spusť ho v simulátoru.

```blocks
scene.setBackgroundColor(9)
let detektiv = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
controller.moveSprite(detektiv)
ajtacka.showDialog(DetectiveHero.Sofia, "Ahoj, jsem Sofie. Jdeme pátrat!")
```

## Hotovo! @showdialog

Máš první postavu. V další misi se naučíš dialogy a příběh.

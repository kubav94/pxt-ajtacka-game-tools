// Test program of the extension: compiled only when the extension itself is the top-level project.
// It uses every block once, so a successful build proves that all blocks compile.
// addClue needs a tilemap, so it sits in a function that this test does not call.
let detective = ajtacka.createDetective(DetectiveHero.Sofia, DetectiveLook.Side)
ajtacka.showDialog(DetectiveHero.Sofia, "Test dialogu")
if (ajtacka.hasEnoughClues(1)) {
    info.setScore(ajtacka.cluesFoundCount())
}
ajtacka.resetClues()
ajtacka.onClueFound(function () {
    music.baDing.play()
})

function placeCluesWhenMapExists() {
    ajtacka.addClue(tiles.getTileLocation(3, 4), ClueBehavior.Glowing)
    ajtacka.addClue(tiles.getTileLocation(5, 4), ClueBehavior.HiddenUntilNear)
    ajtacka.finishCase(2)
}

// 1.1.0: detective dialog with every hero and place
ajtacka.detectiveDialog(DetectiveHero.Valerian, "Tady něco nesedí.", DetectiveDialogPlace.Bottom)
ajtacka.detectiveDialog(DetectiveHero.Sofia, "Podívám se do logu.", DetectiveDialogPlace.Top)
ajtacka.detectiveDialog(DetectiveHero.Ben, "Chápeš? Je to jednoduché.", DetectiveDialogPlace.Center)
ajtacka.detectiveDialog(DetectiveHero.Novice, "Zapíšu si to.", DetectiveDialogPlace.Bottom)

let color = 0
let strip = neopixel.create(DigitalPin.P0, 29, NeoPixelMode.RGB)
basic.forever(function () {
    for (let índice = 0; índice <= 4; índice++) {
        color = neopixel.hsl(color, 100, 25)
        strip.showColor(color)
        basic.pause(100)
        strip.show()
    }
})

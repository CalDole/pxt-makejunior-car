# MakeJunior car

Picture blocks for robot cars, for young children (about 5–8) on the BBC
micro:bit. This extension adds a **JR 🚗** category to the Microsoft MakeCode
micro:bit editor and builds on
[MakeJunior](https://github.com/CalDole/pxt-makejunior) and
[microsoft/microbit-robot](https://github.com/microsoft/microbit-robot).
It is an early prototype and has not been tested on a real car yet.

This is an independent open-source project. It is not affiliated with or
endorsed by Microsoft, the Micro:bit Educational Foundation or the makers of
ScratchJr.

## Use it in MakeCode

1. Open https://makecode.microbit.org/ and start a new project.
2. Click **Extensions** in the toolbox.
3. Paste the URL of this GitHub repository and import it.

MakeJunior and the robot library are added automatically.

## Start

An adult puts the 🚗 block into *on start* and picks the car model from the
list. Without it, the LED screen shows an arrow instead of driving.

The list holds the cars of the robot library, plus the **Keyestudio KS4036F**,
whose driver is part of this extension (`ks4036f.ts`). It is not the same car as
the "keystudio mini smart robot" in the list.

## Blocks

| Block | Shape | What it does |
|---|---|---|
| 🚗 car | Command | Chooses the car model (for adults) |
| 📬 colour | Start cap | Runs the script when a message of this colour arrives |
| ✉️ colour | Command | Sends a coloured message to other micro:bits |
| ⬆️ n / ⬇️ n | Command | Drives n car lengths forward / back |
| ⬅️ n / ➡️ n | Command | Turns n quarter turns left / right on the spot |
| 💨 speed | Command | Slow, medium or fast, for the next drive blocks |
| ⚙️ ▶️ / ⏹️ | On/off command | Drives forward until it is switched off |
| 💡 ▶️ / ⏹️ | On/off command | Headlights on / off |
| 🧱 ⬛ | Sensor tile | Wall ahead, line under the car (any side, left or right) |

The emoji are placeholders until real icons are designed.

## Adjust distances

Cars differ. If one car length or a quarter turn is wrong, set the times in
milliseconds in JavaScript:

```typescript
jrCar.setTimes(500, 350)
```

## Good to know

- All cars share one radio group, so every car nearby hears every message.
- On the micro:bit V1 there is little space left for programs. V2 is recommended.

## License

MIT, see `LICENSE`.

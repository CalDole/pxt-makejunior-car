/**
 * MakeJunior car - picture blocks for robot cars.
 *
 * Uses only the common part of microsoft/microbit-robot, never the functions
 * of a single car model. Without a car, the LED screen shows an arrow.
 *
 * Emoji in block text are PLACEHOLDERS until the real icons are designed.
 */

enum JrCarSpeed {
    //% block="🐢"
    Slow,
    //% block="🚶"
    Medium,
    //% block="🐇"
    Fast
}

enum JrCarSwitch {
    //% block="▶️"
    On,
    //% block="⏹️"
    Off
}

enum JrCarColor {
    //% block="🔴"
    Red = 1,
    //% block="🟡"
    Yellow,
    //% block="🟢"
    Green,
    //% block="🔵"
    Blue
}

enum JrCarSensor {
    //% block="🧱"
    Wall,
    //% block="⬛"
    Line,
    //% block="⬅️ ⬛"
    LineLeft,
    //% block="⬛ ➡️"
    LineRight
}

//% color="#00796B" weight=99 icon="\uf1b9" block="JR 🚗"
namespace jrCar {
    const MEDIUM_POWER = 50
    const WALL_CM = 15
    const RADIO_GROUP = 74
    const RADIO_NAME = "jr"
    const MESSAGE_EVENT = 9247

    let power = MEDIUM_POWER
    // Times at medium speed. Estimates: they have to be measured for each car.
    let lengthMs = 500
    let quarterTurnMs = 350
    let radioReady = false

    function hasCar(): boolean {
        try {
            robot.RobotDriver.instance()
            return true
        } catch (e) {
            return false
        }
    }

    function prepare(car: robot.RobotDriver): void {
        // The robot's own status picture would disturb the child's pictures.
        car.setAssist(RobotAssist.Display, false)
        // Both would change the speed, and with it the distance.
        car.setAssist(RobotAssist.LineFollowing, false)
        car.setAssist(RobotAssist.Speed, false)
    }

    function drive(left: number, right: number, ms: number, arrow: ArrowNames): void {
        const time = ms * MEDIUM_POWER / power
        if (hasCar()) {
            prepare(robot.RobotDriver.instance())
            robot.motorTank(left * power, right * power, time)
            robot.motorStop()
        } else {
            basic.showArrow(arrow, 0)
            basic.pause(time)
            basic.clearScreen()
        }
        // A short rest, so that two steps in a row can be told apart.
        basic.pause(100)
    }

    function startRadio(): void {
        if (radioReady) return
        radioReady = true
        radio.setGroup(RADIO_GROUP)
        radio.onReceivedValue(function (name: string, value: number) {
            if (name == RADIO_NAME) control.raiseEvent(MESSAGE_EVENT, value)
        })
    }

    /**
     * For adults: chooses the car model. Put it first in the program.
     */
    //% blockId=jrcar_start block="🚗 $car"
    //% weight=100
    export function start(car: robot.RobotDriver): void {
        prepare(car)
        car.start()
        car.setColor(0)
    }

    /**
     * For adults, in JavaScript: sets how long the car needs at medium speed.
     * @param length time for one car length, in milliseconds
     * @param quarterTurn time for one quarter turn, in milliseconds
     */
    export function setTimes(length: number, quarterTurn: number): void {
        lengthMs = length
        quarterTurnMs = quarterTurn
    }

    /**
     * Start cap: runs the script when a message of this colour arrives.
     */
    //% blockId=jrcar_on_message block="📬 $color"
    //% color.defl=JrCarColor.Red
    //% weight=95
    export function onMessage(color: JrCarColor, handler: () => void): void {
        startRadio()
        control.onEvent(MESSAGE_EVENT, color, handler)
    }

    /**
     * Command: sends a message of this colour to other micro:bits.
     */
    //% blockId=jrcar_send_message block="✉️ $color"
    //% color.defl=JrCarColor.Red
    //% weight=94
    export function sendMessage(color: JrCarColor): void {
        startRadio()
        radio.sendValue(RADIO_NAME, color)
    }

    /**
     * Command: drives forward, counted in car lengths.
     */
    //% blockId=jrcar_forward block="⬆️ $lengths"
    //% lengths.defl=1 lengths.min=1 lengths.max=10
    //% weight=90
    export function forward(lengths: number): void {
        drive(1, 1, lengths * lengthMs, ArrowNames.North)
    }

    /**
     * Command: drives backward, counted in car lengths.
     */
    //% blockId=jrcar_back block="⬇️ $lengths"
    //% lengths.defl=1 lengths.min=1 lengths.max=10
    //% weight=89
    export function back(lengths: number): void {
        drive(-1, -1, lengths * lengthMs, ArrowNames.South)
    }

    /**
     * Command: turns left on the spot, counted in quarter turns.
     */
    //% blockId=jrcar_left block="⬅️ $quarters"
    //% quarters.defl=1 quarters.min=1 quarters.max=4
    //% weight=88
    export function turnLeft(quarters: number): void {
        drive(-1, 1, quarters * quarterTurnMs, ArrowNames.West)
    }

    /**
     * Command: turns right on the spot, counted in quarter turns.
     */
    //% blockId=jrcar_right block="➡️ $quarters"
    //% quarters.defl=1 quarters.min=1 quarters.max=4
    //% weight=87
    export function turnRight(quarters: number): void {
        drive(1, -1, quarters * quarterTurnMs, ArrowNames.East)
    }

    /**
     * Command: sets the speed for the next drive blocks.
     */
    //% blockId=jrcar_speed block="💨 $speed"
    //% speed.defl=JrCarSpeed.Medium
    //% weight=85
    export function setSpeed(speed: JrCarSpeed): void {
        switch (speed) {
            case JrCarSpeed.Slow: power = 30; break
            case JrCarSpeed.Fast: power = 80; break
            default: power = MEDIUM_POWER
        }
    }

    /**
     * On/off command: the car drives forward until the motor is switched off.
     */
    //% blockId=jrcar_motor block="⚙️ $state"
    //% state.defl=JrCarSwitch.On
    //% weight=80
    export function motor(state: JrCarSwitch): void {
        const on = state == JrCarSwitch.On
        if (hasCar()) {
            prepare(robot.RobotDriver.instance())
            if (on) robot.motorTank(power, power)
            else robot.motorStop()
        } else if (on) {
            basic.showArrow(ArrowNames.North, 0)
        } else {
            basic.clearScreen()
        }
    }

    /**
     * On/off command: switches the headlights on or off.
     */
    //% blockId=jrcar_lights block="💡 $state"
    //% state.defl=JrCarSwitch.On
    //% weight=79
    export function lights(state: JrCarSwitch): void {
        if (hasCar()) robot.setColor(state == JrCarSwitch.On ? 0xffffff : 0)
    }

    function check(kind: JrCarSensor): boolean {
        if (!hasCar()) return false
        switch (kind) {
            case JrCarSensor.Wall: return robot.obstacleDistance() <= WALL_CM
            case JrCarSensor.LineLeft: return robot.detectLine(RobotLineDetector.Left)
            case JrCarSensor.LineRight: return robot.detectLine(RobotLineDetector.Right)
            default: return robot.detectLine(RobotLineDetector.Left) || robot.detectLine(RobotLineDetector.Right)
        }
    }

    /**
     * Sensor tile: wall ahead, or line under the car (both sides, left or right).
     */
    //% blockId=jrcar_sensor block="$kind"
    //% kind.defl=JrCarSensor.Wall
    //% weight=70
    export function sensor(kind: JrCarSensor): jr.Sensor {
        return new jr.Sensor(() => check(kind))
    }
}

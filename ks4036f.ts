// Driver for the Keyestudio KS4036F micro:bit smart robot car.
// The motors and the two RGB headlights are run by a small controller
// on the car, which the micro:bit talks to over I2C.
namespace robot {
    const KS4036F_ADDRESS = 0x30
    // Registers of the controller. Each motor has one register per direction.
    const LEFT_FORWARD = 0x02
    const LEFT_BACK = 0x01
    const RIGHT_FORWARD = 0x03
    const RIGHT_BACK = 0x04
    // Headlights: 0 is fully on, 255 is off.
    const LEFT_RED = 0x09
    const LEFT_GREEN = 0x0a
    const LEFT_BLUE = 0x05
    const RIGHT_RED = 0x08
    const RIGHT_GREEN = 0x07
    const RIGHT_BLUE = 0x06

    function ks4036fWrite(register: number, value: number): void {
        const buf = pins.createBuffer(2)
        buf[0] = register
        buf[1] = value
        pins.i2cWriteBuffer(KS4036F_ADDRESS, buf)
    }

    // Speed from -100 to 100.
    function ks4036fMotor(forward: number, back: number, speed: number): void {
        const value = Math.round(Math.map(Math.min(100, Math.abs(speed)), 0, 100, 0, 255))
        if (speed >= 0) {
            ks4036fWrite(back, 0)
            ks4036fWrite(forward, value)
        } else {
            ks4036fWrite(forward, 0)
            ks4036fWrite(back, value)
        }
    }

    // The line sensors read 1 on black. They need the pull-up resistors.
    class KS4036FLineDetectors implements drivers.LineDetectors {
        start() {
            pins.setPull(DigitalPin.P12, PinPullMode.PullUp)
            pins.setPull(DigitalPin.P13, PinPullMode.PullUp)
        }

        lineState(state: number[]) {
            state[RobotLineDetector.Left] = pins.digitalReadPin(DigitalPin.P12) ? 1023 : 0
            state[RobotLineDetector.Right] = pins.digitalReadPin(DigitalPin.P13) ? 1023 : 0
        }
    }

    class KeyestudioKS4036F extends robots.Robot {
        constructor() {
            super(0x3a4f6c21)
            // Echo on P15, trigger on P14.
            this.sonar = new drivers.SR04Sonar(DigitalPin.P15, DigitalPin.P14)
            this.lineDetectors = new KS4036FLineDetectors()
        }

        start() {
            this.motorRun(0, 0)
            this.headlightsSetColor(0, 0, 0)
        }

        motorRun(left: number, right: number) {
            ks4036fMotor(LEFT_FORWARD, LEFT_BACK, left)
            ks4036fMotor(RIGHT_FORWARD, RIGHT_BACK, right)
        }

        headlightsSetColor(red: number, green: number, blue: number) {
            ks4036fWrite(LEFT_RED, 255 - red)
            ks4036fWrite(LEFT_GREEN, 255 - green)
            ks4036fWrite(LEFT_BLUE, 255 - blue)
            ks4036fWrite(RIGHT_RED, 255 - red)
            ks4036fWrite(RIGHT_GREEN, 255 - green)
            ks4036fWrite(RIGHT_BLUE, 255 - blue)
        }
    }

    /**
     * Keyestudio KS4036F smart robot car
     */
    //% fixedInstance whenUsed block="keyestudio KS4036F" weight=10
    export const keyestudioKS4036F = new RobotDriver(new KeyestudioKS4036F())
}

// Compile test: uses every car block. Kept small, because the robot library
// leaves little room on the micro:bit V1.

jrCar.start(robot.elecfreaksCuteBot)

// "Press A: drive until the wall, then turn around."
jr.onButton(JrButton.A, function () {
    jrCar.setSpeed(JrCarSpeed.Slow)
    jrCar.motor(JrCarSwitch.On)
    jr.waitUntil(jrCar.sensor(JrCarSensor.Wall))
    jrCar.motor(JrCarSwitch.Off)
    jrCar.back(1)
    jrCar.turnLeft(2)
})

// "Red message: lights on, drive, answer with blue."
jrCar.onMessage(JrCarColor.Red, function () {
    jrCar.lights(JrCarSwitch.On)
    jrCar.forward(1)
    jrCar.turnRight(1)
    jrCar.sendMessage(JrCarColor.Blue)
})

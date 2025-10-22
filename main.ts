/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Arthur
 * Created on: oct 2025
 * This program turns servo motor
*/

// variables
const servoNumber1 = robotbit.Servos.S1

// setup
basic.clearScreen()
basic.showIcon(IconNames.Happy)

// turning to 0 degress
input.onButtonPressed(Button.A, function() {
   basic.clearScreen()
   basic.showString('0')
   basic.showIcon(IconNames.SmallSquare)
   robotbit.Servo(servoNumber1, 0)
   basic.showIcon(IconNames.Happy)
})

// turning to 180 degress
input.onButtonPressed(Button.B, function() {
    basic.clearScreen()
    basic.showString('180')
    basic.showIcon(IconNames.SmallSquare)
    robotbit.Servo(servoNumber1, 180)
    basic.showIcon(IconNames.Happy)    
})     
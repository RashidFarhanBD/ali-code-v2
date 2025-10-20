let heading: number;
let az: number;
let current_direction: any;
let is_forward: any;
let is_left: any;
let ax: number;
let ay: number;
let current_offset = 0
let forward_range = [330, 45]
//  ±30° around your forward direction (0°)
let left_range = [225, 325]
//  ±30° around right (270°)
let forward_offset = 135
//  just a variable to store adjusted heading
while (true) {
    heading = input.compassHeading()
    az = input.acceleration(Dimension.Z)
    console.log(az)
    if (az > 0) {
        basic.showString("N")
        serial.writeLine("Facing3")
        if (pins.digitalReadPin(DigitalPin.P0)) {
            console.log(":)")
            serial.writeLine("Fire")
        }
        
    } else if (az < -700) {
        //  Face down (LEDs face table)
        //  basic.show_string("D")
        current_direction = (heading - forward_offset + 360) % 360
        //  subtract offset for clarity
        //  Define detection ranges
        is_forward = current_direction <= 45 || current_direction > 330
        is_left = 225 <= current_direction && current_direction < 325
        //  print(current_direction)
        //  Display based on facing direction
        if (is_forward) {
            basic.showString("F")
            serial.writeLine("Facing1")
        } else if (is_left) {
            basic.showString("L")
            serial.writeLine("Facing2")
        } else {
            basic.showString("-")
            serial.writeLine("Facing0")
            ax = input.acceleration(Dimension.X)
            ay = input.acceleration(Dimension.Y)
        }
        
    }
    
    heading = input.compassHeading()
    pause(100)
}

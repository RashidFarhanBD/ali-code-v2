from microbit import*
current_offset = 0
forward_range = [330, 45]
# ±30° around your forward direction (0°)
left_range = [225, 325]
# ±30° around right (270°)
forward_offset = 135
# just a variable to store adjusted heading
while True:
    heading = input.compass_heading()
    az = input.acceleration(Dimension.Z)
    
    print(az)
    if az > 0:
        basic.show_string("N")
        serial.write_line("Facing3")
        if(pins.digital_read_pin(DigitalPin.P0)) :
            print(":)")
            serial.write_line("Fire")
            
        # Face down (LEDs face table)
    elif az < -700:
        # basic.show_string("D")
        current_direction = (heading - forward_offset + 360) % 360
             # subtract offset for clarity
             # Define detection ranges
        is_forward = current_direction <= 45 or current_direction > 330
        is_left = 225 <= current_direction and current_direction < 325
             # print(current_direction)
             # Display based on facing direction
        if is_forward:
                 basic.show_string("F")
                 serial.write_line("Facing1")
        elif is_left:
                 basic.show_string("L")
                 serial.write_line("Facing2")
        else:
                basic.show_string("-")
                serial.write_line("Facing0")
                ax = input.acceleration(Dimension.X)
                ay = input.acceleration(Dimension.Y)    

  
   
    heading = input.compass_heading()
    pause(100)
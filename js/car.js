class Car {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 50;

        this.angle = 0;
        this.speed = 0;
        this.maxSpeed = 10;
        this.acceleration = 0.2;
        this.friction = 0.05;
        this.turnSpeed = 0.05;

        // Visuals
        this.color = '#ff00cc'; // Neon Pink
    }

    update(input) {
        // Acceleration
        if (input.keys.forward) {
            this.speed += this.acceleration;
        }
        if (input.keys.backward) {
            this.speed -= this.acceleration;
        }

        // Brakes
        if (input.keys.brake) {
            if (this.speed > 0) this.speed -= 0.3;
            if (this.speed < 0) this.speed += 0.3;
            // Complete stop if slow enough
            if (Math.abs(this.speed) < 0.3) this.speed = 0;
        }

        // Friction
        if (this.speed > 0) {
            this.speed -= this.friction;
        }
        if (this.speed < 0) {
            this.speed += this.friction;
        }

        // Stop if speed is negligible
        if (Math.abs(this.speed) < this.friction) {
            this.speed = 0;
        }

        // Cap Max Speed
        if (this.speed > this.maxSpeed) {
            this.speed = this.maxSpeed;
        }
        if (this.speed < -this.maxSpeed / 2) {
            this.speed = -this.maxSpeed / 2;
        }

        // Steering (only when moving)
        if (this.speed !== 0) {
            const flip = this.speed > 0 ? 1 : -1;
            if (input.keys.left) {
                this.angle -= this.turnSpeed * flip;
            }
            if (input.keys.right) {
                this.angle += this.turnSpeed * flip;
            }
        }

        // Move
        // Angle 0 is UP. x+=sin(a), y-=cos(a) means Positive Angle = Right Turn.
        this.x += Math.sin(this.angle) * this.speed;
        this.y -= Math.cos(this.angle) * this.speed;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        // Angle is in radians, 0 is UP.
        // Canvas rotation is radians clockwise from Right (0).
        // If Angle=0, we want UP (-PI/2).
        // If Angle=PI/2 (Right), we want Right (0).
        // So Rotation = Angle - PI/2 ?
        // 0 - PI/2 = -PI/2 (UP). Correct.
        // PI/2 - PI/2 = 0 (Right). Correct.
        ctx.rotate(this.angle);
        // Actually, let's just make the car DRAWN pointing UP.
        // If I draw it -height/2 to +height/2 along Y, it points UP/DOWN.
        // If I rotate by `angle`, then angle 0 means it points along Y.
        // Is Y up or down in canvas? Y increases Down.
        // So angle 0 points DOWN if I draw it standard?
        // Let's just rotate -PI/2 to align 0 with UP.
        // Review found that drawing logic draws car facing up/down (Y axis), and movement assumes 0 is Up.
        // However, canvas Y increases downwards.
        // Draw logic: rect(-w/2, -h/2, w, h). This is a vertical rectangle.
        // Angle 0: x+=0, y-=1 (Moves Up).
        // If I rotate 0, the vertical rectangle points Up/Down.
        // So no extra rotation is needed if the sprite is already vertical.
        // Wait, if I drive UP (Angle 0), I want the front of the car to be at -y (top).
        // The drawing code draws windshield at -height/4 (top half).
        // So the car is drawn facing UP (negative Y).
        // So Angle 0 (no rotation) -> facing UP.
        // Correct.

        // Draw Car Body
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width/2, -this.height/2, this.width, this.height);

        // Draw Windshield
        ctx.fillStyle = '#00ffff'; // Cyan windshield
        ctx.fillRect(-this.width/2 + 2, -this.height/4, this.width - 4, this.height/5);

        // Draw Headlights
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(-this.width/2 + 2, -this.height/2, 5, 5);
        ctx.fillRect(this.width/2 - 7, -this.height/2, 5, 5);

        // Draw Roof (darker pink)
        ctx.fillStyle = '#cc00aa';
        ctx.fillRect(-this.width/2 + 5, -this.height/2 + 20, this.width - 10, 20);

        ctx.restore();
    }
}
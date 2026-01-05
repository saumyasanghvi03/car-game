class InputHandler {
    constructor() {
        this.keys = {
            forward: false,
            backward: false,
            left: false,
            right: false,
            brake: false
        };

        window.addEventListener('keydown', (e) => this.handleKeyDown(e));
        window.addEventListener('keyup', (e) => this.handleKeyUp(e));

        this.setupTouchControls();
    }

    setupTouchControls() {
        const bindButton = (id, keyName) => {
            const btn = document.getElementById(id);
            if (!btn) return;

            // Touch events
            btn.addEventListener('touchstart', (e) => { e.preventDefault(); this.keys[keyName] = true; });
            btn.addEventListener('touchend', (e) => { e.preventDefault(); this.keys[keyName] = false; });

            // Mouse events for testing on PC
            btn.addEventListener('mousedown', (e) => { this.keys[keyName] = true; });
            btn.addEventListener('mouseup', (e) => { this.keys[keyName] = false; });
            btn.addEventListener('mouseleave', (e) => { this.keys[keyName] = false; });
        };

        bindButton('btn-gas', 'forward');
        bindButton('btn-brake', 'brake'); // Note: 'brake' logic in Car uses 'brake' key, but let's check mapping.
        // Logic in Car.js: if (input.keys.brake) ... if (input.keys.backward) ...
        // 'brake' key (Space) triggers `this.keys.brake`.
        // 's' triggers `this.keys.backward`.
        // The UI button says "Brake". Should it reverse?
        // In GTA, Brake button usually brakes, then reverses.
        // My Car logic: `brake` only brakes. `backward` accelerates backward.
        // Let's map 'btn-brake' to 'backward' so it acts as Reverse/Brake composite if implemented,
        // OR map it to 'brake' and add a 'Reverse' button?
        // Simpler: Map 'btn-brake' to 'backward' (S key).
        // Wait, Car logic for 'backward': speed -= acceleration.
        // This acts as brake if moving forward, then reverse.
        // Car logic for 'brake': speed approaches 0.
        // Let's map 'btn-brake' to 'backward' for better playability (Brake/Reverse).

        bindButton('btn-brake', 'backward');
        bindButton('btn-left', 'left');
        bindButton('btn-right', 'right');
    }

    handleKeyDown(e) {
        switch(e.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.keys.forward = true;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.keys.backward = true;
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.keys.left = true;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.keys.right = true;
                break;
            case ' ':
                this.keys.brake = true;
                break;
        }
    }

    handleKeyUp(e) {
        switch(e.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                this.keys.forward = false;
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                this.keys.backward = false;
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                this.keys.left = false;
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                this.keys.right = false;
                break;
            case ' ':
                this.keys.brake = false;
                break;
        }
    }
}
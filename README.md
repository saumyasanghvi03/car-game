# Vice City 2D

A 2D top-down driving game inspired by the neon aesthetics of the 80s. Built with vanilla JavaScript and HTML5 Canvas.

## Features
- **Driving Physics**: Acceleration, braking, drifting, and steering.
- **Vice City Aesthetic**: Neon pink and cyan visuals.
- **Mobile Support**: On-screen touch controls for mobile play.
- **Score System**: Earn points by driving fast!

## Controls

### Desktop
- **W / Up Arrow**: Accelerate
- **S / Down Arrow**: Reverse / Brake
- **A / Left Arrow**: Turn Left
- **D / Right Arrow**: Turn Right
- **Space**: Brake

### Mobile
- **Left/Right Arrows**: Steer
- **Gas**: Accelerate
- **Brake**: Reverse / Brake

## How to Play Locally
Simply open `index.html` in your web browser.

Alternatively, you can generate a single-file bundle for easy sharing:
```bash
python3 scripts/bundle.py
# Open dist/vice-city-game.html
```

## Deployment

### Vercel
This project is ready to be hosted on Vercel.

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Log in to [Vercel](https://vercel.com).
3. Click **"Add New..."** -> **"Project"**.
4. Import your repository.
5. Vercel will automatically detect it as a static site. Click **Deploy**.

Your game will be live in seconds!

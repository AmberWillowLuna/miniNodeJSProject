# miniNodeJSProject

A small real-time multiplayer browser game built with **Node.js**, **Express** and **Socket.IO**. Pick a nickname and a color, race other players to collect green blocks on a shared grid, and chat while you play.

## Features
- Real-time multiplayer on a shared **25x25 grid**
- Choose your own **nickname** and **color** before joining
- Collect **green blocks** to earn points and win the round
- Built-in **live text chat** for all players
- Express server with Socket.IO for instant two-way communication

## How to play
1. Open the game in your browser (e.g. `http://YOUR_VPS_IP:3000`).
2. Enter a **nickname** and pick your **color**, then join.
3. Your player appears as a colored block on the 25x25 grid, alongside everyone else who is connected.
4. Move around with **TODO: arrow keys / WASD** and collect the **green blocks** to score points.
5. The first player to reach **TODO: X points** wins.
6. Use the **chat box** to talk to other players at any time.

## Requirements
- Node.js 18+ (LTS recommended)
- npm
- git

## Installation
```bash
git clone https://github.com/AmberWillowLuna/miniNodeJSProject.git
cd miniNodeJSProject
npm install
```

## Usage
```bash
npm start          # or: node index.js
```
Open http://localhost:1337 in your browser. Open it in several tabs or devices to test multiplayer.

To change the port:
```bash
PORT=8080 npm start
```

## Deployment (Ubuntu VPS)
1. Install Node.js (via nvm) and git.
2. Clone the repo and run `npm install`.
3. Open the port in your cloud firewall (e.g. Oracle Security List) and in `iptables`.
4. Run with PM2 so it keeps running after you disconnect:
   ```bash
   npm install -g pm2
   pm2 start index.js --name mini-node-app
   pm2 save && pm2 startup
   ```
5. Visit `http://YOUR_VPS_IP:3000`.

To update later:
```bash
git pull && npm install && pm2 restart mini-node-app
```

## Tech stack
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Socket.IO](https://socket.io/)
- Vanilla HTML/CSS/JS on the client

## Project structure
```
miniNodeJSProject/
├── index.js        # server entry point (Express + Socket.IO)
├── package.json
└── public/         # client-side files (grid, chat, UI)
```

## License
MIT

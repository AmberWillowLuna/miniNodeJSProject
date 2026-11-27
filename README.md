# miniNodeJSProject

A small real-time web app built with **Node.js**, **Express** and **Socket.IO**.

## Features
- Express server serving static files / routes
- Real-time two-way communication via WebSockets (Socket.IO)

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
Open http://localhost:3000 in your browser.

To change the port:
```bash
PORT=8080 npm start
```

## Deployment (Ubuntu VPS)
1. Install Node.js (via nvm) and git.
2. Clone the repo and run `npm install`.
3. Open the port in your cloud firewall and in `iptables`.
4. Run with PM2:
   ```bash
   npm install -g pm2
   pm2 start index.js --name mini-node-app
   pm2 save && pm2 startup
   ```

## Project structure
```
miniNodeJSProject/
├── index.js        # server entry point
├── package.json
└── public/         # client-side files
```

## License
MIT

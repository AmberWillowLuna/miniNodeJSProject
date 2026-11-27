const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');
const MainMap = require('./public/mainMap.js').default;

var port = process.env.PORT || 1337;


const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

let mainMap = new MainMap();
const players = {}; 
const scoreboard = {};

//const AllTimeScoreboard = JSON.parse(fs.readFileSync(path.join(__dirname, 'scoreboard.json'), 'utf8'));

mainMap.Restart();


let WINNING_SCORE = 110;

function broadcastPlayers() {
    io.emit('updatePlayers', { serverPlayers: players });
    io.emit('mapUpdate', {
        map: mainMap.getMap()
    });
}




io.on('connection', (socket) => {
    console.log('Connected:', socket.id);
    socket.on('chatMessage', ({ message } = {}) => {
        const p = players[socket.id];
        if (!p) return;
        io.emit('chatMessage', { name: p.nickname, message: String(message).slice(0, 200) });
    });
    // Player picked name + color
    socket.on('newPlayer', ({ player } = {}) => {

        if (players[socket.id]) return; // already joined

        const cleanName = String(player.nickname || '').trim().slice(0, 16);

        const validColor = Array.isArray(player.color) &&
            player.color.length === 3 &&
            player.color.every((c) =>
                Number.isInteger(c) && c >= 0 && c <= 255
            );

        if (!cleanName) return;




        players[socket.id] = {
            nickname: cleanName,
            color: validColor ? player.color : [255, 0, 0],
            pos: player.pos,
            score: 0,
            crown: false, 
            flag: false,
            socket: socket.id
            //SECONDARY SETTING THE SCORE FOR 0!
        };

        WINNING_SCORE = Math.max(110 - 10 * (Object.keys(players).length), 40);


        socket.join('main');

        

        socket.emit('mapUpdate', {
            map: mainMap.getMap()
            }); // always the CURRENT map

        socket.emit('updatePlayers', {
            serverPlayers: players
        });

        //broadcastPlayers('main');
    });

    socket.on('setFlag', (socket) => {
        //this is give up flag
        //if more than 0.6 player set the flag
        //the game gives the most scored player the corwn and the next spawn the game should restart
        players[socket].flag = !players[socket].flag;
        let maxScoredPlayer = " ";
        let maxScoreCurrently = 0;
        let i=0.0
        Object.values(players).forEach((player) => {
            if (player.flag) {
                i += 1.0; //i do this, cuz potencial dissconnection may lead to problems 
                //although idealy - one global var - incremented and decremeented depending on player[socket].flag
            }
            if (player.score > maxScoreCurrently) {
                maxScoreCurrently = player.score;
                maxScoredPlayer = player.socket;
            }
        });

        if (parseFloat(i / parseFloat(Object.keys(players).length)) > 0.6) {
            if (maxScoredPlayer != " ") {

                players[maxScoredPlayer].score = 200;
            }
        }

        broadcastPlayers('main');

    });


    socket.on('move', ({ x, y } = {}) => {
        const p = players[socket.id];
        if (!p) return; // hasn't joined yet
       
        const map = mainMap.getMap();

        const inside = Number.isInteger(x) && Number.isInteger(y) &&
            y >= 0 && y < map.length && x >= 0 && x < map[0].length;

        if (!inside) return;

        if (Math.abs(x - p.pos[0]) + Math.abs(y - p.pos[1]) > 1) return; // max 1 tile
        //      if (SOLID.includes(map[y][x])) return;                           // walls block you


        if (map[y][x] === 2) return;
        if (map[y][x] === 1) {
            mainMap.setClear(x, y);
            mainMap.setValAtRandom();
            mainMap.setBlockAtRandom();
            mainMap.setBlockAtRandom();
            //MAKE THE PLAYER SCORE GO UP!
            isGameRunning = true;
            Object.values(players).forEach((player) => {
                if (player.crown == true) {
                    isGameRunning = false;

                    }

            });

            if (isGameRunning) {
                players[socket.id].score+=1;
            }
            

            // if player has scored 100 then he wins and map restarts in 10 seconds


        }


        p.pos = [x, y];

        players[socket.id].pos=p.pos;
 
        broadcastPlayers('main');
        socket.emit('updatePlayers', {
            serverPlayers: players
        });
    });


    socket.on('disconnect', () => {
        delete players[socket.id]

        broadcastPlayers('main');
        socket.emit('updatePlayers', {
            serverPlayers: players
        });

    });
});






// MAKE regular events spawn good tiles to stand on
// like a timer to get to green point?

setInterval(() => {
    // CLEARING MAP!
    //OR CLEARING ENTIRE MAP WHEN SOMEONE SCORES 100
    const map = mainMap.getMap();
    const wallPositions = [];
    Object.values(players).forEach((player) => {
        if (player.score >= WINNING_SCORE) {
            if (player.crown == true) {
                //CLEAR ENTIRE MAP
                mainMap.Restart();

                Object.values(players).forEach((player) => {
                    player.score = 0;
                    player.crown = false;
                    player.flag = false;
                });
                io.emit('mapUpdate', {
                    map: mainMap.getMap()
                }); // always the CURRENT map
                io.emit('updatePlayers', {
                    serverPlayers: players
                });
            }
            else {
                player.crown = true
            }
        }
    });




    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map[y].length; x++) {
            if (map[y][x] === 2) {
                wallPositions.push([x, y]);
            }
        }
    }

 
    let randomWall = null;
    //only if there are more than 50 walls!
    if (wallPositions.length > 50) {
        const randomIndex = Math.floor(Math.random() * wallPositions.length);
        randomWall = wallPositions[randomIndex];
    }

    if (randomWall) {
        mainMap.setClear(randomWall[0], randomWall[1]);
        io.emit('mapUpdate', {
            map: mainMap.getMap()
        }); // always the CURRENT map


    } else {
        console.log('No wall found to clear');
    }




}, 5000);



server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
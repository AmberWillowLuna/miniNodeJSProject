export default class Player {
    _score;
    _nickname;
    _color;
    _pos;
    _score;
    _crown;
    _flag;
    constructor(nickname, color, pos) {
        this._nickname = nickname;
        this._color = color;
        this._pos = pos;
        this._score = 0;
        this._crown = false;
        this._flag = false; 
        //remember that in server.js the object is different and
        //score and crown is defined again
    }

    serialize() {
        return {
            nickname: this._nickname,
            color: this._color,
            pos: this._pos,
            score: this._score,
            crown: this._crown,
            flag: this._flag
        };
    }


    setFlag() {
        this._flag = !this._flag;
    }
    getFlag() {
        return this._flag;
    }

    setPos(pos) {
        this._pos = pos;
    }

    MoveX(delta) {
        this._pos[0] += delta;
    }

    MoveY(delta) {
        this._pos[1] += delta;
    }

    get_nickname() {
        return this._nickname;
    }

    get_color() {
        return this._color;
    }

    getX() {
        return this._pos[0];
    }

    getY() {
        return this._pos[1];
    }

    getPos() {
        return this._pos;
    }

    ascend() {
        this._score = this._score + 1;
    }

    getScore() {
        return this._score;
    }

    getCrown() {
        return this._crown;
    }

    setCrown() {
        this._crown = true;
    }


}
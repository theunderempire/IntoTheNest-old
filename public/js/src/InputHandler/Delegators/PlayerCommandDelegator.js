define([], function () {
    var PlayerDelegator = function (player) {
        this.player = player;
        this.MOVE_FAIL = 'You were unable to move due to ';
        this.resultMessage = '';
    };

    PlayerDelegator.prototype.up = function () {
        var move = this.player.moveUp();
        this.resultMessage = this.printMoveResponse('up', move);
        return move;
    };

    PlayerDelegator.prototype.right = function () {
        var move = this.player.moveRight();
        this.resultMessage = this.printMoveResponse('right', move);
        return move;
    };
	
	PlayerDelegator.prototype.down = function () {
        var move = this.player.moveDown();
        this.resultMessage = this.printMoveResponse('down', move);
        return move;
	};
	
	PlayerDelegator.prototype.left = function () {
        var move = this.player.moveLeft();
        this.resultMessage = this.printMoveResponse('left', move);
        return move;
	};

    PlayerDelegator.prototype.printMoveResponse = function (dir, move) {
        if(move) {
            return 'You were able to move '+ dir +' 1 tile.';
        } else {
            return this.MOVE_FAIL + this.player.getResultMessage();
        }
    };

    PlayerDelegator.prototype.getResultMessage = function () {
        var msg = this.resultMessage;
        this.resultMessage = '';
        return msg;
    };

    return PlayerDelegator;
});
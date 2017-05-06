define([], function () {
    var PlayerDelegator = function (player) {
        this.player = player;
        this.MOVE_FAIL = 'You were unable to move due to ';
    };

    PlayerDelegator.prototype.up = function () {
        var move = this.player.moveUp();
        return this.printMoveResponse('up', move);
    };

    PlayerDelegator.prototype.right = function () {
        var move = this.player.moveRight();
        return this.printMoveResponse('right', move);
    };
	
	PlayerDelegator.prototype.down = function () {
		var move = this.player.moveDown();
		return this.printMoveResponse('down', move);
	};
	
	PlayerDelegator.prototype.left = function () {
		var move = this.player.moveLeft();
		return this.printMoveResponse('left', move);
	};

    PlayerDelegator.prototype.printMoveResponse = function (dir, move) {
        if(move === true) {
            return 'You were able to move '+ dir +' 1 tile.';
        } else {
            return this.MOVE_FAIL + move;
        }
    };

    return PlayerDelegator;
});
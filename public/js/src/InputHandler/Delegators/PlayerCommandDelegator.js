define([], function () {
    var PlayerDelegator = function (player) {
        this.player = player;
        this.MOVE_FAIL = 'You were unable to move due to ';
        this.failureReason = '';
    };

    PlayerDelegator.prototype.up = function () {
        var move = this.player.moveUp();
        if(move) {
            return true;
        } else {
            this.failureReason = this.printMoveResponse('up', move);
            return false;
        }
    };

    PlayerDelegator.prototype.right = function () {
        var move = this.player.moveRight();
        if(move) {
            return true;
        } else {
            this.failureReason = this.printMoveResponse('right', move);
            return false;
        }
    };
	
	PlayerDelegator.prototype.down = function () {
        var move = this.player.moveDown();
        if(move) {
            return true;
        } else {
            this.failureReason = this.printMoveResponse('down', move);
            return false;
        }
	};
	
	PlayerDelegator.prototype.left = function () {
        var move = this.player.moveLeft();
        if(move) {
            return true;
        } else {
            this.failureReason = this.printMoveResponse('left', move);
            return false;
        }
	};

    PlayerDelegator.prototype.printMoveResponse = function (dir, move) {
        if(move) {
            return 'You were able to move '+ dir +' 1 tile.';
        } else {
            return this.MOVE_FAIL + this.player.getFailureReason();
        }
    };

    return PlayerDelegator;
});
define([], function () {
    var PlayerDelegator = function (player) {
        this.player = player;
        this.MOVE_FAIL = 'You were unable to move due to ';
        this.resultMessage = '';
        this.ERR_NUM_ARGS = 'An incorrect number of arguments was passed for this command';
    };

    // ===== Player movement ===== //

    /**
     * Moves the player up one tile
     * @param args
     * @returns {boolean}
     */
    PlayerDelegator.prototype.up = function (args) {
        return this.move(args, 'up', 'moveUp');
    };

    /**
     * Moves the player right one tile
     * @param args
     * @returns {boolean}
     */
    PlayerDelegator.prototype.right = function (args) {
        return this.move(args, 'right', 'moveRight');
    };

    /**
     * Moves the player down one tile
     * @param args
     * @returns {boolean}
     */
	PlayerDelegator.prototype.down = function (args) {
        return this.move(args, 'down', 'moveDown');
	};

    /**
     * Moves the player left one tile
     * @param args
     * @returns {boolean}
     */
	PlayerDelegator.prototype.left = function (args) {
        return this.move(args, 'left', 'moveLeft');
	};

    /**
     * Attempts to move the player 1 tile in some direction
     * @param args - the arguments passed in
     * @param dir - a string describing the movement direction
     * @param fnName - the name of the function of the Player to call
     * @returns {boolean}
     */
    PlayerDelegator.prototype.move = function (args, dir, fnName) {
        if (this.correctNumberOfArgs(1, args)) {
            var moved = this.player[fnName]();
            this.resultMessage = this.printMoveResponse(dir, moved);
            return moved;
        } else {
            this.resultMessage = this.ERR_NUM_ARGS;
            return false;
        }
    };

    /**
     *
     * @param dir - a string with the direction in which the move was attempted
     * @param moved - whether it was successful or not
     * @returns {string}
     */
    PlayerDelegator.prototype.printMoveResponse = function (dir, moved) {
        if(moved) {
            return 'You were able to move '+ dir +' 1 tile.';
        } else {
            return this.MOVE_FAIL + this.player.getResultMessage();
        }
    };

    // ===== /Player Movement ===== //

    // ===== Player Actions ===== //

    /**
     * Attempts to open something for the player
     * @todo: check for openable items, if only 1, we don't need any more arguments, if more than 1 type, need a
     * second argument of object type, if more than one of object type, need a 3rd argument of direction
     * @param args
     */
    PlayerDelegator.prototype.open = function (args) {

        this.player.open(args[1], args[2]);
        this.resultMessage = this.player.getResultMessage();
    };

    // ===== /Player Actions ===== //

    /**
     * Clears then returns the current results message
     * @returns {string}
     */
    PlayerDelegator.prototype.getResultMessage = function () {
        var msg = this.resultMessage;
        this.resultMessage = '';
        return msg;
    };

    /**
     * A simple method to make sure the expected number of arguments was passed in
     * @param expected
     * @param array
     * @returns {boolean}
     */
    PlayerDelegator.prototype.correctNumberOfArgs = function (expected, array) {
        return array.length === expected;
    };

    PlayerDelegator.prototype.isDirection = function (arg) {
        
    };

    return PlayerDelegator;
});
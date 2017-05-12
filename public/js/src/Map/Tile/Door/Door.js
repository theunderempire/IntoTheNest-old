/**
 * @module Door
 */
define(['Tile', 'TileTypes'], function (Tile, TileTypes) {
    /**
     * @alias module:Door
     * @extends Tile
     * @param y {number}
     * @param x {number}
     * @constructor
     */
    function Door (y,x) {
        this.className = 'Door';
        this.isOpenable = true;
        this.resultsMessage = '';

        Tile.call(this, TileTypes.DoorClosed, y, x);
    }
    // Extend Tile
    Door.prototype = Object.create(Tile.prototype);

    var DOOR_OPENED_SUCCESS = 'The door was opened.';
    var DOOR_CLOSED_SUCCESS = 'The door was closed.';
    var DOOR_ALREADY_OPENED = 'This door is already open.';
    var DOOR_ALREADY_CLOSED = 'This door is already closed';

    function actionFactory(newType, failMessage, successMessage) {
        return function() {
            if(this.type === newType) {
                this.resultsMessage = failMessage;

                return false;
            }
            this.type = newType;
            this.resultsMessage = successMessage;

            return true;
        };
    }

    Door.prototype.getResultMessage = function () {
        var msg = this.resultsMessage;
        this.resultsMessage = '';
        return msg;
    };

    /**
     * Opens the door if it is not already opened, returns a description of the outcome
     * @returns {string}
     */
    Door.prototype.open = actionFactory(TileTypes.DoorOpen, DOOR_ALREADY_OPENED, DOOR_OPENED_SUCCESS);

    /**
     * Closes the door if it is not already closed, returns a description of the outcome
     * @returns {string}
     */
    Door.prototype.close = actionFactory(TileTypes.DoorClosed, DOOR_ALREADY_CLOSED, DOOR_CLOSED_SUCCESS);

    return Door;
});
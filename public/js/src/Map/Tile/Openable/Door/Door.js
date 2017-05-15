/**
 * @module Door
 */
define(['Openable', 'Tile', 'TileTypes'], function (Openable, Tile, TileTypes) {
    /**
     * @alias module:Door
     * @extends Tile
     * @param y {number}
     * @param x {number}
     * @constructor
     */
    function Door (y,x) {
        this.className = 'Door';
        this.resultsMessage = '';

        Openable.call(this, TileTypes.DoorClosed, y, x);
    }

    Door.prototype = Object.create(Openable.prototype);

    var DOOR_OPENED_SUCCESS = 'The door was opened.';
    var DOOR_CLOSED_SUCCESS = 'The door was closed.';
    var DOOR_ALREADY_OPENED = 'This door is already open.';
    var DOOR_ALREADY_CLOSED = 'This door is already closed.';

    /**
     * Opens the door if it is not already opened, returns a description of the outcome
     * @returns {string}
     */
    Door.prototype.open = Door.prototype.actionFactory(TileTypes.DoorOpen, DOOR_ALREADY_OPENED, DOOR_OPENED_SUCCESS);

    /**
     * Closes the door if it is not already closed, returns a description of the outcome
     * @returns {string}
     */
    Door.prototype.close = Door.prototype.actionFactory(TileTypes.DoorClosed, DOOR_ALREADY_CLOSED, DOOR_CLOSED_SUCCESS);

    return Door;
});
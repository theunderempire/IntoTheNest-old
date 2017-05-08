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
        this.DOOR_OPENED_SUCCESS = 'The door was opened.';
        this.DOOR_ALREADY_OPENED = 'This door is already open.';

        Tile.call(this, TileTypes.DoorClosed, y, x);
    }
    // Extend Tile
    Door.prototype = Object.create(Tile.prototype);

    /**
     * Opens the door if it is not already opened, returns a description of the outcome
     * @returns {string}
     */
    Door.prototype.open = function () {
        if(this.type === TileTypes.DoorOpen) {
            return this.DOOR_ALREADY_OPENED;
        }
        this.type = TileTypes.DoorOpen;

        return this.DOOR_OPENED_SUCCESS;
    };

    return Door;
});
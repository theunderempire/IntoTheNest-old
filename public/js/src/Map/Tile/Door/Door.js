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
        this.isOpen = false;
        Tile.call(this, TileTypes.DoorClosed, y, x);
    }
    // Extend Tile
    Door.prototype = Object.create(Tile.prototype);

    return Door;
});
/**
 * @module TileType
 */
define([], function () {
    /**
     * Describes a Type of Tile
     * @param symbol
     * @param passable
     * @constructor
     */
    var TileType = function (symbol, passable, description) {
        this.symbol = symbol;
        this.passable = passable;
        this.description = description;
    };
    return TileType;
});

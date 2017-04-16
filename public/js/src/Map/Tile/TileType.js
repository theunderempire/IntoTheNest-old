/**
 * @module TileType
 */
define([], function () {
    /**
     * @param symbol
     * @param passable
     * @constructor
     */
    var TileType = function (symbol, passable) {
        this.symbol = symbol;
        this.passable = passable;
    };
    return TileType;
});
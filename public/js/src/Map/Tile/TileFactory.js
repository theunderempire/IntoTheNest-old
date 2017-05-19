define(['Tile', 'TileTypes'], function (Tile, TileTypes) {
    var TileFactory = function () {

    };

    TileFactory.prototype.getBlankTile = function (y, x) {
        return new Tile(TileTypes.Blank, y, x);
    };

    return TileFactory;
});
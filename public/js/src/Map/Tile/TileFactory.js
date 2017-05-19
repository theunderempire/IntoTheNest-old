define(['Tile', 'TileTypes'], function (Tile, TileTypes) {
    var TileFactory = function () {

    };

    TileFactory.prototype.getBlankTile = tileGetterFactory(TileTypes.Blank);

    TileFactory.prototype.getFloorTile = tileGetterFactory(TileTypes.Floor);

    TileFactory.prototype.getHallwayTile = tileGetterFactory(TileTypes.Hallway);

    TileFactory.prototype.getWallTile = tileGetterFactory(TileTypes.Wall);

    function tileGetterFactory(type) {
        return function (y, x) {
            return new Tile(type, y, x);
        };
    }

    return TileFactory;
});
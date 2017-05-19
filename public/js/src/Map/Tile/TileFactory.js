define(['Chest', 'Door', 'Tile', 'TileTypes'], function (Chest, Door, Tile, TileTypes) {
    var TileFactory = function () {

    };

    TileFactory.prototype.getBlankTile = tileGetterFactory(TileTypes.Blank);

    TileFactory.prototype.getFloorTile = tileGetterFactory(TileTypes.Floor);

    TileFactory.prototype.getHallwayTile = tileGetterFactory(TileTypes.Hallway);

    TileFactory.prototype.getWallTile = tileGetterFactory(TileTypes.Wall);

    TileFactory.prototype.getDoorTile = function (y, x) {
        return new Door(y, x);
    };

    TileFactory.prototype.getChestTile = function (y, x) {
        return new Chest(y, x);
    };

    function tileGetterFactory(type) {
        return function (y, x) {
            return new Tile(type, y, x);
        };
    }

    return TileFactory;
});
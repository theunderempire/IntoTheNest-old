define(['Map/Tile/TileType'], function(TileType) {
    var TileTypes = {
        Blank: new TileType('.', true),
        DoorClosed: new TileType('D', false),
        DoorOpen: new TileType('O', true),
        Floor: new TileType('_', true),
        StairsDown: new TileType('v', true),
        StairsUp: new TileType('^', true),
        Hallway: new TileType('H', true),
        NaturalWall: new TileType(',', false),
        Wall: new TileType('#', false)
    };

    return TileTypes
});
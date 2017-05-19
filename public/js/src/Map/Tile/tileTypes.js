/**
 * @module _tileTypes
 */
define(['Map/Tile/TileType'], function(TileType) {
    /**
     * An object containing the different TileTypes
     * @alias module:_tileTypes
     * @property Blank {TileType}
     * @property ChestClosed {TileType}
     * @property ChestOpen {TileType}
     * @property DoorClosed {TileType}
     * @property DoorOpen {TileType}
     * @property Floor {TileType}
     * @property StairsDown {TileType}
     * @property StairsUp {TileType}
     * @property Hallway {TileType}
     * @property NaturalWall {TileType}
     * @property Wall {TileType}
     */
    var TileTypes = {
        Blank: new TileType('.', true, 'an empty void'),
        ChestClosed: new TileType('Ç', false, 'a small wooden chest'),
        ChestOpen: new TileType('ç', true, 'a small wooden chest'),
        DoorClosed: new TileType('D', false, 'a closed door'),
        DoorOpen: new TileType('O', true, 'an open door'),
        Floor: new TileType('_', true, 'an empty, floored space'),
        StairsDown: new TileType('v', true, 'a downward staircase'),
        StairsUp: new TileType('^', true, 'an upward staircase'),
        Hallway: new TileType('H', true, 'a hallway'),
        NaturalWall: new TileType(',', false, 'a natural stone wall'),
        Wall: new TileType('#', false, 'a smoothed stone wall')
    };

    return TileTypes
});
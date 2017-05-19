/**
 * @module TileTypes
 */
define(['Map/Tile/TileType'], function(TileType) {
    /**
     * An object containing the different TileTypes
     * @type {{Blank: *, ChestClosed: *, ChestOpen: *, DoorClosed: *, DoorOpen: *, Floor: *, StairsDown: *, StairsUp: *, Hallway: *, NaturalWall: *, Wall: *}}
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
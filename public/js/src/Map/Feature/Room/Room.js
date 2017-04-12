/**
 * @module Room
 */

define([
    'Tile',
    'TileTypes',
    'Utilities'
], function (
    Tile,
    TileTypes,
    Utilities
) {
    /**
     * A very basic square room
     * @constructor
     * @alias module: Room
     */
    var Room = function () {
        var room = this;
        room.height = 0;
        room.width = 0;

        room.tiles = [];

        var minHeight = 5;
        var minWidth = 5;
        var maxHeight = 5;
        var maxWidth = 5;

        this.printRoom = function () {
            var row;
            for (var i = 0; i < room.height; i++) {
                row = '';
                for (var j = 0; j < room.width; j++) {
                    row += room.tiles[i][j].type;
                }
                console.log(row);
            }
        };

        function constructor() {
            room.height = Utilities.generateRandomNumber(minHeight, maxHeight);
            room.width = Utilities.generateRandomNumber(minWidth, maxWidth);
            buildTiles();
        }

        function buildTiles () {
            var row = [];

            for (var i = 0; i < room.height; i++) {
                room.tiles[i] = row;
                for (var j = 0; j < room.width; j++) {
                    room.tiles[i][j] = new Tile(TileTypes.Floor);
                }
            }
        }

        constructor();
    };
    return Room;
});
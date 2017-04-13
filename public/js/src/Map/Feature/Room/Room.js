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

        /**
         * @private
         * Max and Min dimensions a room can have
         * @type {number}
         */
        var minHeight = 3;
        var minWidth = 3;
        var maxHeight = 10;
        var maxWidth = 10;

        /**
         * Prints a Room
         */
        this.printRoom = function () {
            var row;
            for (var i = 0; i < room.height; i++) {
                row = '';
                for (var j = 0; j < room.width; j++) {
                    row += room.tiles[i][j].type + ' ';
                }
                console.log(row);
            }
            console.log('');
        };

        /**
         * Initializes the room dimensions and builds its tiles
         */
        function constructor() {
            setDimensions();
            buildTiles();
        }

        /**
         * Sets the maximum height and width of the room
         */
        function setDimensions () {
            setHeight();
            setWidth();
        }

        /**
         * Sets the room height to be a random number between minHeight and maxHeight
         */
        function setHeight () {
            room.height = Utilities.generateRandomNumber(minHeight, maxHeight);
        }

        /**
         * Sets the room width to be a random number between minWidth and maxWidth
         */
        function setWidth () {
            room.width = Utilities.generateRandomNumber(minWidth, maxWidth);
        }

        /**
         * Returns true if the tile should be a wall tile
         * @param y
         * @param x
         * @returns {boolean}
         */
        function isWallTile(y, x) {
            return isFirstRow(y) || isFirstCol(x) || isLastRow(y) || isLastCol(x);
        }

        /**
         * Returns true if the y coordinate is in the first row
         * @param y
         * @returns {boolean}
         */
        function isFirstRow (y) {
            return y === 0;
        }

        /**
         * Returns true if the y coordinate is in the last row
         * @param y
         * @returns {boolean}
         */
        function isLastRow (y) {
            return y === room.height - 1;
        }

        /**
         * Returns true if the x coordinate is in the first column
         * @param x
         * @returns {boolean}
         */
        function isFirstCol (x) {
            return x === 0;
        }

        /**
         * Returns true if the x coordinate is in the last column
         * @param x
         * @returns {boolean}
         */
        function isLastCol (x) {
            return x === room.width - 1;
        }

        /**
         * Builds the tiles for the room
         */
        function buildTiles () {
            for (var i = 0; i < room.height; i++) {
                room.tiles[i] = [];
                for (var j = 0; j < room.width; j++) {
                    if (isWallTile(i,j)) {
                        room.tiles[i][j] = new Tile(TileTypes.Wall);
                    } else {
                        room.tiles[i][j] = new Tile(TileTypes.Floor);
                    }
                }
            }
        }

        constructor();
    };
    return Room;
});
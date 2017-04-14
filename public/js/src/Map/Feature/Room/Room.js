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
    var count = 0;
    /**
     * A very basic square room
     * @constructor
     * @alias module: Room
     */
    var Room = function (location) {
        var room = this;
        room.id = count++;
        room.height = 0;
        room.width = 0;

        room.tiles = [];
        room.doors = [];

        room.location = location;

        /**
         * Max and Min dimensions a room can have
         * @private
         * @type {number}
         */
        var minHeight = 3;
        var minWidth = 3;
        var maxHeight = 10;
        var maxWidth = 10;

        /**
         * Max and Min number of doors a room can have
         * @private
         * @type {number}
         */
        var minDoors = 2;
        var maxDoors = 2;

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
            setDoors();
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

        function globalizeLocation (i, j) {
            return {
                x: j + location.x,
                y: i + location.y
            }
        }

        function deGlobalizeLocation (tileLocation) {
            return {
                x: tileLocation.x - room.location.x,
                y: tileLocation.y - room.location.y
            };
        }

        /**
         * Builds the tiles for the room
         */
        function buildTiles () {
            for (var i = 0; i < room.height; i++) {
                room.tiles[i] = [];
                for (var j = 0; j < room.width; j++) {

                    var globalLocation = globalizeLocation(i, j);
                    if (isWallTile(i,j)) {
                        room.tiles[i][j] = new Tile(TileTypes.Wall, globalLocation.y, globalLocation.x);
                    } else {
                        room.tiles[i][j] = new Tile(TileTypes.Floor, globalLocation.y, globalLocation.x);
                    }
                }
            }
        }

        /**
         * Collects all edge tiles in a room in an array
         * @returns {Array}
         */
        function gatherEdgeTiles () {
            var edgeTiles = [];
            for (var i = 0; i < room.height; i++) {
                for (var j = 0; j < room.width; j++) {
                    if(isWallTile(i,j)) {
                        edgeTiles.push(room.tiles[i][j]);
                    }
                }
            }
            return edgeTiles;
        }

        function isCornerTile (tile) {
            var location = deGlobalizeLocation(tile.location);
            var x = location.x;
            var y = location.y;
            var maxX = room.tiles[0].length-1;
            var maxY = room.tiles.length-1;

            console.log(x,y);

            var topLeftCorner = (x === 0 && y === 0);
            var topRightCorner = (x === maxX && y === 0);
            var bottomLeftCorner = (x === 0 && y === maxY);
            var bottomRightCorner = (x === maxX && y === maxY);

            console.log(topLeftCorner, topRightCorner, bottomLeftCorner, bottomRightCorner);

            return topLeftCorner || topRightCorner || bottomLeftCorner || bottomRightCorner;
        }

        /**
         * Picks a random number of doors and places them in the walls
         */
        function setDoors () {
            var numDoors = Utilities.generateRandomNumber(minDoors, maxDoors);
            var edgeTiles = gatherEdgeTiles();
            var index;

            for (var i = 0; i < numDoors; i++) {
                index = Utilities.generateRandomNumber(0, edgeTiles.length-1);
                if(index < edgeTiles.length && !isCornerTile(edgeTiles[index])) {
                    edgeTiles[index].type = TileTypes.DoorClosed;
                    room.doors.push(edgeTiles[index]);
                    edgeTiles.splice(index, 1);
                } else {
                    i--;
                }
            }
        }

        function doorFilter (tile) {
            return tile.type === TileTypes.DoorClosed;
        }

        constructor();
    };
    return Room;
});

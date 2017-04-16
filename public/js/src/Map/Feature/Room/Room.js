/**
 * @module Room
 */

define([
    'Door',
    'Tile',
    'TileTypes',
    'Utilities'
], function (
    Door,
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
        var minHeight = 5;
        var minWidth = 10;
        var maxHeight = 5;
        var maxWidth = 10;

        /**
         * Max and Min number of doors a room can have
         * @private
         * @type {number}
         */
        var minDoors = 1;
        var maxDoors = 1;

        /**
         * Prints a Room
         */
        this.printRoom = function () {
            var row;
            for (var i = 0; i < room.height; i++) {
                row = '';
                for (var j = 0; j < room.width; j++) {
                    row += room.tiles[i][j].getSymbol() + ' ';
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
        function isPerimeter(y, x) {
            return y === 0 || x === 0 || y === room.height - 1 || x === room.width-1;
        }

        function isInnerPerimeter(y, x) {
            var notOutsideX = (x > 0 && x < room.width - 1);
            var notOutsideY = (y > 0 && y < room.height - 1);

            var firstRow = (y === 1 && notOutsideX);
            var lastRow = (y === room.height - 2 && notOutsideX);
            var firstCol = (x === 1 && notOutsideY);
            var lastCol = (x === room.width - 2 && notOutsideY);

            return firstRow || lastRow || firstCol || lastCol;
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
                    if(isPerimeter(i,j)) {
                        room.tiles[i][j] = new Tile(TileTypes.Blank, globalLocation.y, globalLocation.x);
                    }
                    else if (isInnerPerimeter(i,j)) {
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
        function gatherWallTiles () {
            var edgeTiles = [];
            for (var i = 0; i < room.height; i++) {
                for (var j = 0; j < room.width; j++) {
                    if(isInnerPerimeter(i,j)) {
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
            var maxX = room.tiles[0].length-2;
            var maxY = room.tiles.length-2;

            var topLeftCorner = (x === 1 && y === 1);
            var topRightCorner = (x === maxX && y === 1);
            var bottomLeftCorner = (x === 1 && y === maxY);
            var bottomRightCorner = (x === maxX && y === maxY);

            return topLeftCorner || topRightCorner || bottomLeftCorner || bottomRightCorner;
        }

        function isDoorAdjacent (tile) {
            var adjacentLocations = tile.getAdjacentTiles();
            var thisLocation;
            var thisTile;

            for (var location in adjacentLocations) {
                thisLocation = deGlobalizeLocation(adjacentLocations[location]);
                thisTile = room.tiles[thisLocation.y][thisLocation.x];
                if (thisTile && thisTile.getType() === TileTypes.DoorClosed) {
                    return true;
                }
            }
            return false;
        }

        function replaceRoomTile (oldTile, newTile) {
            var location = deGlobalizeLocation(oldTile.location);
            room.tiles[location.y][location.x] = newTile;
        }

        /**
         * Picks a random number of doors and places them in the walls
         */
        function setDoors () {
            var numDoors = Utilities.generateRandomNumber(minDoors, maxDoors);
            var edgeTiles = gatherWallTiles();
            var index;

            for (var i = 0; i < numDoors; i++) {
                index = Utilities.generateRandomNumber(0, edgeTiles.length-1);
                var thisTile = edgeTiles[index];
                if(index < edgeTiles.length && !isCornerTile(thisTile) && !isDoorAdjacent(thisTile)) {
                    var door = new Door(thisTile.location.y, thisTile.location.x)
                    replaceRoomTile(thisTile, door);
                    room.doors.push(door);
                    edgeTiles.splice(index, 1);
                } else {
                    i--;
                }
            }
        }

        constructor();
    };
    return Room;
});

/**
 * @module Room
 */

define([
    'Door',
    'Feature',
    'Staircase',
    'Tile',
    'TileTypes',
    'Utilities'
], function (
    Door,
    Feature,
    Staircase,
    Tile,
    TileTypes,
    Utilities
) {
    /**
     * A very basic square room
     * @alias module: Room
     * @param location
     * @param height
     * @param width
     * @constructor
     */
    var Room = function (location) {
        /**
         * Room height
         * @type {number}
         */
        this.height = 0;

        /**
         * Room width
         * @type {number}
         */
        this.width = 0;

        this.staircases = [];

        /**
         * The local tiles of the room
         * @type {Array}
         */
        this.tiles = [];

        /**
         * All the doors in the room
         * @type {Array}
         */
        this.doors = [];

        Feature.call(this, location);

        this.init();
    };

    Room.prototype = Object.create(Feature.prototype);

    /**
     * Max and Min dimensions a room can have
     * @private
     * @type {number}
     */
    var minHeight = 5;
    var minWidth = 5;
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
     * Initializes the room dimensions and builds its tiles
     */
    Room.prototype.init = function () {
        this.setDimensions();
        this.buildTiles();
        this.setDoors();
    };

    /**
     * Prints a Room
     */
    Room.prototype.printRoom = function () {
        var row;
        for (var i = 0; i < this.height; i++) {
            row = '';
            for (var j = 0; j < this.width; j++) {
                row += this.tiles[i][j].getSymbol() + ' ';
            }
            console.log(row);
        }
        console.log('');
    };

    /**
     * Sets the maximum height and width of the room
     */
    Room.prototype.setDimensions = function () {
        this.setHeight();
        this.setWidth();
    };

    /**
     * Sets the room height to be a random number between minHeight and maxHeight
     */
    Room.prototype.setHeight = function () {
        this.height = Utilities.generateRandomNumber(minHeight, maxHeight);
    };

    /**
     * Sets the room width to be a random number between minWidth and maxWidth
     */
    Room.prototype.setWidth = function () {
        this.width = Utilities.generateRandomNumber(minWidth, maxWidth);
    };

    /**
     * Builds the tiles for the room
     */
    Room.prototype.buildTiles = function () {
        for (var i = 0; i < this.height; i++) {
            this.tiles[i] = [];
            for (var j = 0; j < this.width; j++) {

                var globalLocation = this.globalizeLocation(i, j);
                if(this.isPerimeter(i,j)) {
                    this.tiles[i][j] = new Tile(TileTypes.Blank, globalLocation.y, globalLocation.x);
                }
                else if (this.isInnerPerimeter(i,j)) {
                    this.tiles[i][j] = new Tile(TileTypes.Wall, globalLocation.y, globalLocation.x);
                } else {
                    this.tiles[i][j] = new Tile(TileTypes.Floor, globalLocation.y, globalLocation.x);
                }
            }
        }
    };

    /**
     * Converts local tile location to global map tile location
     * @param i
     * @param j
     * @returns {{x: *, y: *}}
     */
    Room.prototype.globalizeLocation = function (i, j) {
        return {
            x: j + this.location.x,
            y: i + this.location.y
        }
    };

    /**
     * Converts global tile location to local room tile location
     * @param tileLocation
     * @returns {{x: number, y: number}}
     */
    Room.prototype.deGlobalizeLocation = function (tileLocation) {
        return {
            x: tileLocation.x - this.location.x,
            y: tileLocation.y - this.location.y
        };
    };

    /**
     * Returns true if the tile should be a wall tile
     * @param y
     * @param x
     * @returns {boolean}
     */
    Room.prototype.isPerimeter = function (y, x) {
        return y === 0 || x === 0 || y === this.height - 1 || x === this.width-1;
    };

    Room.prototype.isInnerPerimeter = function (y, x) {
        var notOutsideX = (x > 0 && x < this.width - 1);
        var notOutsideY = (y > 0 && y < this.height - 1);

        var firstRow = (y === 1 && notOutsideX);
        var lastRow = (y === this.height - 2 && notOutsideX);
        var firstCol = (x === 1 && notOutsideY);
        var lastCol = (x === this.width - 2 && notOutsideY);

        return firstRow || lastRow || firstCol || lastCol;
    };

    /**
     * Picks a random number of doors and places them in the walls
     */
    Room.prototype.setDoors = function () {
        var numDoors = Utilities.generateRandomNumber(minDoors, maxDoors);
        var edgeTiles = this.gatherWallTiles();
        var index;

        for (var i = 0; i < numDoors; i++) {
            index = Utilities.generateRandomNumber(0, edgeTiles.length-1);
            var thisTile = edgeTiles[index];
            if(index < edgeTiles.length && !this.isCornerTile(thisTile) && !this.isDoorAdjacent(thisTile)) {
                var door = new Door(thisTile.location.y, thisTile.location.x);
                this.replaceRoomTile(thisTile, door);
                this.doors.push(door);
                edgeTiles.splice(index, 1);
            } else {
                i--;
            }
        }
    };

    /**
     * Collects all edge tiles in a room in an array
     * @returns {Array}
     */
    Room.prototype.gatherWallTiles = function () {
        var edgeTiles = [];
        for (var i = 0; i < this.height; i++) {
            for (var j = 0; j < this.width; j++) {
                if(this.isInnerPerimeter(i,j)) {
                    edgeTiles.push(this.tiles[i][j]);
                }
            }
        }
        return edgeTiles;
    };

    Room.prototype.isCornerTile = function (tile) {
        var location = this.deGlobalizeLocation(tile.location);
        var x = location.x;
        var y = location.y;
        var maxX = this.tiles[0].length-2;
        var maxY = this.tiles.length-2;

        var topLeftCorner = (x === 1 && y === 1);
        var topRightCorner = (x === maxX && y === 1);
        var bottomLeftCorner = (x === 1 && y === maxY);
        var bottomRightCorner = (x === maxX && y === maxY);

        return topLeftCorner || topRightCorner || bottomLeftCorner || bottomRightCorner;
    };

    Room.prototype.isDoorAdjacent = function (tile) {
        var adjacentLocations = tile.getAdjacentTiles();
        var thisLocation;
        var thisTile;

        for (var location in adjacentLocations) {
            thisLocation = this.deGlobalizeLocation(adjacentLocations[location]);
            thisTile = this.tiles[thisLocation.y][thisLocation.x];
            if (thisTile && thisTile.getType() === TileTypes.DoorClosed) {
                return true;
            }
        }
        return false;
    };

    Room.prototype.replaceRoomTile = function (oldTile, newTile) {
        var location = this.deGlobalizeLocation(oldTile.location);
        this.tiles[location.y][location.x] = newTile;
    };

    function floorTileFilter (tile) {
        return tile.getType() === TileTypes.Floor;
    }

    Room.prototype.getFloorTiles = function () {
        var tiles = [];
        for (var i = 0; i < this.tiles.length; i++) {
            tiles = tiles.concat(this.tiles[i]);
        }
        return tiles.filter(floorTileFilter);
    };

    Room.prototype.getRandomFloorTile = function () {
        var floorTiles = this.getFloorTiles();
        var randomTileIndex = Utilities.generateRandomNumber(0, floorTiles.length - 1);
        return floorTiles[randomTileIndex];
    };

    Room.prototype.addUpStaircase = function () {
        var tile = this.getRandomFloorTile();
        var stair = new Staircase(TileTypes.StairsUp, tile.location.y, tile.location.x);
        this.staircases.push(stair);
        this.replaceRoomTile(tile, stair);
    };

    Room.prototype.addDownStaircase = function () {
        var tile = this.getRandomFloorTile();
        var stair = new Staircase(TileTypes.StairsDown, tile.location.y, tile.location.x);
        this.staircases.push(stair);
        this.replaceRoomTile(tile, stair);
    };

    return Room;
});

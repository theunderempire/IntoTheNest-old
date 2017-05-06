/**
 * Holds one level of the game map
 * @module GameMap
 */
define(['TileTypes'], function (TileTypes) {
    "use strict";

    /**
     * @alias module: GameMap
     * @param width {number}
     * @param height {number}
     * @param tiles {Array.Tile[]}
     * @param rooms {Room[]}
     * @constructor
     */
    var GameMap = function (width, height, tiles, rooms) {
        this.height = height;
        this.player = null;
        this.rooms = rooms;
        this.tiles = tiles;
        this.width = width;
    };

    GameMap.prototype.setPlayer = function (player) {
        this.player = player;
        player.setLocation(this.getUpStair().location);
    };

    GameMap.prototype.getUpStair = function () {
        for (var i = 0; i < this.rooms.length; i++) {
            for (var j = 0; j < this.rooms[i].staircases.length; j++) {
                if(this.rooms[i].staircases[j].type === TileTypes.StairsUp) {
                    return this.rooms[i].staircases[j];
                }
            }
        }
        return null;
    };

    GameMap.prototype.tileIsPassable = function (location) {
        var tile = this.tiles[location.y][location.x];
        if(tile.isPassable()) {
            return true;
        } else {
            return tile.type.description;
        }
    };

    GameMap.prototype.locationIsOnMap = function (location) {
        var locX = location.x;
        var locY = location.y;
        if(locY < 0 || locY >= this.height ||
            locX < 0 || locX >= this.width) {
                return false;
            }
        return true;
    };

    /**
     * Prints the game map to console
     */
    GameMap.prototype.print = function () {
        var PLAYER_SYMBOL = '!!';
        var SINGLE_SPACE = ' ';
        var DOUBLE_SPACE = '  ';

        var row;
        for(var i = -1; i < this.height; i++) {
            row = '';
            for(var j = -1; j < this.width; j++) {
                if (this.player.location.y === i && this.player.location.x === j) {
                    // The space where the Player is located
                    row += PLAYER_SYMBOL;
                } else if(i !== -1 && j !== -1) {
                    // Print Tile symbol
                    row += this.tiles[i][j].getSymbol() + SINGLE_SPACE;
                } else if (j === -1 ) {
                    // If column legend
                    // If first location, leave space
                    if(i === -1 ) {
                        row += DOUBLE_SPACE;
                    } else {
                        // Otherwise print the column number
                        row += i%10 + SINGLE_SPACE;
                    }
                } else {
                    // print row number
                    row += j%10 + SINGLE_SPACE;
                }
            }
            console.log(row);
        }
        console.log('');
    };

    return GameMap;
});
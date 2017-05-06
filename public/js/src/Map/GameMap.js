/**
 * Holds one level of the game map
 * @module GameMap
 */
define([], function () {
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
        this.width = width;
        this.height = height;
        this.tiles = tiles;
        this.rooms = rooms;
    };

    /**
     * Prints the game map to console
     */
    // GameMap.prototype.print = function () {
    //     var row;
    //     for(var i = -1; i < this.height; i++) {
    //         row = '';
    //         for(var j = -1; j < this.width; j++) {
    //             if(i !== -1 && j !== -1) {
    //                 row += this.tiles[i][j].getSymbol() + ' ';
    //             } else if (j === -1 ) {
    //                 if(i === -1 ) {
    //                     row += '  ';
    //                 } else {
    //                     row += i%10 + ' ';
    //                 }
    //             } else {
    //                 row += j%10 + ' ';
    //             }
    //         }
    //         console.log(row);
    //     }
    //     console.log('');
    // };

    return GameMap;
});
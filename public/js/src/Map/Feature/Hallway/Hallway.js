/**
 * @module Hallway
 */
define([
    'Feature',
    'Pathfinder',
    'TileFactory',
    'TileTypes'
], function (Feature, Pathfinder, TileFactory, TileTypes) {
    /**
     * @alias module: Hallway
     * @param start
     * @param end
     * @param map
     * @constructor
     */
    var Hallway = function (start, end, map) {
        this.start = start;
        this.end = end;
        this.map = map;
        this.tiles = this.getNullMap();
        this.tileFactory = new TileFactory();


        Feature.call(this, {y:0, x:0});
        this.generatePathway();
    };

    Hallway.prototype = Object.create(Feature.prototype);

    Hallway.prototype.generatePathway = function () {
        var path = new Pathfinder(this.start, this.end, this.map).findPath();
        this.setTiles(path);
    };
    
    Hallway.prototype.getNullMap = function () {
        var tiles = [];
        for (var i = 0; i < this.map.length; i++) {
            tiles[i] = [];
        }
        return tiles;
    };

    // Hallway.prototype.printHallway = function () {
    //     var row;
    //     for (var i = 0; i < this.map.length; i++) {
    //         row = '';
    //         for (var j = 0; j < this.map[0].length; j++) {
    //             if(this.tiles[i][j]) {
    //                 row += this.tiles[i][j].getSymbol() + ' ';
    //             }
    //             else {
    //                 row += '  ';
    //             }
    //         }
    //         console.log(row);
    //     }
    //     console.log('');
    // };

    Hallway.prototype.setTiles = function (path) {
        for (var pathTile in path) {
            var tile = path[pathTile];
            var location = tile.location;
            this.tiles[location.y][location.x] = this.tileFactory.getHallwayTile(location.y, location.x);
        }
    };

    return Hallway;
});
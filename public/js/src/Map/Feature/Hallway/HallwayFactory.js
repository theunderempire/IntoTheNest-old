/**
 * @module HallwayFactory
 */
define([
    'Feature',
    'Pathfinder',
    'Tile',
    'TileTypes'
], function (Feature, Pathfinder, Tile, TileTypes) {
    /**
     * @alias module: HallwayFactory
     * @param start
     * @param end
     * @param map
     * @constructor
     */
    var HallwayFactory = function (start, end, map) {
        this.start = start;
        this.end = end;
        this.map = map;
        this.tiles = this.getNullMap();

        Feature.call(this, {y:0, x:0});
        this.generatePathway();
    };

    HallwayFactory.prototype = Object.create(Feature.prototype);

    HallwayFactory.prototype.generatePathway = function () {
        var path = new Pathfinder(this.start, this.end, this.map).findPath();
        this.setTiles(path);
    };
    
    HallwayFactory.prototype.getNullMap = function () {
        var tiles = [];
        for (var i = 0; i < this.map.length; i++) {
            tiles[i] = [];
        }
        return tiles;
    };

    // HallwayFactory.prototype.printHallway = function () {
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

    HallwayFactory.prototype.setTiles = function (path) {
        for (var pathTile in path) {
            var tile = path[pathTile];
            var location = tile.location;
            this.tiles[location.y][location.x] = new Tile(TileTypes.HallwayFactory, location.y, location.x);
        }
    };

    return HallwayFactory;
});
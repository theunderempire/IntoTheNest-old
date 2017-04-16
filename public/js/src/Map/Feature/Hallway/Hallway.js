/**
 * @module Hallway
 */
define([
    'Map/Pathfinder/Pathfinder',
    'Tile',
    'TileTypes'
], function (Pathfinder, Tile, TileTypes) {
    /**
     * @alias module: Hallway
     * @param start
     * @param end
     * @param map
     * @constructor
     */
    var Hallway = function (start, end, map) {
        var hallway = this;
        hallway.start = start;
        hallway.end = end;
        hallway.location = {x: 0, y: 0};
        hallway.tiles = getNullMap();

        function constructor () {
            generatePathway();
        }

        function generatePathway () {
            var path = new Pathfinder(hallway.start, hallway.end, map).findPath();
            setTiles(path);
        }

        function getNullMap () {
            var tiles = [];
            for (var i = 0; i < map.length; i++) {
                tiles[i] = [];
            }
            return tiles;
        }

        function printHallway () {
            var row;
            for (var i = 0; i < map.length; i++) {
                row = '';
                for (var j = 0; j < map[0].length; j++) {
                    if(hallway.tiles[i][j]) {
                        row += hallway.tiles[i][j].getSymbol() + ' ';
                    }
                    else {
                        row += '  ';
                    }
                }
                console.log(row);
            }
            console.log('');
        }

        function setTiles (path) {
            for (var pathTile in path) {
                var tile = path[pathTile];
                var location = tile.location;
                hallway.tiles[location.y][location.x] = new Tile(TileTypes.Hallway, location.y, location.x);
            }
        }

        constructor();
    };
    return Hallway;
});
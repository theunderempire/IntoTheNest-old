/**
 * @module Pathfinder
 */
define([
    'PassableTileTypes',
    'Utilities',
    'VisitedMap'
], function (PassableTileTypes, Utilities, VisitedMap) {
    /**
     * @alias module: Pathfinder
     * @param start - The start tile
     * @param end - The end tile
     * @param tiles - The 2D array to perform the search on
     * @constructor
     */
    var Pathfinder = function (start, end, tiles) {

        /**
         * Dimensions of the map
         * @private
         * @type {Number}
         */
        var mapHeight = tiles.length;
        var mapWidth = tiles[0].length;

        /**
         * The queue of tiles to perform the search with
         * @private
         * @type {Array}
         */
        var queue = [];

        /**
         * The current tile to get adjacent tiles from
         * @private
         * @type {Tile}
         */
        var activeTile = null;

        /**
         * The VisitedMap for this search
         * @private
         * @type VisitedMap
         */
        var visitedMap = new VisitedMap(tiles);

        /**
         * Adds the first tile to the queue and starts the search
         * @returns {Array|boolean}
         */
        this.findPath  = function () {
            setTileVisited(start);
            addToQueue(start);

            if(breadthFirstSearch()) {
                return tracePath();
            } else {
                return false;
            }
        };

        /**
         * Sets the tile to visited, sets the tile's previous tile and adds it to the queue
         * @private
         * @param tile
         */
        function addToQueue (tile) {
            setTileVisited(tile);
            tile.previous = activeTile;
            queue.push(tile);
        }

        /**
         * Marks the tile as visited in the visitedMap
         * @private
         * @param tile
         */
        function setTileVisited (tile) {
            var x = tile.location.x;
            var y = tile.location.y;
            visitedMap[y][x] = true;
        }

        /**
         * Returns whether tile has been visited
         * @private
         * @param tile
         * @returns {boolean}
         */
        function tileHasBeenVisited (tile) {
            var x = tile.location.x;
            var y = tile.location.y;
            return visitedMap[y][x];
        }

        /**
         * Returns true if tile.type is a passable material
         * @private
         * @param tile
         * @returns {number}
         */
        function tileIsPassable (tile) {
            for( var type in PassableTileTypes ) {
                if (tile.type === PassableTileTypes[type]) {
                    return 1;
                }
            }
            return 0;
        }

        /**
         * Gets activeTile's eligible surrounding tiles and adds them to the queue
         * @private
         */
        function addTiles () {
            var eligibleTiles = getEligibleSurroundingTiles();
            var thisTile;

            for (var tile in eligibleTiles) {
                thisTile = eligibleTiles[tile];
                addToQueue(thisTile);
            }
        }

        /**
         * Returns true if the location exists
         * @private
         * @param location
         * @returns {boolean}
         */
        function locationIsOnMap (location) {
            return (location.y >= 0 && location.y < mapHeight-1) &&
            (location.x >= 0 && location.x < mapWidth-1);
        }

        /**
         * Returns true if tile at location is the end or if it is eligible to add to the queue
         * @private
         * @param location
         * @returns {boolean}
         */
        function checkTile (location) {
            var tile = tiles[location.y][location.x];
            if (isEndTile(tile)) {
                tile.previous = activeTile;
                return true;
            }
            return (tileIsPassable(tile) && !tileHasBeenVisited(tile));
        }

        /**
         * Returns true if tile is end
         * @private
         * @param tile
         * @returns {boolean}
         */
        function isEndTile (tile) {
            return (tile.location === end.location);
        }

        /**
         * Gets the active tile's adjacent tiles and returns only the eligible ones
         * @private
         * @returns {Array}
         */
        function getEligibleSurroundingTiles () {
            var walkableSurroundingTiles = [];
            var locations = activeTile.getAdjacentTiles();
            var thisLocation;

            for ( var location in locations ) {
                thisLocation = locations[location];
                if(locationIsOnMap(thisLocation) && checkTile(thisLocation)) {
                    var tile = tiles[thisLocation.y][thisLocation.x];
                    walkableSurroundingTiles.push(tile);
                }
            }
            return walkableSurroundingTiles;
        }

        /**
         * A debug method that prints the queue from front to back
         * @private
         */
        function printQueue () {
            var row = '';
            for (var tile in queue) {
                row += queue[tile].location.x + ', ' + queue[tile].location.y + '  ';
            }
            console.log(row);
        }

        /**
         * Returns an array of tiles from end to start
         * @private
         * @returns {Array}
         */
        function tracePath () {
            var currentStep = end.previous;
            var path = [];
            do {
                path.push(currentStep);
                currentStep = currentStep.previous;
            } while (currentStep !== start);

            return path;
        }

        /**
         * Performs a breadth-first search for the end
         * @private
         * @returns {Tile[]|boolean}
         */
        function breadthFirstSearch () {
            for (var count = 0; count < 50000; count++) {
                activeTile = queue.shift();
                if (activeTile) {
                    if(isEndTile(activeTile)) {
                        return tracePath();
                    }
                    addTiles();
                } else {
                    console.error('error: path not found');
                    return false;
                }
            }
        }
    };
    return Pathfinder;
});
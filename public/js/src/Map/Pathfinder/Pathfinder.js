/**
 * @module Pathfinder
 */
define([
    'Utilities',
    'VisitedMap'
], function (Utilities, VisitedMap) {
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
         * Used when the end tile is found, it gives the last visited tile to track back to
         * @private
         * @type {Tile}
         */
        var previousActiveTile = null;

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
            var startTile = tiles[start.location.y][start.location.x];
            startTile.pathLength = 0;
            addToQueue(startTile);


            if(breadthFirstSearch()) {
                var path = tracePath();
                clearTiles();
                return path;
            }
        };

        /**
         * Sets the tile to visited, sets the tile's previous tile and adds it to the queue
         * @private
         * @param tile
         */
        function addToQueue (tile) {
            setTileVisited(tile);
            if(activeTile) {
                tile.previous = activeTile;
                tile.pathLength = tile.previous.pathLength + 1;
            }
            queue.push(tile);
        }

        function clearTiles () {
            var row;
            for(var i = 0; i < mapHeight; i++) {
                row = '';
                for(var j = 0; j < mapWidth; j++) {
                    delete tiles[i][j].previous;
                    delete tiles[i][j].pathLength;
                    delete tiles[i][j].traced;
                }
            }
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
            return tile.isPassable();
        }

        /**
         * Gets activeTile's eligible surrounding tiles and adds them to the queue
         * @private
         */
        function addTiles () {
            var eligibleTiles = getEligibleSurroundingTiles(activeTile, false);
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
            return end.hasSameLocation(tile);
        }

        /**
         * Gets the active tile's adjacent tiles and returns only the eligible ones
         * @private
         * @returns {Array}
         */
        function getEligibleSurroundingTiles (tile, canBeVisited) {
            var walkableSurroundingTiles = [];
            var locations = tile.getAdjacentTiles();
            var thisLocation;
            var pushTile;

            for ( var location in locations ) {
                thisLocation = locations[location];
                if(locationIsOnMap(thisLocation) ) {
                    if(canBeVisited || (!canBeVisited && checkTile(thisLocation))) {
                        pushTile = tiles[thisLocation.y][thisLocation.x];
                        walkableSurroundingTiles.push(pushTile);
                    }
                }
            }
            return walkableSurroundingTiles;
        }

        /**
         * A debug method that prints the queue from front to back
         * @private
         */
        function printQueue () {
            printTileArray(queue, 'Q');
        }

        function printTileArray(arr, symbol) {
            for (var tile in arr) {
                console.log(arr[tile].location, arr[tile].pathLength, symbol);
            }
        }

        /**
         * Returns the Tile adjacent to tile that has the shortest path value
         * @param tile
         * @returns Array.Tile
         */
        function getShortestPathTile(tile) {
            var surroundingTiles = getEligibleSurroundingTiles(tile, true);

            surroundingTiles = surroundingTiles.filter(function (tile) {
                return (!tile.traced && tile.hasOwnProperty('pathLength'));
            });

            surroundingTiles.sort(function (a,b) {
                return a.pathLength - b.pathLength;
            });

            return surroundingTiles[0];
        }

        /**
         * Returns an array of tiles from end to start
         * @private
         * @returns {Array}
         */
        function tracePath () {
            var currentStep = tiles[end.location.y][end.location.x];
            var path = [];

            do {
                currentStep.traced = true;
                path.push(currentStep);
                currentStep = getShortestPathTile(currentStep);
            } while (!currentStep.hasSameLocation(start));

            path.shift();
            return path;
        }

        /**
         * Performs a breadth-first search for the end
         * @private
         * @returns {Tile[]|boolean}
         */
        function breadthFirstSearch () {
            for (var count = 0; count < 50000; count++) {
                previousActiveTile = activeTile;
                activeTile = queue.shift();
                if (activeTile) {
                    if(isEndTile(activeTile)) {
                        return true;
                    }
                    addTiles();
                } else {
                    return false;
                }
            }
        }
    };
    return Pathfinder;
});

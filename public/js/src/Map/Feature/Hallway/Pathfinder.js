define([
    'PassableTileTypes',
    'jquery'
], function (PassableTileTypes, jQuery) {
    var Pathfinder = function (start, end, tiles) {
        console.log('generating new path', start.location, end.location);

        var pathStart = start;
        var pathEnd = end;
        var mapTiles = cloneTiles();
        var mapHeight = tiles.length;
        var mapWidth = tiles[0].length;
        var queue = [];
        var doorPath = [];
        var activeTile;
        var previousActiveTile;

        var deepCount = 0;
        var doorFound = null;

        function findPath () {
            var startTile = mapTiles[start.location.y][start.location.x];
            startTile.visited = true;
            queue.push(startTile);
            doorPath = addNextTiles();
            return doorPath;
        }

        function cloneTiles () {
            var newTiles = jQuery.extend(true, {}, tiles);
            for (var row in newTiles) {
                for (var tile in row) {
                    newTiles[row][tile].visited = false;
                }
            }
            return newTiles;
        }

        function tileIsPassable (tile) {
            for( var type in PassableTileTypes ) {
                if (tile.type === PassableTileTypes[type]) {
                    return 1;
                }
            }
            return 0;
        }

        function tileHasBeenVisited (tile) {
            return tile.visited;
        }

        function addTiles () {
            var eligibleTiles = checkSurroundingTiles();
            queue.push.apply(queue, eligibleTiles);
        }

        function checkTile (location) {
            var tile;
            if (location.y < 0 || location.y >= mapHeight-1) {
                return 0;
            }
            if (location.x < 0 || location.x >= mapWidth-1) {
                return 0;
            }

            tile = mapTiles[location.y][location.x];
            if (tileHasBeenVisited(tile)) {
                return 0;
            }
            if (isEndDoor(tile)) {
                tile.previous = activeTile;
                doorFound = tile;
            }
            return tileIsPassable(tile);
        }

        function isEndDoor (tile) {
            return (tile.location === pathEnd.location);
        }

        function checkSurroundingTiles () {
            var walkableSurroundingTiles = [];
            var activeLocation = activeTile.location;

            var topLocation = {
                x: activeLocation.x,
                y: activeLocation.y - 1
            };

            var rightLocation = {
                x: activeLocation.x + 1,
                y: activeLocation.y
            };

            var bottomLocation = {
                 x: activeLocation.x,
                 y: activeLocation.y + 1
             };

            var leftLocation = {
                x: activeLocation.x - 1,
                y: activeLocation.y
            };

            var locations = [
                topLocation,
                rightLocation,
                bottomLocation,
                leftLocation
            ];

            for ( var location in locations ) {
                if(checkTile(locations[location])) {
                    var thisLocation = locations[location];
                    var tile = mapTiles[thisLocation.y][thisLocation.x];
                    tile.visited = true;
                    tile.previous = activeTile;
                    walkableSurroundingTiles.push(tile);
                }
            }

            return walkableSurroundingTiles;
        }

        function printQueue () {
            var row = '';
            for (var tile in queue) {
                row += queue[tile].location.x + ', ' + queue[tile].location.y + '  ';
            }
            console.log(row);
        }

        function tracePath () {
            var currentStep = doorFound;
            var path = [];
            var count = 0;
            do {
                path.push(currentStep);
                currentStep = currentStep.previous;
                count++;
            } while (currentStep !== pathStart && count < 1000);

            path.shift();
            return path;
        }

        function addNextTiles () {
            if(deepCount > 50000) {
                return deepCount;
            }
            if(activeTile) {
                previousActiveTile = activeTile;
            }
            activeTile = queue.shift();
            if (activeTile) {
                if(doorFound) {
                    console.log(doorFound.location);
                    return tracePath();
                }
                addTiles();
                deepCount++;
                return addNextTiles();
            } else {
                return false;
            }
        }

        return findPath();
    };
    return Pathfinder;
});
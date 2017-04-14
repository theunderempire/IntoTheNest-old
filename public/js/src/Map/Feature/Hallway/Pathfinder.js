define([
    'PassableTileTypes',
    'Utilities'
], function (PassableTileTypes, Utilities) {
    var Pathfinder = function (start, end, tiles) {
        console.log('generating new path', start.location, end.location);

        var pathStart = start;
        var pathEnd = end;
        var mapTiles = tiles;
        var mapHeight = mapTiles.length;
        var mapWidth = mapTiles[0].length;
        var queue = [];
        var doorPath = [];
        var activeTile;
        var previousActiveTile;
        var visitedMap = getVisitedMap();

        var deepCount = 0;
        var doorFound = null;

        function findPath () {
            var startTile = mapTiles[start.location.y][start.location.x];
            setTileVisited(startTile);
            queue.push(startTile);
            doorPath = addNextTiles();
            return doorPath;
        }

        function setTileVisited (tile) {
            var x = tile.location.x;
            var y = tile.location.y;
            visitedMap[y][x] = true;
        }

        function tileHasBeenVisited (tile) {
            var x = tile.location.x;
            var y = tile.location.y;
            return visitedMap[y][x];
        }

        function tileIsPassable (tile) {
            for( var type in PassableTileTypes ) {
                if (tile.type === PassableTileTypes[type]) {
                    return 1;
                }
            }
            return 0;
        }

        function getVisitedMap() {
            var vMap = [];
            for (var i = 0; i < mapTiles.length; i++) {
                vMap [i] = [];
                for (var j = 0; j < mapTiles[0].length; j++) {
                    vMap[i][j] = false;
                }
            }
            return vMap;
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
            var passable = tileIsPassable(tile);
            return passable;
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
                    setTileVisited(tile);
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
            } while (currentStep !== pathStart && count < 50000);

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
                    console.log('DOOR FOUND: ', doorFound.location);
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
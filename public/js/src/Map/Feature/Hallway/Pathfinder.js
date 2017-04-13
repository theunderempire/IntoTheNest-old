define([
    'PassableTileTypes',
    'jquery'
], function (PassableTileTypes, jQuery) {
    var Pathfinder = function (start, end, tiles) {
        console.log('generating new path', start.location, end.location);

        var pathStart = start;
        var pathEnd = end;
        var mapTiles = cloneTiles();
        var mapHeight = mapTiles.length;
        var mapWidth = mapTiles[0].length;
        var queue = [];
        var activeTile;

        function startPathfinding () {
            var startTile = mapTiles[start.location.y][start.location.x];
            startTile.visited = true;
            queue.push(startTile);
            console.log(addNextTiles());
        }

        function tileIsEndDoor () {
            return activeTile.location === pathEnd.location;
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
                    return true;
                }
            }
            return false;
        }

        function addTiles () {
            var eligibleTiles = checkSurroundingTiles();
            queue.push.apply(queue, eligibleTiles);
            console.log(eligibleTiles, queue);
        }

        function checkTile (location) {
            if (location.y < 0 || location.y >= mapHeight-1) {
                return false;
            }
            if (location.x < 0 || location.x >= mapWidth-1) {
                return false;
            }

            return tileIsPassable(mapTiles[location.y][location.x]);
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
                    walkableSurroundingTiles.push()
                }
            }

            return walkableSurroundingTiles;
        }

        function addNextTiles () {
            activeTile = queue.shift();
            console.log(activeTile);
            if (tileIsEndDoor()) {
                return true;
            }

            addTiles();
            //addNextTiles();
        }

        startPathfinding();
    };
    return Pathfinder;
});
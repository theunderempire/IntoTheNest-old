define(['MapGenerator','Pathfinder', 'Tile', 'TileTypes'], function (MapGenerator, Pathfinder, Tile, TileTypes) {
    describe('Pathfinder ', function () {
        it('should find shortest paths from [0, 0] ', function () {
            testPath({x:0, y:0}, {x:10, y: 0}, 9);
            testPath({x:0, y:0}, {x:0, y: 10}, 9);
            testPath({x:0, y:0}, {x:10, y: 10}, 19);
        });

        it('should find shortest paths from [0, 10] ', function () {
            testPath({x:0, y:10}, {x:10, y: 0}, 19);
            testPath({x:0, y:10}, {x:0, y: 0}, 9);
            testPath({x:0, y:10}, {x:10, y: 10}, 9);
        });

        it('should find shortest paths from [10, 0] ', function () {
            testPath({x:10, y:0}, {x:0, y: 0}, 9);
            testPath({x:10, y:0}, {x:0, y: 10}, 19);
            testPath({x:10, y:0}, {x:10, y: 10}, 9);
        });

        it('should find shortest paths from [10, 10] ', function () {
            testPath({x:10, y:10}, {x:0, y: 0}, 19);
            testPath({x:10, y:10}, {x:0, y: 10}, 9);
            testPath({x:10, y:10}, {x:10, y: 0}, 9);
        });

        function testPath (startLocation, endLocation, length) {
            var generator = new MapGenerator(24, 25);
            var blankMap = generator.getBlankMap();
            var startTile = new Tile(TileTypes.Floor, startLocation.y, startLocation.x);
            var endTile = new Tile(TileTypes.Floor, endLocation.y, endLocation.x);

            var pathFinder = new Pathfinder(startTile, endTile, blankMap.tiles);
            var path = pathFinder.findPath();
            unitjs.assert(path.length === length);
        }
    });
});

define(['MapGenerator','Pathfinder', 'Tile', 'TileTypes'], function (MapGenerator, Pathfinder, Tile, TileTypes) {
    describe('Checks pathfinder path', function () {
        it('should find shortest path ', function () {

            // testPath({x:0, y:0}, {x:10, y: 0}, 8);
            testPath({x:0, y:0}, {x:0, y: 10}, 8);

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
});

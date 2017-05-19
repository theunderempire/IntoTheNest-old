define(['MapFactory','Pathfinder', 'TileFactory', 'TileTypes'], function (MapFactory, Pathfinder, TileFactory, TileTypes) {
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

        it('should find a path through the wall ', function () {
			var map = generateTestMap();
			map.tiles[Math.floor(map.height/2)][2].setType(TileTypes.Blank);
			var path = testWallMap(map);
            unitjs.assert(path);
        });
		
		it('should fail ', function () {
			var map = generateTestMap();
			var path = testWallMap(map);
			unitjs.assert(!path);
		});

		function testWallMap(map) {
            var startTile = map.tiles[23][22];
            var endTile = map.tiles[1][21];
            var pathFinder = new Pathfinder(startTile, endTile, map.tiles);
            return pathFinder.findPath();
		}
		
        function testPath (startLocation, endLocation, length) {
		    var tileFactory = new TileFactory();
            var generator = new MapFactory(24, 25);
            var blankMap = generator.getBlankMap();
            var startTile = tileFactory.getFloorTile(startLocation.y, startLocation.x);
            var endTile = new tileFactory.getFloorTile(endLocation.y, endLocation.x);

            var pathFinder = new Pathfinder(startTile, endTile, blankMap.tiles);
            var path = pathFinder.findPath();
            unitjs.assert(path.length === length);
        }

        function generateTestMap() {
            var width = 25;
            var height = 25;
            var testMap = new MapFactory(height, width).getBlankMap();
            var wallHeight = Math.floor(height/2);

            for(var i = 0; i < width; i++) {
                testMap.tiles[wallHeight][i].setType(TileTypes.Wall);
            }
            return testMap;
        }
    });
});

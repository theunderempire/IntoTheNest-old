define([
    'Door',
    'GameMap',
    'MapGenerator',
    'Player',
    'PlayerCommandDelegator',
    'Tile',
    'TileTypes'
], function (
    Door,
    GameMap,
    MapGenerator,
    Player,
    PlayerCommandDelegator,
    Tile,
    TileTypes
) {
    describe('Player blank map', function () {
        var gen = new MapGenerator(2,2);
        var testMap = gen.getBlankMap();
        var player = new Player();
        var delegator = new PlayerCommandDelegator(player);

        player.setMap(testMap);
        testMap.setPlayer(player);

        it('should be unable to move up ', function () {
            unitjs.assert(!delegator.north(["w"]));
        });

        it('should be unable to move left ', function () {
            unitjs.assert(!delegator.west(["a"]));
        });

        it('should be able to move down ', function () {
            unitjs.assert(delegator.south(["s"]));
        });

        it('should be able to move right ', function () {
            unitjs.assert(delegator.east(["d"]));
        });

        it('should be unable to move down ', function () {
            unitjs.assert(!delegator.south(["s"]));
        });

        it('should be unable to move right ', function () {
            unitjs.assert(!delegator.east(["d"]));
        });

        it('should be able to move up ', function () {
            unitjs.assert(delegator.north(["w"]));
        });

        it('should be able to move left ', function () {
            unitjs.assert(delegator.west(["a"]));
        });
    });

    describe('Player wall map', function () {
        var gen = new MapGenerator(3,3);
        var testMap = gen.getBlankMap();
        var player = new Player();
        var delegator = new PlayerCommandDelegator(player);

        player.setMap(testMap);
        testMap.setPlayer(player);

        for (var i = 0; i < 3; i++) {
            for (var j = 0; j < 3; j++) {
                testMap.tiles[i][j].setType(TileTypes.Wall);
            }
        }

        testMap.tiles[1][1].setType(TileTypes.Floor);
        player.setLocation({x: 1, y: 1});

        it('should be unable to move in any direction ', function () {
            unitjs.assert(!delegator.north(["w"]));
            unitjs.assert(!delegator.east(["d"]));
            unitjs.assert(!delegator.south(["s"]));
            unitjs.assert(!delegator.west(["a"]));
        });
    });

    describe('Player open doors', function () {
        var door0 = new Door(0,0);
        var door1 = new Door(0,2);
        var door2 = new Door(0, 5);
        var door3 = new Door(0, 8);
        var testTiles = [
            [
                door0,
                new Tile(TileTypes.Blank, 0, 1),
                door1,
                new Tile(TileTypes.Blank, 0, 3),
                new Tile(TileTypes.Blank, 0, 4),
                door2,
                new Tile(TileTypes.Blank, 0, 6),
                new Tile(TileTypes.Blank, 0, 7),
                door3
            ]
        ];
        var testMap = new GameMap(testTiles[0].length, testTiles.length, testTiles, []);
        var player = new Player();
        var delegator = new PlayerCommandDelegator(player);
        testMap.setPlayer(player);
        player.setMap(testMap);
        player.setLocation({x:1,y:0});

        it('should be unable to open the first door because there are multiple options', function () {
            unitjs.assert(!delegator.open(['o']));
        });

        it('should be able to open the door to the east', function () {
            unitjs.assert(delegator.open(['o', 'e']));
        });

        it('should fail because there is nothing to open', function () {
            delegator.east('d');
            unitjs.assert(!delegator.open(['open']));
        });

        it('should be unable to open the already-opened door', function () {
            delegator.east('d');
            unitjs.assert(!delegator.open(['o']));
            unitjs.assert(!delegator.open(['o', 'w']));
            unitjs.assert(!delegator.open(['open', 'door']));
        });

        it('should be able to open door without any additional info', function () {
            delegator.east('d');
            unitjs.assert(delegator.open(['open']));
        });

        it('should fail because there is nothing to open to the west', function () {
            delegator.east('d');
            delegator.east('d');
            delegator.east('d');
            unitjs.assert(!delegator.open(['o', 'west']));
        });

        it('should be able to open door using the \'door\' command', function () {
            unitjs.assert(delegator.open(['open','door']));
        });
    });
});

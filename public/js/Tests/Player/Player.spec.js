define([
    'GameMap',
    'MapFactory',
    'Player',
    'PlayerCommandDelegator',
    'TileFactory',
    'TileTypes'
], function (
    GameMap,
    MapFactory,
    Player,
    PlayerCommandDelegator,
    TileFactory,
    TileTypes
) {
    describe('Player blank map', function () {
        var gen = new MapFactory(2,2);
        var testMap = gen.getBlankMap();
        var player = new Player();
        var delegator = new PlayerCommandDelegator(player);

        player.setMap(testMap);
        testMap.setPlayer(player);

        it('should be unable to move up ', function () {
            unitjs.assert(!delegator.north(["w", 'n']));
        });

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
        var gen = new MapFactory(3,3);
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
        var tileFactory = new TileFactory();

        var testTiles = [
            [
                tileFactory.getChestTile(0,0),
                tileFactory.getBlankTile(0,1),
                tileFactory.getChestTile(0,2),
                tileFactory.getBlankTile(0,3),
                tileFactory.getBlankTile(0,4),
                tileFactory.getBlankTile(0,5),
                tileFactory.getDoorTile(0,6),
                tileFactory.getBlankTile(0,7),
                tileFactory.getBlankTile(0,8),
                tileFactory.getDoorTile(0,9)
            ]
        ];
        var testMap = new GameMap(testTiles[0].length, testTiles.length, testTiles, [], []);
        var player = new Player();
        var delegator = new PlayerCommandDelegator(player);
        testMap.setPlayer(player);
        player.setMap(testMap);
        player.setLocation({x:1,y:0});

        it('should be unable to open the first door because there are multiple options', function () {
            unitjs.assert(!delegator.open(['o']));
            unitjs.assert(!delegator.open(['o', 'chest']));
        });

        it('should be able to open the chest to the west', function () {
            unitjs.assert(delegator.open(['o', 'chest', 'west']));
        });

        it('should be able to close the chest to the west', function () {
            unitjs.assert(delegator.close(['close', 'chest', 'west']));
        });

        it('should be able to open the chest', function () {
            unitjs.assert(delegator.open(['open', 'chest', 'east']));
        });

        it('should fail because there is nothing to open', function () {
            delegator.east('d');
            unitjs.assert(!delegator.open(['open']));
            unitjs.assert(!delegator.open(['open', 'door']));
            unitjs.assert(!delegator.open(['open', 'chest']));
        });

        it('should be unable to open the already-opened chest', function () {
            delegator.east('d');
            unitjs.assert(!delegator.open(['o']));
            unitjs.assert(!delegator.open(['o', 'w']));
            unitjs.assert(!delegator.open(['open', 'chest']));
        });

        it('should fail because there is no chest to open', function () {
            delegator.east('d');
            delegator.east('d');
            unitjs.assert(!delegator.open(['o', 'chest']));
        });

        it('should be able to open door without any additional info', function () {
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

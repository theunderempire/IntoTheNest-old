define([
    'MapGenerator',
    'Player',
    'PlayerCommandDelegator',
    'TileTypes'
], function (
    MapGenerator,
    Player,
    PlayerCommandDelegator,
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
            unitjs.assert(!delegator.up(["w"]));
        });

        it('should be unable to move left ', function () {
            unitjs.assert(!delegator.left(["a"]));
        });

        it('should be able to move down ', function () {
            unitjs.assert(delegator.down(["s"]));
        });

        it('should be able to move right ', function () {
            unitjs.assert(delegator.right(["d"]));
        });

        it('should be unable to move down ', function () {
            unitjs.assert(!delegator.down(["s"]));
        });

        it('should be unable to move right ', function () {
            unitjs.assert(!delegator.right(["d"]));
        });

        it('should be able to move up ', function () {
            unitjs.assert(delegator.up(["w"]));
        });

        it('should be able to move left ', function () {
            unitjs.assert(delegator.left(["a"]));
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
            unitjs.assert(!delegator.up(["w"]));
            unitjs.assert(!delegator.right(["d"]));
            unitjs.assert(!delegator.down(["s"]));
            unitjs.assert(!delegator.left(["a"]));
        });
    });
});

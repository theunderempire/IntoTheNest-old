define(['GameDungeon', 'GameMap', 'Player', 'PlayerCommandDelegator', 'TileFactory'], function (GameDungeon, GameMap, Player, PlayerCommandDelegator, TileFactory) {
    describe('Game Dungeon', function () {
        var tileFactory = new TileFactory();
        var player = new Player();
        var dungeon = new GameDungeon(player);
        var delegator = new PlayerCommandDelegator(player);

        it('should create a new map', function () {
            unitjs.assert(dungeon.maps.length === 1);
        });

        it('should not allow the player to go up, but allow him to go down', function () {
            var stair1 = tileFactory.getUpStair(0,0);
            var stair2 = tileFactory.getDownStair(0,1);
            var stairs = [stair1, stair2];
            var tiles = [
                stairs,
                [tileFactory.getBlankTile(1,0), tileFactory.getBlankTile(1,1)]
            ];

            var map = new GameMap(2, 1, tiles, [], stairs);
            dungeon.maps[0] = map;
            dungeon.updatePlayerLocation();

            delegator.south(['s']);
            unitjs.assert(!delegator.north(['w']));
            unitjs.assert(dungeon.curMapIndex === 0);

            delegator.east(['d']);
            unitjs.assert(dungeon.curMapIndex === 1);
        });
    });
});

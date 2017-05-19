define(['MapFactory', 'Player'], function (MapFactory, Player) {
    describe('Map Factory', function () {
        for(var i = 2; i < 10; i++) {
            factoryTest(i);
        }

        function factoryTest(numRooms) {
            it('should generate a GameMap with ' + numRooms + ' rooms ', function () {
                var mapFactory = new MapFactory(50,20);
                var map = mapFactory.getRandomMap(numRooms);
				map.setPlayer(new Player());
                unitjs.assert(map.rooms.length === numRooms);
            });
        }
    });
});
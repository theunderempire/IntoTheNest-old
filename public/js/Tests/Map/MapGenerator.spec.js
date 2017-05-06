define(['MapGenerator'], function (MapGenerator) {
    describe('Map Generator', function () {
        for(var i = 2; i < 10; i++) {
            generatorTest(i);
        }

        function generatorTest(numRooms) {
            it('should generate a GameMap with ' + numRooms + ' rooms ', function () {
                var gen = new MapGenerator(50,20);
                var map = gen.getRandomMap(numRooms);
                unitjs.assert(map.rooms.length === numRooms);
                map.print();
            });
        }
    });
});
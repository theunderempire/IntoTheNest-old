define(['Room'], function (Room) {
    describe('Room', function () {
        var roomLocation = {x: 0, y: 0};
        var room = new Room(roomLocation);

        it('should generate a well-formed room', function () {
            var minHeight = 6;
            var minWidth = 6;
            var maxHeight = 10;
            var maxWidth = 10;

            unitjs.assert(room.width >= minWidth && room.width <= maxWidth);
            unitjs.assert(room.height >= minHeight && room.height <= maxHeight);


        });
    });
});

define(['Room', 'TileTypes'], function (Room, TileTypes) {
    describe('Room', function () {
        var roomLocation = {x: 5, y: 4};
        var room = new Room(roomLocation);

        it('should generate a well-formed room', function () {
            var minHeight = 6;
            var minWidth = 6;
            var maxHeight = 10;
            var maxWidth = 10;
            var minDoors = 1;
            var maxDoors = 3;

            // Dimensions
            unitjs.assert(room.width >= minWidth && room.width <= maxWidth);
            unitjs.assert(room.height >= minHeight && room.height <= maxHeight);
            // Doors
            unitjs.assert(room.doors.length >= minDoors && room.doors.length <= maxDoors);
            // Stairs
            unitjs.assert(!room.stairs);
        });

        it('should globalize/de-globalize locations correctly', function () {
            var globalLocation = room.globalizeLocation(2, 1);
            unitjs.assert(globalLocation.y === roomLocation.y + 2);
            unitjs.assert(globalLocation.x === roomLocation.x + 1);
            var localLocation = room.deGlobalizeLocation(globalLocation);
            unitjs.assert(localLocation.y === 2);
            unitjs.assert(localLocation.x === 1);
        });

        it('should correctly identify outer-perimeter and non-outer-perimeter locations', function () {
            // Pass
            unitjs.assert(room.isOuterPerimeter(0,100));
            unitjs.assert(room.isOuterPerimeter(100,0));
            unitjs.assert(room.isOuterPerimeter(room.height-1,0));
            unitjs.assert(room.isOuterPerimeter(0,room.width-1));
            // Fail
            unitjs.assert(!room.isOuterPerimeter(1,100));
            unitjs.assert(!room.isOuterPerimeter(100,1));
        });

        it('should correctly identify inner-perimeter and non-inner-perimeter locations', function () {
            // Pass
            unitjs.assert(room.isInnerPerimeter(1, room.width-2));
            unitjs.assert(room.isInnerPerimeter(1,1));
            unitjs.assert(room.isInnerPerimeter(room.height-2,1));
            unitjs.assert(room.isInnerPerimeter(room.height-2,room.width-2));
            // Fail
            unitjs.assert(!room.isInnerPerimeter(0, room.width-2));
            unitjs.assert(!room.isInnerPerimeter(1,0));
            unitjs.assert(!room.isInnerPerimeter(room.height-1,1));
            unitjs.assert(!room.isInnerPerimeter(room.height-2,room.width-1));
        });

        it('should return all wall tiles', function () {
            var wallTiles = room.gatherWallTiles();
            var wallTileCount = ((((room.width-2) * 2) + ((room.height-2) * 2)) - 4);
            unitjs.assert(wallTiles.length === wallTileCount);

            var doorCount = 0;
            var wallCount = 0;
            for (var i = 0; i < wallTiles.length; i++)  {
                if (wallTiles[i].getType() === TileTypes.Wall) {
                    wallCount++;
                } else if (wallTiles[i].getType() === TileTypes.DoorClosed) {
                    doorCount++;
                }
            }

            unitjs.assert(doorCount === room.doors.length);
            unitjs.assert(wallCount === wallTileCount - doorCount);
        });
    });
});

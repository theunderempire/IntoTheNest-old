/**
 * @module MapGenerator
 */
define(
    [
        'Hallway',
        'Room',
        'Tile',
        'TileTypes',
        'Utilities'
    ],
    function (Hallway, Room, Tile, TileTypes, Utilities) {
    /**
     * @alias module:Map
     * @constructor
     */
    var Map = function () {
        var map;
        var maxHeight = 25;
        var maxWidth = 25;
        var numberOfRooms = 5;

        var minX = 1;
        var minY = 1;
        var maxX = maxWidth - 1;
        var maxY = maxHeight - 1;

        var rooms = [];

        this.getRandomMap = function () {
            var map = getNullMap();
            generateRooms();
            generateHallways();
        };

        this.printMap = function () {
            var row;
            for(var i = 0; i < maxHeight; i++) {
                row = '';
                for(var j = 0; j < maxWidth; j++) {
                    row += map[i][j].type + ' ';
                }
                console.log(row);
            }
        };

        function getNullMap () {
            var newMap = [];

            for (var i = 0; i < maxHeight; i++) {
                newMap[i] = [];
                for (var j = 0; j < maxWidth; j++) {
                    newMap[i][j] = new Tile(TileTypes.Blank, i, j);
                }
            }
            map = newMap;
        }

        function generateRandomPointOnMap () {
            var x = Utilities.generateRandomNumber(minX, maxX);
            var y = Utilities.generateRandomNumber(minY, maxY);
            return {x: x, y: y};
        }

        function roomFitsInLocation (room, location) {
            if (fitsOnMap(room, location)) {
                return !isOverlappingRoom(room, location);
            }
            else {
                return false;
            }
        }

        function fitsOnMap (room, location) {
            return (((room.width + location.x) < maxX) && ((room.height + location.y) < maxY));
        }

        function generateRooms () {
            for (var i = 0; i < numberOfRooms; i++) {
                var count = 0;
                var room;
                var location;
                do {
                    location = generateRandomPointOnMap();
                    room = new Room(location);
                    count++;
                }
                while(!roomFitsInLocation(room, location) && count < 1000);

                if( count < 5000 ) {
                    rooms.push(room);
                    placeRoomInLocation(room, location);
                }
            }
        }

        function isOverlappingTile (tileType) {
            return (tileType === TileTypes.Floor || tileType === TileTypes.Wall);
        }

        function isOverlappingRoom (room, location) {
            var tiles = room.tiles;

            for (var i = 0; i < tiles.length; i++) {
                var yPosition = location.y + i;
                for (var j = 0; j < tiles[i].length; j++) {
                    var xPosition = location.x + j;
                    if(isOverlappingTile(map[yPosition][xPosition].type)) {
                        return true;
                    }
                }
            }
            return false;
        }

        function placeRoomInLocation (room, location) {
            var tiles = room.tiles;

            for (var i = 0; i < tiles.length; i++) {
                var yPosition = location.y + i;
                for (var j = 0; j < tiles[i].length; j++) {
                    var xPosition = location.x + j;
                    map[yPosition][xPosition] = tiles[i][j];
                }
            }
        }

        function getAllDoors () {
            var allDoors = [];

            for (var i = 0; i < rooms.length; i++) {
                allDoors.push.apply(allDoors, rooms[i].doors);
            }
            return allDoors;
        }

        function filterThisRoom (thisRoom) {
            return function (room) {
                return room !== thisRoom;
            }
        }

        function filterTheseDoors (theseDoors) {
            return function (door) {
                for (var thisDoor in theseDoors) {
                    if (theseDoors[thisDoor] === door) {
                        return false;
                    }
                }
                return true;
            }
        }

        /**
         * Will connect every door in a room to another door in another room
         */
        function generateHallways () {
            var theseDoors;
            var otherDoors;
            var thisRoom;
            var allDoors = getAllDoors();

            for (var i = 0; i < rooms.length; i++) {
                thisRoom = rooms[i];

                theseDoors = thisRoom.doors;
                otherDoors = allDoors.filter(filterTheseDoors(theseDoors));

                for (var j = 0; j < theseDoors.length; j++) {
                    var endDoor = otherDoors[Utilities.generateRandomNumber(0, otherDoors.length-1)];
                    var hallway = new Hallway(theseDoors[j], endDoor, map);
                }
            }
        }
    };

    return Map;
});
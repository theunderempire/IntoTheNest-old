/**
 * @module MapGenerator
 */
define(
    [
        'GameMap',
        'Hallway',
        'Room',
        'Staircase',
        'Tile',
        'TileTypes',
        'Utilities'
    ],
    function (GameMap, Hallway, Room, Staircase, Tile, TileTypes, Utilities) {
    /**
     * @alias module:Map
     * @constructor
     */
    var MapGenerator = function (_height, _width) {
        var map;
        var height = _height;
        var width = _width;
        var numberOfRooms = 5;

        var minX = 1;
        var minY = 1;
        var maxX = width - 1;
        var maxY = height - 1;

        var rooms = [];

        this.getRandomMap = function () {
            getBlankMap();
            generateRooms();
            placeStairs();
            generateHallways();
            updateBlankTiles();
            return createMap();
        };

        function createMap () {
            return new GameMap(height, width, map, rooms);
        }

        function getBlankMap () {
            var newMap = [];

            for (var i = 0; i < height; i++) {
                newMap[i] = [];
                for (var j = 0; j < width; j++) {
                    newMap[i][j] = new Tile(TileTypes.Blank, i, j);
                }
            }
            map = newMap;
        }

        this.getBlankMap = function () {
            getBlankMap();
            return new GameMap(width, height, map, 0);
        };

        function updateBlankTiles () {
            for (var i = 0; i < height; i ++) {
                for (var j = 0; j < width; j++) {
                    if( map[i][j].getType() === TileTypes.Blank ) {
                        map[i][j].setType(TileTypes.NaturalWall);
                    }
                }
            }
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
                var room;
                var location;
                do {
                    location = generateRandomPointOnMap();
                    room = new Room(location);
                }
                while(!roomFitsInLocation(room, location));

                rooms.push(room);
                placeFeature(room);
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
                    if(isOverlappingTile(map[yPosition][xPosition].getType())) {
                        return true;
                    }
                }
            }
            return false;
        }

        function placeFeature (feature) {
            var tiles = feature.tiles;
            var location = feature.location;

            for (var i = 0; i < tiles.length; i++) {
                var yPosition = location.y + i;
                for (var j = 0; j < tiles[i].length; j++) {
                    var xPosition = location.x + j;
                    if (feature.tiles[i][j]) {
                        map[yPosition][xPosition] = tiles[i][j];
                    }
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

            // For each room
            for (var i = 0; i < rooms.length; i++) {
                thisRoom = rooms[i];
                theseDoors = thisRoom.doors;
                otherDoors = allDoors.filter(filterTheseDoors(theseDoors));

                var hallway;
                for (var j = 0; j < theseDoors.length; j++) {
                    var randomDoorIndex = Utilities.generateRandomNumber(0, otherDoors.length-1);
                    var endDoor = otherDoors[randomDoorIndex];
                    otherDoors.slice(randomDoorIndex);
                    hallway = new Hallway(theseDoors[j], endDoor, map);
                    placeFeature(hallway);
                    console.log(map);
                }
            }
        }

        function getRandomEntryFromArray (array) {
            var index = Utilities.generateRandomNumber(0, array.length-1);
            return array[index];
        }

        /**
         * Places one up stair and one down stair in a room on the map
         */
        function placeStairs () {
            var subRooms = rooms.slice(0);
            var startRoom = getRandomEntryFromArray(subRooms);
            var index = subRooms.indexOf(startRoom);
            subRooms.splice(index, 1);
            var endRoom = getRandomEntryFromArray(subRooms);
            startRoom.addUpStaircase();
            placeFeature(startRoom);
            endRoom.addDownStaircase();
            placeFeature(endRoom);
        }
    };

    return MapGenerator;
});
/**
 * @module MapGenerator
 */
define(
    [
        'GameMap',
        'HallwayFactory',
        'Room',
        'Staircase',
        'TileFactory',
        'TileTypes',
        'Utilities'
    ],
    function (GameMap, HallwayFactory, Room, Staircase, TileFactory, TileTypes, Utilities) {
		"use strict";
		
    /**
     * @alias module:Map
     * @constructor
     */
    var MapGenerator = function (height, width) {
        /**
         * The actual map that will be returned
         * @type {GameMap}
         */
        this.map = null;

        /**
         * Dimensions of the GameMap to be made
         * @type {number}
         */
        this.height = height;
        this.width = width;

        /**
         * Number of rooms the GameMap will have
         * @type {number}
         */
        this.numberOfRooms = 2;

        /**
         * An array of rooms that will be placed on the GameMap
         * @type {Array.Room}
         */
        this.rooms = [];

        /**
         * The min and max dimensions of the GameMap
         * @type {number}
         */
        this.minX = 1;
        this.minY = 1;
        this.maxX = this.width - 1;
        this.maxY = this.height - 1;

        /**
		 * Creates Tiles
		 * @type {TileFactory}
         */
        this.tileFactory = new TileFactory();
    };
	
	/**
	 * Generates and returns a new GameMap
	 * @returns {GameMap}
	 */
	MapGenerator.prototype.getRandomMap = function (rooms) {
		this.numberOfRooms = rooms;

		this.getBlankMap();
		this.generateRooms();
		this.placeStairs();
		this.generateHallways();
		this.updateBlankTiles();
		return this.createMap();
	};

	/**
	 * Invokes a new instantiation of GameMap with this MapGenerator's params
	 * @returns {GameMap}
	 */
	MapGenerator.prototype.createMap = function () {
		return new GameMap(this.width, this.height, this.map, this.rooms);
	};

	/**
	 * Returns a 2D array of tiles with the dimensions this.height and this.width
	 * @returns {Array.Tile}
	 */
	MapGenerator.prototype.getBlankMapTiles = function () {
		var newMap = [];

		for (var i = 0; i < this.height; i++) {
			newMap[i] = [];
			for (var j = 0; j < this.width; j++) {
				newMap[i][j] = this.tileFactory.getBlankTile(i, j);
			}
		}
		this.map = newMap;
	};

	/**
	 * Returns a blank GameMap with the dimensions this.height and this.width
	 */
	MapGenerator.prototype.getBlankMap = function () {
		this.getBlankMapTiles();
		return new GameMap(this.width, this.height, this.map, 0);
	};

	/**
	 * After map generation is complete, updates Blank tiles to NaturalWall
	 */
	MapGenerator.prototype.updateBlankTiles = function () {
		for (var i = 0; i < this.height; i ++) {
			for (var j = 0; j < this.width; j++) {
				if( this.map[i][j].getType() === TileTypes.Blank ) {
					this.map[i][j].setType(TileTypes.NaturalWall);
				}
			}
		}
	};

	/**
	 * Generates a random point on the map
	 * @returns {{number}}
	 */
	MapGenerator.prototype.generateRandomPointOnMap = function () {
		var x = Utilities.generateRandomNumber(this.minX, this.maxX);
		var y = Utilities.generateRandomNumber(this.minY, this.maxY);
		return {x: x, y: y};
	};

	/**
	 * Returns whether a room fits in a location or not
	 * @returns {boolean}
	 */
	MapGenerator.prototype.roomFitsInLocation = function (room, location) {
		if (this.fitsOnMap(room, location)) {
			return !this.isOverlappingRoom(room, location);
		}
		else {
			return false;
		}
	};

	/**
	 * Returns true if the passed room fits in the passed location
	 * @param room
	 * @param location
	 * @returns {boolean}
	 */
	MapGenerator.prototype.fitsOnMap = function (room, location) {
		return (((room.width + location.x) < this.maxX) && ((room.height + location.y) < this.maxY));
	};

	MapGenerator.prototype.generateRooms = function () {
		for (var i = 0; i < this.numberOfRooms; i++) {
			var room;
			var location;
			do {
				location = this.generateRandomPointOnMap();
				room = new Room(location);
			}
			while(!this.roomFitsInLocation(room, location));

			this.rooms.push(room);
			this.placeFeature(room);
		}
	};

	MapGenerator.prototype.isOverlappingTile = function (tileType) {
		return (tileType === TileTypes.Floor || tileType === TileTypes.Wall);
	};

	MapGenerator.prototype.isOverlappingRoom = function (room, location) {
		var tiles = room.tiles;

		for (var i = 0; i < tiles.length; i++) {
			var yPosition = location.y + i;
			for (var j = 0; j < tiles[i].length; j++) {
				var xPosition = location.x + j;
				if(this.isOverlappingTile(this.map[yPosition][xPosition].getType())) {
					return true;
				}
			}
		}
		return false;
	};

	MapGenerator.prototype.placeFeature = function (feature) {
		var tiles = feature.tiles;
		var location = feature.location;

		for (var i = 0; i < tiles.length; i++) {
			var yPosition = location.y + i;
			for (var j = 0; j < tiles[i].length; j++) {
				var xPosition = location.x + j;
				if (feature.tiles[i][j]) {
					this.map[yPosition][xPosition] = tiles[i][j];
				}
			}
		}
	};

	MapGenerator.prototype.getAllDoors = function () {
		var allDoors = [];

		for (var i = 0; i < this.rooms.length; i++) {
			allDoors.push.apply(allDoors, this.rooms[i].doors);
		}
		return allDoors;
	};

	MapGenerator.prototype.filterTheseDoors = function (theseDoors) {
		return function (door) {
			for (var thisDoor in theseDoors) {
				if (theseDoors.hasOwnProperty(thisDoor) && theseDoors[thisDoor] === door) {
					return false;
				}
			}
			return true;
		}
	};

	/**
	 * Will connect every door in a room to another door in another room
	 */
	MapGenerator.prototype.generateHallways = function () {
		var theseDoors;
		var otherDoors;
		var thisRoom;
		var allDoors = this.getAllDoors();

		// For each room
		for (var i = 0; i < this.rooms.length; i++) {
			thisRoom = this.rooms[i];
			theseDoors = thisRoom.doors;
			otherDoors = allDoors.filter(this.filterTheseDoors(theseDoors));

			var hallway;
			for (var j = 0; j < theseDoors.length; j++) {
				var randomDoorIndex = Utilities.generateRandomNumber(0, otherDoors.length-1);
				var endDoor = otherDoors[randomDoorIndex];
				otherDoors.slice(randomDoorIndex);
				hallway = new Hallway(theseDoors[j], endDoor, this.map);
				this.placeFeature(hallway);
			}
		}
	};

	MapGenerator.prototype.getRandomEntryFromArray = function (array) {
		var index = Utilities.generateRandomNumber(0, array.length-1);
		return array[index];
	};

	/**
	 * Places one up stair and one down stair in a room on the map
	 */
	MapGenerator.prototype.placeStairs = function () {
		var subRooms = this.rooms.slice(0);
		var startRoom = this.getRandomEntryFromArray(subRooms);
		var index = subRooms.indexOf(startRoom);
		subRooms.splice(index, 1);
		var endRoom = this.getRandomEntryFromArray(subRooms);
		startRoom.addUpStaircase();
		this.placeFeature(startRoom);
		endRoom.addDownStaircase();
		this.placeFeature(endRoom);
	};

    return MapGenerator;
});
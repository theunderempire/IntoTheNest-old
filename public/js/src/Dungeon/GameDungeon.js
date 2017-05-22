/**
 * @module GameDungeon
 */
define(['MapFactory'], function (MapFactory) {
    /**
     * The collection of GameMaps
     * @constructor
     */
    var GameDungeon = function (player) {
        /**
         * Generates GameMaps
         * @type {MapFactory}
         */
        this.mapFactory = new MapFactory(30,30);

        /**
         * Holds the GameMaps
         * @type {Array.GameMap}
         */
        this.maps = [];

        /**
         * Index indicating the current map
         * @type {number}
         */
        this.curMap = -1;

        /**
         * The Player obj
         * @type {Player}
         */
        this.player = player;

        this.init();
    };

    /**
     * Initialization
     */
    GameDungeon.prototype.init = function () {
        var newMap = this.getNewMap();
        this.addMap(newMap);
        this.curMap++;
        this.setupPlayer();
        newMap.print();
    };

    GameDungeon.prototype.setupPlayer = function () {
        this.updatePlayerLocation();
        this.player.setDungeonContext(this);
        this.player.setDownStairCallback(this.playerMovedDown);
        this.player.setUpStairCallback(this.playerMovedUp);
    };

    /**
     * Tells the current GameMap what the Player object is, and tells the Player what maps it is on
     */
    GameDungeon.prototype.updatePlayerLocation = function () {
        var currentMap = this.getCurrentMap();
        this.player.setMap(currentMap);
        currentMap.setPlayer(this.player);
    };

    /**
     * The Player has ascended a flight of stairs
     */
    GameDungeon.prototype.playerMovedUp = function () {
        if(this.curMap - 1 >= 0) {
            this.curMap--;
            this.updatePlayerLocation();
            this.printCurrentMap();
            return true;
        }
        return false;
    };

    /**
     * The Player has descended a flight of stairs
     */
    GameDungeon.prototype.playerMovedDown = function () {
        this.addMap(this.getNewMap());
        this.curMap++;
        this.updatePlayerLocation();
        return true;
    };

    /**
     * Prints the current GameMap
     */
    GameDungeon.prototype.printCurrentMap = function () {
        this.getCurrentMap().print();
    };

    /**
     * Returns the current GameMap
     * @returns {GameMap}
     */
    GameDungeon.prototype.getCurrentMap = function () {
        return this.maps[this.curMap];
    };

    /**
     * Creates a new GameMap
     * @returns {GameMap}
     */
    GameDungeon.prototype.getNewMap = function () {
        return this.mapFactory.getRandomMap(2);
    };

    /**
     * Adds a new GameMap to this.maps
     * @param map {GameMap}
     */
    GameDungeon.prototype.addMap = function (map) {
        this.maps.push(map);
        this.linkStairs();
    };

    /**
     * Links a Down Staircase on the current level with the Up Staircase on the newest level
     */
    GameDungeon.prototype.linkStairs = function () {
        var newIndex = this.maps.length - 1;
        var oldIndex = newIndex - 1;

        if(oldIndex >= 0) {
            var newMap = this.maps[newIndex];
            var oldMap = this.maps[oldIndex];
        }

    };

    return GameDungeon;
});

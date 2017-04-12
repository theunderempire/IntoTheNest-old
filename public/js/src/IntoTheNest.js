/**
 * @module IntoTheNest
 */
define(['MapGenerator'], function (Map) {
    /**
     * @alias module:TwilightStruggle
     * @constructor
     */
    var IntoTheNest = function () {
        /**
         * @private
         * @type number
         */
        var gameIntervalPeriod = 16.67;

        /**
         * @private
         * @type number
         */
        var gameInterval;

        /**
         * @public
         */
        this.init = function () {
            var map = new Map();
            map.getRandomMap();
            map.printMap();
        };

        /**
         * @public
         */
        this.startGameLoop = function () {
            gameInterval = setInterval(function () {
                console.log('period');
            }, gameIntervalPeriod);
        };

        /**
         * @public
         */
        this.stopGameLoop = function () {
            clearInterval(gameInterval);
        };
    };

    return IntoTheNest;
});
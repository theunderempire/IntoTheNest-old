/**
 * @module IntoTheNest
 */
define(['MapGenerator'], function (Map) {
    /**
     * @alias module:TwilightStruggle
     * @constructor
     */
    var IntoTheNest = function (input, outputDisplay) {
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

        var $inputSource = input;
        var $outputDisplay = output;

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

        this.input = function () {
            var value = $inputSource.val();
            console.log(value);
            writeToOutput('Response');
        };

        function writeToOutput (outputMsg) {
            $outputDisplay.append(outputMsg);
        }
    };

    return IntoTheNest;
});
/**
 * @module IntoTheNest
 */
define(['MapGenerator'], function (MapGenerator) {
    /**
     * The main game container
     * @alias module:IntoTheNest
     * @constructor
     */
    var IntoTheNest = function (input, output) {

        /**
         * @type {MapGenerator}
         */
        var mapGenerator = new MapGenerator();

        /**
         * @type {{jQuery}}
         */
        var $inputSource = input;

        /**
         * @type {{jQuery}}
         */
        var $outputDisplay = output;

        this.init = function () {
            var curMap = mapGenerator.getRandomMap();
             curMap.print();
        };

        /**
         * Gets value from input
         */
        this.input = function () {
            var value = $inputSource.val();
            writeToOutput('Response');
        };

        /**
         * Writes outputMsg to $outputDisplay
         * @param outputMsg
         */
        function writeToOutput (outputMsg) {
            $outputDisplay.append(outputMsg);
        }
    };

    return IntoTheNest;
});
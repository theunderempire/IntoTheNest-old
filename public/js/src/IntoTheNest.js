/**
 * @module IntoTheNest
 */
define(['InputHandler', 'MapGenerator', 'Player'], function (InputHandler, MapGenerator, Player) {
    /**
     * The main game container
     * @alias module:IntoTheNest
     * @constructor
     */
    var IntoTheNest = function (input, output) {
        /**
         * @type {MapGenerator}
         */
        var mapGenerator = new MapGenerator(25, 25);

        /**
         * @type {{jQuery}}
         */
        var $inputSource = input;

        /**
         * @type {{jQuery}}
         */
        var $outputDisplay = output;

        var curMap = null;

        this.init = function () {
            curMap = mapGenerator.getRandomMap(5);
            var player = new Player();
            player.setMap(curMap);
            this.InputHandler = new InputHandler(player, writeToOutput);
            curMap.setPlayer(player);
            curMap.print();
        };

        /**
         * Gets value from input
         */
        this.input = function () {
            var value = $inputSource.val();
            this.InputHandler.submitInput(value);
            clearInputField();
            curMap.print();
        };

        function clearInputField() {
            $inputSource.val('');
        }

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
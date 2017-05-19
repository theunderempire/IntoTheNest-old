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

        /**
         * The container for the output list, needed to scroll to new response
         * @type {jQuery}
         */
        var $outputContainer = $($outputDisplay).parent();

        /**
         * The current, active map
         * @todo: will probably be replaced with an array of maps
         * @type {null}
         */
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
            var value = $inputSource.val().toLowerCase().split(' ');
            this.InputHandler.submitInput(value);
            clearInputField();
            curMap.print();
        };

        /**
         * Clears the input field after a command is submitted
         */
        function clearInputField() {
            $inputSource.val('');
        }

        /**
         * Scrolls the output list to the newest response at the bottom
         */
        function scrollResponseList() {
            $($outputContainer).scrollTop( $($outputDisplay).height() );
        }

        /**
         * Writes outputMsg to $outputDisplay
         * @param outputMsg
         */
        function writeToOutput (outputMsg) {
            $outputDisplay.append(outputMsg);
            scrollResponseList();
        }
    };

    return IntoTheNest;
});
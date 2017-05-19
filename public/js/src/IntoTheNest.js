/**
 * @module IntoTheNest
 */
define(['InputHandler', 'MapFactory', 'Player'], function (InputHandler, MapFactory, Player) {
    /**
     * The main game container
     * @alias module:IntoTheNest
     * @constructor
     */
    var IntoTheNest = function (input, output) {
        /**
         * @type {MapFactory}
         */
        var mapFactory = new MapFactory(25, 25);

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
         * @todo: will probably be a reference to a GameMap in an array of maps
         * @type {null}
         */
        var curMap = null;

        /**
         * Initialization method
         */
        this.init = function () {
            curMap = mapFactory.getRandomMap(5);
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
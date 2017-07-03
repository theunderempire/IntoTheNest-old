/**
 * @module IntoTheNest
 */
define(['GameDungeon', 'InputHandler', 'MapFactory', 'Player'], function (Dungeon, InputHandler, MapFactory, Player) {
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
         * @type {Player}
         */
        var player = new Player();

        /**
         * Collection of maps for this game
         * @type {Dungeon}
         */
        var dungeon = new Dungeon(player);

        /**
         * Initialization method
         */
        this.init = function () {
            this.InputHandler = new InputHandler(player, writeToOutput);
            dungeon.printCurrentMap();
        };

        /**
         * Gets value from input
         */
        this.input = function () {
            var value = $inputSource.val().toLowerCase().split(' ');
            this.InputHandler.submitInput(value);
            clearInputField();
            dungeon.printCurrentMap();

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

define([], function () {
    /**
     * 
     */
    var IntoTheNest = function () {
        /**
         * @private number
         */
        var gameIntervalPeriod = 16.67;

        /**
         * @private number
         */
        var gameInterval;

        /**
         * 
         */
        this.startGameLoop = function () {
            gameInterval = setInterval(function () {
                console.log('period');
            }, gameIntervalPeriod);
        };

        /**
         * 
         */
        this.stopGameLoop = function () {
            clearInterval(gameInterval);
        };
    };

    return IntoTheNest;
});
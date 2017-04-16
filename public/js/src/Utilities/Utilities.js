/**
 * @module Utilities
 */
define(['Tile'], function (Tile) {
    /**
     * Generates a random number between min and max
     * @alias module:Utilities
     * @constructor
     */
    var Utilities = function () {
        this.generateRandomNumber = function (min, max) {
            return Math.floor(Math.random() * (max - min)) + min;
        };
    };

    return new Utilities();
});
/**
 * @module Openable
 */
define(['Tile', 'TileTypes'], function (Tile, TileTypes) {
    /**
     * @alias module: Openable
     * @param type {TileType}
     * @param y {number}
     * @param x {number}
     * @constructor
     */
    var Openable = function (type, y, x) {
        this.isOpenable = true;

        Tile.call(this, type, y, x);
    };

    Openable.prototype = Object.create(Tile.prototype);

    Openable.prototype.actionFactory = function(newType, failMessage, successMessage) {
        return function() {
            if(this.type === newType) {
                this.resultsMessage = failMessage;

                return false;
            }
            this.type = newType;
            this.resultsMessage = successMessage;

            return true;
        };
    };

    /**
     * Returns the current resultsMessage which is set by the last operation
     * @returns {string}
     */
    Openable.prototype.getResultMessage = function () {
        var msg = this.resultsMessage;
        this.resultsMessage = '';
        return msg;
    };

    /**
     * An openable must open
     */
    Openable.prototype.open = function () {};

    /**
     * An openable must close
     */
    Openable.prototype.close = function () {};

    return Openable;
});

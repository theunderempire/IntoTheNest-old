/**
* @module Utilities
*/
define(['Tile'], function (Tile) {
    /**
    * Generates a random number between min and max
    * @alias module:Utilities
    * @constructor
    */
    var Utilities = function () {};
    
    Utilities.prototype.generateRandomNumber = function (min, max) {
        return Math.floor(Math.random() * (max - min)) + min;
    };
    
    Utilities.prototype.stringIsInObject = function (string, object) {
		var inputRegex = '^' + string + '$'
        for (property in object) {
            for(var option in object[property]) {
                if(object[property][option].match(inputRegex)) {
                    return property;
                }
            }
        }
        return null;
    };

    /**
     * Returns true or false based on the probability passed in
     * @param probability
     */
    Utilities.prototype.testWithProbability = function (probability) {
        return this.generateRandomNumber(0,1) <= probability;
    };
    
    return new Utilities();
});
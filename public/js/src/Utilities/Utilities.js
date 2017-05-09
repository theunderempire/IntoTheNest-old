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
    
    return new Utilities();
});
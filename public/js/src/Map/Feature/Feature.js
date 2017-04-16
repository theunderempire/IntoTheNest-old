var count = 0;
/**
 * @module Feature
 */
define([], function () {
    /**
     * @alias module: Feature
     * @constructor
     */
    var Feature = function (location) {
        this.id = count++;
        this.location = location;
    };
    return Feature;
});

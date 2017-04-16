var count = 0;
/**
 * @module Feature
 */
define([], function () {
    /**
     * @alias module: Feature
     * @constructor
     */
    var Feature = function (height, width, location) {
        this.height = height;
        this.id = count++;
        this.location = location;
        this.width = width;
    };
    return Feature;
});

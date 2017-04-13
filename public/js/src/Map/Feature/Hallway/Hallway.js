/**
 * @module Hallway
 */
define([
    'Pathfinder'
], function (Pathfinder) {
    /**
     * @alias module: Hallway
     * @param start
     * @param end
     * @param map
     * @constructor
     */
    var Hallway = function (start, end, map) {
        var hallway = this;
        hallway.start = start;
        hallway.end = end;

        function constructor () {
            generatePathway();
        }

        function generatePathway () {
            var path = new Pathfinder(hallway.start, hallway.end, map);

        }

        constructor();
    };
    return Hallway;
});
define(['Tile'], function (Tile) {
    var Staircase = function (type, y, x) {
        /**
         * The tile on another level that this staircase leads up to
         * @type {Tile}
         */
        this.link = null;

        Tile.call(this, type, y, x);
    };

    Staircase.prototype = Object.create(Tile.prototype);

    return Staircase;
});
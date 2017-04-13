define([], function () {
    var Tile = function (type, x, y) {
        this.type = type;
        this.location = {
            x: x,
            y: y
        };
    };

    return Tile;
});
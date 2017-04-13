define([], function () {
    var count = 0;

    var Tile = function (type, y, x) {
        this.id = count;
        this.type = type;
        this.location = {
            x: x,
            y: y
        };
        count++;
    };

    return Tile;
});
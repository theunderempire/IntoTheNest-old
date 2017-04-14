define([], function () {
    var count = 0;

    var Tile = function (type, y, x) {
        this.id = count;
        this.type = type;
        this.location = {
            x: x,
            y: y
        };
        
        this.getAdjacentTiles = function () {
            var topLocation = {
                x: this.location.x,
                y: this.location.y - 1
            };

            var rightLocation = {
                x: this.location.x + 1,
                y: this.location.y
            };

            var bottomLocation = {
                x: this.location.x,
                y: this.location.y + 1
            };

            var leftLocation = {
                x: this.location.x - 1,
                y: this.location.y
            };

            return [
                topLocation,
                rightLocation,
                bottomLocation,
                leftLocation
            ];
        };
        
        count++;
    };

    return Tile;
});
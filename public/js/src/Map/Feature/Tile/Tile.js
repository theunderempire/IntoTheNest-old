define([], function () {
    var count = 0;

    var Tile = function (newType, y, x) {
        this.id = count;
        var type = newType;

        this.location = {
            x: x,
            y: y
        };

        this.setType = function (newType) {
            type = newType;
        };

        this.getType = function () {
            return type;
        };

        this.getSymbol = function () {
                return type.symbol;
        };

        this.isPassable = function () {
            return type.passable;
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
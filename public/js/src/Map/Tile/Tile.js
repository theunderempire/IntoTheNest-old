define([], function () {
    var count = 0;

    var Tile = function (newType, y, x) {
        this.id = count++;
        this.type = newType;
        this.location = {
            x: x,
            y: y
        };

        this.setType = function (newType) {
            this.type = newType;
        };

        this.getSymbol = function () {
            return this.type.symbol;
        };

        this.getType = function () {
            return this.type;
        };

        this.isPassable = function () {
            return this.type.passable;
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
    };

    return Tile;
});
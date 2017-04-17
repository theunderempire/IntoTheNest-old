define([], function () {
    var Map = function (width, height, tiles, rooms) {
        this.width = width;
        this.height = height;
        this.tiles = tiles;
        this.rooms = rooms;
    };

    Map.prototype.print = function () {
        var row;
        for(var i = -1; i < this.height; i++) {
            row = '';
            for(var j = -1; j < this.width; j++) {
                if(i !== -1 && j !== -1) {
                    row += this.tiles[i][j].getSymbol() + ' ';
                } else if (j === -1 ) {
                    if(i === -1 ) {
                        row += '  ';
                    } else {
                        row += i%10 + ' ';
                    }
                } else {
                    row += j%10 + ' ';
                }
            }
            console.log(row);
        }
        console.log('');
    };

    return Map;
});
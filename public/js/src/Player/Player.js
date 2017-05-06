define([], function () {
    "use strict";

    var Player = function () {
        this.location = {
            x: null,
            y: null
        };
        this.map = null;
    };

    Player.prototype.setLocation = function (location) {
        console.log('Player location set to ', location);
        this.location.x = location.x;
        this.location.y = location.y;
    };

    Player.prototype.setMap = function (map) {
        this.map = map;
    };

    Player.prototype.tileIsPassable = function (location) {
        return this.map.tileIsPassable(location);
    };

    Player.prototype.locationIsOnMap = function (location) {
        return this.map.locationIsOnMap(location);
    };

    Player.prototype.move = function (change) {
        var newLocation = {
            x: this.location.x + change.x,
            y: this.location.y + change.y
        };
        if(this.locationIsOnMap(newLocation)) {
            var locationIsWalkable = this.tileIsPassable(newLocation);
            if (locationIsWalkable === true) {
                this.location = newLocation;
                return true;
            } else {
                return locationIsWalkable + ' blocking your way';
            }
        } else {
            return 'being at the edge of the map.';
        }
    };

    Player.prototype.moveUp = function () {
        var change = {
            x: 0,
            y: -1
        };
        return this.move(change);
    };
	
	Player.prototype.moveRight = function () {
		var change = {
			x: 1,
			y: 0
		};
		return this.move(change);
	};
	
	Player.prototype.moveDown = function () {
		var change = {
			x: 0,
			y: 1
		};
		return this.move(change);
	};
	
	Player.prototype.moveLeft = function () {
		var change = {
			x: -1,
			y: 0
		};
		return this.move(change);
	};
    
    return Player;
});


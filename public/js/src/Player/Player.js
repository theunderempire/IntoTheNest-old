define([], function () {
    "use strict";

    var Player = function () {
        this.location = {
            x: null,
            y: null
        };

        /**
         * The string describing the most recent player failed action
         * @type {string}
         */
        this.failureReason = '';

        /**
         * The GameMap that this player is on
         * @type {GameMap | null}
         */
        this.map = null;
    };

    /**
     * Sets the location of the player on the map
     * @param location
     */
    Player.prototype.setLocation = function (location) {
        this.location.x = location.x;
        this.location.y = location.y;
    };

    /**
     * Sets the reference to the GameMap for the player
     * @param map {GameMap}
     */
    Player.prototype.setMap = function (map) {
        this.map = map;
    };

    /**
     * Returns true
     * @param location
     * @returns {*}
     */
    Player.prototype.tileIsPassable = function (location) {
        return this.map.tileIsPassable(location);
    };

    /**
     * Returns true if the location exists on the current GameMap
     * @param location
     * @returns {*}
     */
    Player.prototype.locationIsOnMap = function (location) {
        return this.map.locationIsOnMap(location);
    };

    /**
     * Attempts to move the player, returns true if successful, if unsuccessful sets a failure reason and returns false
     * @param change
     * @returns {*}
     */
    Player.prototype.move = function (change) {
        var newLocation = {
            x: this.location.x + change.x,
            y: this.location.y + change.y
        };
        if(this.locationIsOnMap(newLocation)) {
            if (this.tileIsPassable(newLocation)) {
                // Tile exists and is passable
                this.location = newLocation;
                return true;
            } else {
                // Tile is not passable
                var tileDescription = this.getTileDescription(newLocation);
                this.failureReason = tileDescription + ' blocking your way';
                return false;
            }
        } else {
            // Tile does not exist
            this.failureReason = 'being at the edge of the map.';
            return false;
        }
    };

    /**
     * Gets the most recent player action failure string, clears it, then returns it
     * @returns {string}
     */
    Player.prototype.getResultMessage = function () {
        var reason = this.failureReason;
        this.failureReason = '';
        return reason;
    };

    /**
     * Gets the description of a tile from a location
     * @param location
     */
    Player.prototype.getTileDescription = function (location) {
        var tile = this.map.getTile(location);
        return tile.type.description;
    };

    /**
     * Attempts to move the player up 1 tile
     * @returns {boolean}
     */
    Player.prototype.moveUp = function () {
        var change = {
            x: 0,
            y: -1
        };
        return this.move(change);
    };

    /**
     * Attempts to move the player right 1 tile
     * @returns {boolean}
     */
	Player.prototype.moveRight = function () {
		var change = {
			x: 1,
			y: 0
		};
		return this.move(change);
	};

    /**
     * Attempts to move the player down 1 tile
     * @returns {boolean}
     */
	Player.prototype.moveDown = function () {
		var change = {
			x: 0,
			y: 1
		};
		return this.move(change);
	};

    /**
     * Attempts to move the player left 1 tile
     * @returns {boolean}
     */
	Player.prototype.moveLeft = function () {
		var change = {
			x: -1,
			y: 0
		};
		return this.move(change);
	};
    
    return Player;
});


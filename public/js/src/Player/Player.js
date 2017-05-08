define(['Openables'], function (Openables) {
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
        this.resultsMessage = '';

        /**
         * The GameMap that this player is on
         * @type {GameMap | null}
         */
        this.map = null;
    };

    /**
     * Gets the most recent player action failure string, clears it, then returns it
     * @returns {string}
     */
    Player.prototype.getResultMessage = function () {
        var reason = this.resultsMessage;
        this.resultsMessage = '';
        return reason;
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
                var tileDescription = this.map.getTile(newLocation).type.description;
                this.resultsMessage = tileDescription + ' blocking your way.';
                return false;
            }
        } else {
            // Tile does not exist
            this.resultsMessage = 'being at the edge of the map.';
            return false;
        }
    };

    Player.prototype.tileIsOfType = function (type) {
        return function (tile) {
            return tile.className === type;
        };
    };

    Player.prototype.checkOpen = function (type, direction) {
        var adjacentOpenables = this.map.getAdjacentOpenables(this.location);
        if(!adjacentOpenables.length) {
            // If no openables adjacent
            this.resultsMessage = 'There is nothing to open.';
            return false;
        } else if (adjacentOpenables.length === 1) {
            // If 1 openable adjacent
            this.resultsMessage = adjacentOpenables[0].open();
            return true;
        } else {
            return this.checkOpenType(type, direction, adjacentOpenables);
        }
    };

    Player.prototype.checkOpenType = function (type, direction, adjacentOpenables) {
        if(!type) {
            this.resultsMessage = 'More than one openable object nearby. Please specify a type.';
            return false;
        } else {
            var openable = Openables[type];
            if(openable) {
                var filterFn = this.tileIsOfType(openable);
                adjacentOpenables = adjacentOpenables.filter(filterFn);
                if(!adjacentOpenables.length) {
                    this.resultsMessage = 'There are no ' + type + 's to open.';
                } else if (adjacentOpenables.length === 1) {
                    this.resultsMessage = adjacentOpenables[0].open();
                } else {
                    this.checkOpenDirection(type, direction, adjacentOpenables);
                }
            } else {
                this.resultsMessage = 'Object type passed cannot be opened.';
                return false;
            }
        }
    };

    Player.prototype.checkOpenDirection = function (type, direction, adjacentOpenables) {
        if (!direction) {
            this.resultsMessage = 'More than one ' + type + ' nearby. Please specify a direction.';
        } else {
            this.resultsMessage = 'TODO';
            return true;
        }
    };

    /**
     * Opens the specified thing adjacent to the player
     * @returns {boolean}
     */
	Player.prototype.open = function (type, direction) {
        var adjacentOpenables = this.map.getAdjacentOpenables(this.location);
        if(!adjacentOpenables.length) {
            // If no openables adjacent
            this.resultsMessage = 'There is nothing to open.';
            return false;
        } else if (adjacentOpenables.length === 1) {
            // If 1 openable adjacent
            this.resultsMessage = adjacentOpenables[0].open();
            return true;
        } else {
            // If more than 1 openable adjacent
            if(!type) {
                this.resultsMessage = 'More than one openable object nearby. Please specify a type.';
                return false;
            } else {
                var openable = Openables[type];
                if(openable) {
                    var filterFn = this.tileIsOfType(openable);
                    adjacentOpenables = adjacentOpenables.filter(filterFn);
                    if(!adjacentOpenables.length) {
                        this.resultsMessage = 'There are no ' + type + 's to open.';
                    } else if (adjacentOpenables.length === 1) {
                        this.resultsMessage = adjacentOpenables[0].open();
                    } else {
                        if (!direction) {
                            this.resultsMessage = 'More than one ' + type + ' nearby. Please specify a direction.';
                        } else {
                            console.log('TODO');
                        }
                    }
                } else {
                    this.resultsMessage = 'Object type passed cannot be opened.';
                    return false;
                }
            }
        }
    };
    
    return Player;
});


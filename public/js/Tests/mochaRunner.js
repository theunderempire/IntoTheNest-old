requirejs.config({
    baseUrl: '../src/',
    paths: {
        Chest: 'Map/Tile/Openable/Chest/Chest',
        Directions: 'InputHandler/Commands/_directions',
        Door: 'Map/Tile/Openable/Door/Door',
        Feature: 'Map/Feature/Feature',
        Hallway: 'Map/Feature/Hallway/Hallway',
        InputHandler: 'InputHandler/InputHandler',
        GameMap: 'Map/GameMap',
        MapFactory: 'Map/MapFactory',
        Openable: 'Map/Tile/Openable/Openable',
        Openables: 'InputHandler/Commands/_openables',
        Pathfinder: 'Map/Pathfinder/Pathfinder',
        Player: 'Player/Player',
        PlayerCommands: 'InputHandler/Commands/_player_commands',
        PlayerCommandDelegator: 'InputHandler/Delegators/PlayerCommandDelegator',
        ResponseFactory: 'InputHandler/ResponseFactory',
        Room: 'Map/Feature/Room/Room',
        Staircase: 'Map/Tile/Staircase/Staircase',
        Tile: 'Map/Tile/Tile',
        TileFactory: 'Map/Tile/TileFactory',
        TileType: 'Map/Tile/TileType',
        TileTypes: 'Map/Tile/_tile_types',
        UnitJS: '../../../node_modules/unit.js/browser/dist/unit',
        Utilities: 'Utilities/Utilities',
        VisitedMap: 'Map/Pathfinder/VisitedMap/VisitedMap'
    }
});
require([
    'Map/Pathfinder/Pathfinder.spec.js',
    'Map/MapFactory.spec.js',
    'Player/Player.spec.js'
    ], function() {
    if (window.mochaPhantomJS) {
        mochaPhantomJS.run();
    } else {
        mocha.run();
    }
});
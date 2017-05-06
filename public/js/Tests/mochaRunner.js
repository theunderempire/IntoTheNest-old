requirejs.config({
    baseUrl: '../src/',
    paths: {
        Door: 'Map/Tile/Door/Door',
        Feature: 'Map/Feature/Feature',
        Hallway: 'Map/Feature/Hallway/Hallway',
        InputHandler: 'InputHandler/InputHandler',
        GameMap: 'Map/GameMap',
        MapGenerator: 'Map/MapGenerator',
        Pathfinder: 'Map/Pathfinder/Pathfinder',
        Player: 'Player/Player',
        Room: 'Map/Feature/Room/Room',
        Staircase: 'Map/Tile/Staircase/Staircase',
        Tile: 'Map/Tile/Tile',
        TileType: 'Map/Tile/TileType',
        TileTypes: 'Map/Tile/_tile_types',
        UnitJS: '../../../node_modules/unit.js/browser/dist/unit',
        Utilities: 'Utilities/Utilities',
        VisitedMap: 'Map/Pathfinder/VisitedMap/VisitedMap',
    }
});
require([
    'Map/Pathfinder/Pathfinder.spec.js',
    'Map/MapGenerator.spec.js'
    ], function() {
    if (window.mochaPhantomJS) {
        mochaPhantomJS.run();
    } else {
        mocha.run();
    }
});
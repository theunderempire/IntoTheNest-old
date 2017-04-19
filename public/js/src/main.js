requirejs.config({
    baseUrl: 'public/js/src/',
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
        Tests: 'Tests/',
        Tile: 'Map/Tile/Tile',
        TileType: 'Map/Tile/TileType',
        TileTypes: 'Map/Tile/_tile_types',
        Utilities: 'Utilities/Utilities',
        VisitedMap: 'Map/Pathfinder/VisitedMap/VisitedMap'
    }
});

var input = $("#command");
var output = $("#response");

function registerEventListeners (ITN) {
    input.keypress(function (e) {
        if(e.keyCode === 13) {
            var content = $(this).val();
            var response = ITN.input();
        }
    });
}

requirejs(['Tests/Pathfinder'], function() {
    if (window.mochaPhantomJS) {
        mochaPhantomJS.run();
    } else {
        // Start mocha
        mocha.run();
    }
});

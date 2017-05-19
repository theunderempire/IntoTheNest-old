requirejs.config({
    baseUrl: 'public/js/src/',
    paths: {
        Chest: 'Map/Tile/Openable/Chest/Chest',
        Directions: 'InputHandler/Commands/_directions',
        Door: 'Map/Tile/Openable/Door/Door',
        Feature: 'Map/Feature/Feature',
        Hallway: 'Map/Feature/Hallway/Hallway',
        InputHandler: 'InputHandler/InputHandler',
        GameMap: 'Map/GameMap',
        MapGenerator: 'Map/MapGenerator',
        Openable: 'Map/Tile/Openable/Openable',
        Openables: 'InputHandler/Commands/_openables',
        Pathfinder: 'Map/Pathfinder/Pathfinder',
        Player: 'Player/Player',
        PlayerCommands: 'InputHandler/Commands/_player_commands',
        PlayerCommandDelegator: 'InputHandler/Delegators/PlayerCommandDelegator',
        ResponseFactory: 'InputHandler/ResponseFactory',
        Room: 'Map/Feature/Room/Room',
        Staircase: 'Map/Tile/Staircase/Staircase',
        Tests: 'Tests/',
        Tile: 'Map/Tile/Tile',
        TileFactory: 'Map/Tile/TileFactory',
        TileType: 'Map/Tile/TileType',
        TileTypes: 'Map/Tile/_tile_types',
        Utilities: 'Utilities/Utilities',
        VisitedMap: 'Map/Pathfinder/VisitedMap/VisitedMap'
    }
});

var input;
var output;

requirejs(['IntoTheNest'], function(IntoTheNest) {
    input = $("#command");
    output = $("#response");

    var ITN = new IntoTheNest(input, output);
    registerEventListeners(ITN);
    ITN.init();
});

function registerEventListeners (ITN) {
    input.keypress(function (e) {
        if(e.keyCode === 13) {
            var content = $(this).val();
            var response = ITN.input();
        }
    });
}
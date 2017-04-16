requirejs.config({
    baseUrl: 'public/js/src/',
    paths: {
        Hallway: 'Map/Feature/Hallway/Hallway',
        ImpassableTileTypes: 'Map/Feature/Hallway/_impassable_tile_types',
        jquery: '../vendor/jquery-3.2.1.min',
        MapGenerator: 'Map/MapGenerator',
        PassableTileTypes: 'Map/Feature/Hallway/_passable_tile_types',
        Pathfinder: 'Map/Pathfinder/PathFinder',
        Room: 'Map/Feature/Room/Room',
        Tile: 'Map/Feature/Tile/Tile',
        TileTypes: 'Map/Feature/Tile/_tile_types',
        Utilities: 'Utilities/Utilities',
        VisitedMap: 'Map/Pathfinder/VisitedMap/VisitedMap'
    }
});

var ITN;

requirejs(['IntoTheNest'], function(IntoTheNest) {
    start(IntoTheNest);
});

function start(IntoTheNest) {
    ITN = new IntoTheNest().init();
}

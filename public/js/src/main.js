requirejs.config({
    baseUrl: 'public/js/src/',
    paths: {
        Hallway: 'Map/Feature/Hallway/Hallway',
        jquery: '../vendor/jquery-3.2.1.min',
        MapGenerator: 'Map/MapGenerator',
        Pathfinder: 'Map/Pathfinder/PathFinder',
        Room: 'Map/Feature/Room/Room',
        Tile: 'Map/Feature/Tile/Tile',
        TileType: 'Map/Feature/Tile/TileType',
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

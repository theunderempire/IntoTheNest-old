requirejs.config({
    baseUrl: 'public/js/src/',
    paths: {
        Door: 'Map/Tile/Door/Door',
        Feature: 'Map/Feature/Feature',
        Hallway: 'Map/Feature/Hallway/Hallway',
        jquery: '../vendor/jquery-3.2.1.min',
        MapGenerator: 'Map/MapGenerator',
        Pathfinder: 'Map/Pathfinder/PathFinder',
        Room: 'Map/Feature/Room/Room',
        Tile: 'Map/Tile/Tile',
        TileType: 'Map/Tile/TileType',
        TileTypes: 'Map/Tile/_tile_types',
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

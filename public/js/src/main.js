requirejs.config({
    baseUrl: 'public/js/src/',
    paths: {
        MapGenerator: 'Map/MapGenerator',
        Room: 'Map/Feature/Room/Room',
        Tile: 'Map/Feature/Tile/Tile',
        TileTypes: 'Map/Feature/Tile/_tile_types',
        Utilities: 'Utilities/Utilities'
    }
});

var ITN;

requirejs(['IntoTheNest'], function(IntoTheNest) {
    start(IntoTheNest);
});

function start(IntoTheNest) {
    ITN = new IntoTheNest().init();
}

requirejs.config({
    baseUrl: 'public/js/src/',
    paths: {
        home: '../',
    }
});

var ITN;

requirejs(['IntoTheNest'], function(IntoTheNest) {
    start(IntoTheNest);
});

function start(IntoTheNest) {
    ITN = new IntoTheNest();
}

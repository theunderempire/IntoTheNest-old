define([], function () {
    var Utilities = function () {
        this.generateRandomNumber = function (min, max) {
            return Math.floor(Math.random() * (max - min)) + min;
        };
    };

    return new Utilities();
});
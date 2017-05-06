define([], function () {
    var ResponseFactory = function () {
        this.outputBegin = '<li class="output_msg">';
        this.outputEnd = '</li>';
    };

    ResponseFactory.prototype.buildResponse = function (msg, type) {
        return this.outputBegin + msg + this.outputEnd;
    };

    return ResponseFactory;
});
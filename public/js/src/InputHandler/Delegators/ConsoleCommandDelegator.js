define(['BaseCommandDelegator'], function (BaseCommandDelegator) {
    var ConsoleDelegator = function () {
        this.resultMessage = '';
        BaseCommandDelegator.call(this);
    };

    ConsoleDelegator.prototype = Object.create(BaseCommandDelegator.prototype);

    ConsoleDelegator.prototype.helpMessage = function () {
        this.resultMessage = 'Moving<br/>';
        this.resultMessage += '-------------------------<br/>';
        this.resultMessage += 'w - move north<br/>';
        this.resultMessage += 's - move south<br/>';
        this.resultMessage += 'a - move west<br/>';
        this.resultMessage += 'd - move east<br/>';

        this.resultMessage += '<br/>Actions<br/>';
        this.resultMessage += '-------------------------<br/>';
        this.resultMessage += 'o, open [object] [direction] - open an [object] in a specific [direction]';
        this.resultMessage += ' : object and direction are optional unless there are multiple openable objects' +
            ' adjacent<br/>';
        this.resultMessage += 'c, close [object] [direction] - close an [object] in a specific [direction]';
        this.resultMessage += ' : object and direction are optional unless there are multiple closeable objects' +
            ' adjacent<br/>';

        return true;
    };

    return ConsoleDelegator;
});

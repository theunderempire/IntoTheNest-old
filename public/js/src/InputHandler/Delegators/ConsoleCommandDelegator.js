define(['BaseCommandDelegator'], function (BaseCommandDelegator) {
    var ConsoleDelegator = function () {
        this.resultMessage = '';
        BaseCommandDelegator.call(this);
    };

    ConsoleDelegator.prototype = Object.create(BaseCommandDelegator.prototype);

    ConsoleDelegator.prototype.help = function () {
        this.resultMessage = this.getMovementHelp();
        this.resultMessage += this.getActionsHelp();

        return true;
    };

    ConsoleDelegator.prototype.getMovementHelp = function () {
        var msg = 'Moving<br/>';
        msg += '-------------------------<br/>';
        msg += 'w - move north<br/>';
        msg += 's - move south<br/>';
        msg += 'a - move west<br/>';
        msg += 'd - move east<br/>';
        msg += '<br/>';

        return msg;
    };

    ConsoleDelegator.prototype.clear = function () {
        this.resultMessage = '__CLEAR__';
        return true;
    };

    ConsoleDelegator.prototype.getActionsHelp = function () {
        var msg = 'Actions<br/>';
        msg += '-------------------------<br/>';
        msg += 'o, open [object] [direction] - open an [object] in a specific [direction]';
        msg += ' : object and direction are optional unless there are multiple openable objects' +
            ' adjacent.<br/>';
        msg += 'Ex: open door, open west, open door east<br/><br/>';
        msg += 'c, close [object] [direction] - close an [object] in a specific [direction]';
        msg += ' : object and direction are optional unless there are multiple closeable objects' +
            ' adjacent<br/>';
        msg += 'Ex: close door, close west, close door east<br/><br/>';

        return msg;
    };

    return ConsoleDelegator;
});

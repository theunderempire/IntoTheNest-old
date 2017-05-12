define([], function () {
    var PlayerCommands = {
        up: ['w'],
		right: ['d'],
		down: ['s'],
		left: ['a'],
        open: ['o', 'open'], // open [openableType] [direction]
        close: ['c', 'close']
    };

    return PlayerCommands;
});
define([], function () {
    var PlayerCommands = {
        north: ['w'],
		east: ['d'],
		south: ['s'],
		west: ['a'],
        open: ['o', 'open'], // open [openableType] [direction]
        close: ['c', 'close']
    };

    return PlayerCommands;
});
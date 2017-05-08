/**
* @module InputHandler
*/
define([
    'PlayerCommands',
    'PlayerCommandDelegator',
    'ResponseFactory'
], function (
    PlayerCommands,
    PlayerCommandDelegator,
    ResponseFactory
) {
    /**
    * @alias module: InputHandler
    * @constructor
    */
    var InputHandler = function (player, outputMethod) {
        this.currentCommand = null;
        this.playerDelegator = new PlayerCommandDelegator(player);
        this.output = outputMethod;
        this.responseFactory = new ResponseFactory();
    };
    
    /**
    * Handles input submissions
    */
    InputHandler.prototype.submitInput = function (input) {
        if(this.isPlayerCommand(input[0])) {
            this.playerDelegator[this.currentCommand](input);
            this.respond(this.playerDelegator.getResultMessage());
        } else {
            this.respond('Command not recognized.');
        }
    };

    /**
     * Writes a response to the output display
     * @param msg
     */
    InputHandler.prototype.respond = function (msg) {
        this.output(this.responseFactory.buildResponse(msg));
    };
    
    /**
    * Determines wether or not the command is a player action
    * @returns {boolean}
    */
    InputHandler.prototype.isPlayerCommand = function (cmd) {
		var inputRegex = '^' + cmd + '$'
        for (command in PlayerCommands) {
            for(var option in PlayerCommands[command]) {
                if(PlayerCommands[command][option].match(inputRegex)) {
                    this.currentCommand = command;
                    return true;
                }
            }
        }
        this.currentCommand = null;
        return false;
    };
    
    return InputHandler;
});
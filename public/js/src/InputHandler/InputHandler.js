/**
* @module InputHandler
*/
define([
    'PlayerCommands',
    'PlayerCommandDelegator',
    'ResponseFactory',
    'Utilities'
], function (
    PlayerCommands,
    PlayerCommandDelegator,
    ResponseFactory,
    Utilities
) {
    /**
     * Handles the input from the user
     * @alias module:InputHandler
     * @constructor
     */
    var InputHandler = function (player, outputMethod) {
        this.currentCommand = null;
        this.playerDelegator = new PlayerCommandDelegator(player);
        this.output = outputMethod;
        this.responseFactory = new ResponseFactory();

        this.ERROR_CLASS = 'error';
        this.SUCCESS_CLASS = 'msg';
    };
    
   /**
    * Handles input submissions
    */
    InputHandler.prototype.submitInput = function (input) {
        if (this.isPlayerCommand(input[0])) {
            var success = this.playerDelegator[this.currentCommand](input);
            this.respond(this.playerDelegator.getResultMessage(), success);
        } else {
            this.respond('Command not recognized.', false);
        }
    };

    /**
     * Writes a response to the output display
     * @param msg
     */
    InputHandler.prototype.respond = function (msg, success) {
        var msgType;
        success ? msgType = this.SUCCESS_CLASS : msgType = this.ERROR_CLASS;
        this.output(this.responseFactory.buildResponse(msg, msgType));
    };
    
   /**
    * Determines whether or not the command is a player action
    * @returns {boolean}
    */
    InputHandler.prototype.isPlayerCommand = function (cmd) {
        var prop = Utilities.stringIsInObject(cmd, PlayerCommands);
        if (prop) {
            this.currentCommand = prop;
            return true;
        } else {
            return false;
        }
    };
    
    return InputHandler;
});

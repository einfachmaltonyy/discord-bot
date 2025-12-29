import { Action, FollowUpActionArgumentsValidator, Utils } from '../../../../index.js';
export default class RandomAction extends Action {
    id = "randomAction";
    argumentsValidator = FollowUpActionArgumentsValidator;
    async onTrigger(script, context, variables) {
        script.followUpActions = [Utils.getRandom(script.followUpActions)];
        this.triggerFollowUpActions(script, context, variables);
    }
}

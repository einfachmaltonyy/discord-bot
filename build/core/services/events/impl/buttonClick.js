import { Event, Events } from '../../../../index.js';
export default class ButtonClickEvent extends Event {
    name = Events.ButtonClick;
    async execute(interaction, user) {
        if (!interaction.customId.startsWith("script_"))
            return;
        const context = {
            guild: interaction.guild || undefined,
            member: interaction.member || undefined,
            user: user,
            channel: interaction.channel || undefined,
            content: interaction.customId,
            interaction: interaction,
            message: interaction.message,
        };
        this.manager.services.engine.event.emit('buttonClick', context);
    }
}
;

import { Events as DiscordEvents } from 'discord.js';
var BotEvents;
(function (BotEvents) {
    BotEvents["EveryHour"] = "everyHour";
    BotEvents["EveryMinute"] = "everyMinute";
    BotEvents["EveryDay"] = "everyDay";
    BotEvents["ButtonClick"] = "buttonClick";
    BotEvents["SelectMenu"] = "selectMenu";
    BotEvents["ModalSubmit"] = "modalSubmit";
    BotEvents["VoiceJoin"] = "voiceJoin";
    BotEvents["VoiceLeave"] = "voiceLeave";
    BotEvents["BotReady"] = "botReady";
})(BotEvents || (BotEvents = {}));
const Events = {
    ...BotEvents,
    ...DiscordEvents
};
export { Events };

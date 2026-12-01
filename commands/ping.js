const { SlashCommandBuilder } = require('discord.js')

module.exports = 
{
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Checks if the bot is responding'),

    async execute(Interaction)
    {
        await Interaction.reply(`Pong! Latency is ${Interaction.client.ws.ping}ms. `)
    },
}

const { SlashCommandBuilder } = require('discord.js');

// Available gaming platforms (( Mock - JSON API ))
const platforms = {
    pc: {
        name: 'PC',
        about: 'Play on your personal computer.'
    },

    playstation: {
        name: 'PlayStation',
        about: 'Play on your PlayStation console.'
    },

    xbox: {
        name: 'Xbox',
        about: 'Play on your Xbox console.'
    },

    nintendo: {
        name: 'Nintendo Switch',
        about: 'Play on your Nintendo Switch console.'
    },

    vr: {
        name: 'Virtual Reality (VR)',
        about: 'Play in a virtual reality environment.'
    },

    cloud: {
        name: 'Cloud Gaming',
        about: 'Play games streamed from the cloud.'
    }
};

// Exporting the slash command
module.exports = {

    data: new SlashCommandBuilder()
        .setName('platform')
        .setDescription('Get a gaming platform suggestion')

        .addStringOption(option =>
            option
                .setName('platform')
                .setDescription('Choose your gaming platform')
                .setRequired(true)
                .addChoices(
                    { name: 'PC', value: 'pc' },
                    { name: 'PlayStation', value: 'playstation' },
                    { name: 'Xbox', value: 'xbox' },
                    { name: 'Nintendo Switch', value: 'nintendo' },
                    { name: 'Virtual Reality (VR)', value: 'vr' },
                    { name: 'Cloud Gaming', value: 'cloud' }
                )
        ),

    async execute(interaction) {

        // Get the user's selected platform
        const selected = interaction.options.getString('platform');

        // Find that platform in our object
        const selectedPlatform = platforms[selected];

        // Send the response
        await interaction.reply(
            `🎮 **${selectedPlatform.name}**\n${selectedPlatform.about}`
        );

    }

};

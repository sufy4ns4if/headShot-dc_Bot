
const {
    SlashCommandBuilder,
    EmbedBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('View all available bot commands'),

    async execute(interaction) {

        // Get all registered commands from our bot
        const commands = interaction.client.commands;

        // Convert commands into embed fields
        const commandFields = [...commands.values()].map(command => {

            const data = command.data.toJSON();

            // Generate usage instructions
            const options = data.options || [];

            const usage = options.length
                ? options.map(option =>
                    `${option.required ? '<' : '['}${option.name}${option.required ? '>' : ']'}`
                ).join(' ')
                : '';

            // Explain available options
            const optionDetails = options.map(option => {

                let detail = `• \`${option.name}\` — ${option.description}`;

                detail += option.required
                    ? ' **(Required)**'
                    : ' *(Optional)*';

                if (option.choices?.length) {
                    const choices = option.choices
                        .map(choice => `\`${choice.name}\``)
                        .join(', ');

                    detail += `\n  Choices: ${choices}`;
                }

                return detail;

            }).join('\n');

            return {
                name: `/${data.name}`,
                value:
                    `${data.description}\n` +
                    `**Usage:** \`/${data.name}${usage ? ' ' + usage : ''}\`` +
                    (optionDetails ? `\n\n${optionDetails}` : ''),
                inline: false
            };
        });

        // Create help embed
        const helpEmbed = new EmbedBuilder()
            .setColor(0x5865F2)
            .setTitle('BOT COMMAND CENTER')
            .setDescription(
                `Here are all the commands available to you.\n\n` +
                `**Total Commands:** ${commands.size}\n` +
                `**How to use:** Type a command in the chat and follow its options.`
            )
            .addFields(commandFields.slice(0, 25))
            .setFooter({
                text: 'GLASSSPACE • COMMAND DIRECTORY'
            })
            .setTimestamp();

        // Send help menu
        await interaction.reply({
            embeds: [helpEmbed]
        });
    }
};
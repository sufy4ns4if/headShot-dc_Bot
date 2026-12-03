const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

// module.exports = {
// 	data: new SlashCommandBuilder()
// 		.setName('profile')
// 		.setDescription('View your profile'),
// 	async execute(interaction) {
// 		await interaction.reply('Here is your profile!');
// 	}

    // // i dont think were using opts here:)
    // .addUserOption(option =>
    //     option
    //         .setName('user')
    //         .setDescription('Select a user to view their profile')
    //         .setRequired(false)
    // ),

    module.exports =
    {
        data: new SlashCommandBuilder()
            .setName('profile')
            .setDescription('View your Discord profile'),

        async execute(interaction) {

            // Get the user who executed the command
            const user = await interaction.user.fetch();

            // Get user's avatar
            const avatar = user.displayAvatarURL({
                size: 256
            });

            // Create profile embed
            const profileEmbed = new EmbedBuilder()
                .setColor(user.accentColor || 0x5865F2)
                .setTitle(`${user.displayName}'s Profile`)
                .setThumbnail(avatar)
                .addFields(
                    {
                        name: 'Username',
                        value: `@${user.username}`,
                        inline: true
                    },
                    {
                        name: 'Display Name',
                        value: user.displayName,
                        inline: true
                    },
                    {
                        name: 'User ID',
                        value: user.id
                    },
                    {
                        name: 'Account Created',
                        value: `<t:${Math.floor(
                            user.createdTimestamp / 1000
                        )}:D>`,
                        inline: true
                    },
                    {
                        name: 'Bot Account',
                        value: user.bot ? 'Yes' : 'No',
                        inline: true
                    }
                )
                .setFooter({
                    text: 'Discord Profile'
                })
                .setTimestamp();

            // Send profile
            await interaction.reply({
                embeds: [profileEmbed]
            });
        }
    };

const { SlashCommandBuilder } = require('discord.js');

// the initial gaming database
const games = {
    fps: [
        {
            name: 'Titanfall 2',
            description: 'Fast-paced movement, incredible gunplay and giant Titans.'
        },
        {
            name: 'DOOM Eternal',
            description: 'Intense combat, demons and adrenaline-filled action.'
        },
        {
            name: 'Counter-Strike 2',
            description: 'Competitive tactical shooting and teamwork.'
        }
    ],

    rpg: [
        {
            name: 'The Witcher 3',
            description: 'An enormous fantasy world filled with quests and monsters.'
        },
        {
            name: 'Skyrim',
            description: 'Explore a massive fantasy world and create your own adventure.'
        },
        {
            name: 'Assassin\'s Creed Mirage',
            description: 'Stealth, parkour and historical adventures in a rich open world.'
        }
    ],

    survival: [
        {
            name: 'Last of Us',
            description: 'A gripping story of survival in a post apocalyptic world.'
        },
        {
            name: 'Cernobylite',
            description: 'Zombie hords, gun fights, and stealth killing post apocalyptic world.'
        },
        {
            name: 'The Forest',
            description: 'Survive in a mysterious forest filled with dangerous creatures.'
        }
    ],

    racing: [
        {
            name: 'Forza Horizon 6',
            description: 'Explore an open world with beautiful cars and racing events.'
        },
        {
            name: 'Need for Speed Heat',
            description: 'Street racing, customization and intense police chases.'
        },
        {
            name: 'The Crew Motorfest',
            description: 'Open world racing with a variety of vehicles and events.'
        }
    ]
};


// Exporting the slash command
module.exports = {

    data: new SlashCommandBuilder()
        .setName('game')
        .setDescription('Get a random gaming recommendation')

        .addStringOption(option =>
            option
                .setName('genre')
                .setDescription('Choose your preferred gaming genre')
                .setRequired(true)
                .addChoices(
                    { name: 'FPS / Shooter', value: 'fps' },
                    { name: 'RPG', value: 'rpg' },
                    { name: 'Survival', value: 'survival' },
                    { name: 'Racing', value: 'racing' }
                )
        ),

    async execute(interaction) {

        // Get the selected genre
        const genre = interaction.options.getString('genre');

        // Get games belonging to that genre
        const genreGames = games[genre];

        // Select a random game
        const randomIndex = Math.floor( Math.random() * genreGames.length );

        const selectedGame = genreGames[randomIndex];

        // Send recommendation
        await interaction.reply(
            `🎮 **${selectedGame.name}**\n${selectedGame.description}`
        );

    }
};

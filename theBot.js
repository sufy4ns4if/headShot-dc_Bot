const fs = require('node:fs');
const path = require('node:path');

const { Client, Collection, Events, GatewayIntentBits, MessageFlags, REST, Routes } = require('discord.js');

const { token, clientId, guildId, aiChannelId, geminiApiKey } = require('./config.json');
const cleaverbot = require('./utils/ai');


// The discord client 
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});



// 1. Freakin /Slash Commands

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');

const commandFiles = fs.readdirSync(commandsPath)
    .filter(file => file.endsWith('.js'));

for (const file of commandFiles) {

    const command = require(path.join(commandsPath, file));

    if ('data' in command && 'execute' in command) {

        client.commands.set(command.data.name, command);

        console.log(`Loaded command: /${command.data.name}`);

    } else {

        console.log(`[Warning] ${file} is missing "data" or "execute".`);
    }
}


// 2. Deploying /Slash Commands

async function deployCommands() {

    const body = client.commands.map(command => command.data.toJSON());

    const rest = new REST().setToken(token);

    try {

        await rest.put(
            Routes.applicationCommands(clientId),
            { body }
        );

        console.log(`Registered ${body.length} global command(s)`);

        if (guildId && guildId !== '1576191639804838090') {

            await rest.put(
                Routes.applicationGuildCommands(clientId, guildId),
                { body }
            );

            console.log(`Also registered commands to server ${guildId}`);
        }

    } catch (error) {

        console.error("Couldn't register commands.");
        console.error(error);
    }
}

// 3. The Bot Ready Event
// When the client is ready, run this code (only once)

client.once(Events.ClientReady, async readyClient => {

    console.log(`Logged in as ${readyClient.user.tag}`);

    console.log(`Serving ${readyClient.guilds.cache.size} server(s)`);

    await deployCommands();

    console.log('Bot is ready.');
});


// 4. Handle slash commands

client.on(Events.InteractionCreate, async interaction => {

    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);

    if (!command) {

        console.error(`No command matching ${interaction.commandName} was found.`);
        return;
    }

    try {

        await command.execute(interaction);

    } catch (error) {

        console.error(error);

        const errorReply = {
            content: 'Something went wrong running that command.',
            flags: MessageFlags.Ephemeral
        };

        if (interaction.replied || interaction.deferred) {

            await interaction.followUp(errorReply);

        } else {

            await interaction.reply(errorReply);
        }
    }
});



// 1. AI CONVERSATION HISTORY

const conversations = new Map();


// 2. AI MESSAGE HANDLER

client.on(Events.MessageCreate, async message => {

    // Ignore bots
    if (message.author.bot) return;

    // Ignore DMs
    if (!message.guild) return;

    // Only respond in the designated AI channel
    if (!aiChannelId || message.channel.id !== aiChannelId) return;

    // Identify each user's conversation separately
    const conversationId = `${message.guild.id}-${message.author.id}`;

    if (!conversations.has(conversationId)) {

        conversations.set(conversationId, []);
    }

    const conversation = conversations.get(conversationId);

    // Get user's message
    const text = message.content.trim();

    if (!text) return;

    try {

        // Show typing indicator
        await message.channel.sendTyping();

        // Get AI response from Gemini
        const res = await cleaverbot(text, conversation);

        if (!res || typeof res !== 'string') {

            throw new Error('AI returned an invalid response.');
        }

        // Save user message and AI response
        conversation.push(text);
        conversation.push(res);

        // Keep only the latest 20 messages
        if (conversation.length > 20) {

            conversation.splice(0, conversation.length - 20);
        }

        // Discord message limit is 2000 characters
        const chunks = res.match(/[\s\S]{1,2000}/g) || [];

        // Send AI response
        for (let i = 0; i < chunks.length; i++) {

            if (i === 0) {

                await message.reply(chunks[i]);

            } else {

                await message.channel.send(chunks[i]);
            }
        }

    } catch (error) {

        console.error('AI Error:', error);

        await message.reply(
            'Sorry! I encountered an error while generating your response.'
        );
    }
});

//  LOGIN EVERYTHING!
client.login(token);
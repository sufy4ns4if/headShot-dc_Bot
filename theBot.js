const fs = require('node:fs');
const path = require('node:path');
const { Client, Collection, Events, GatewayIntentBits, MessageFlags, REST, Routes } = require('discord.js');
const { token, clientId, guildId } = require('./config.json');


const client = new Client({ intents: [GatewayIntentBits.Guilds] })


client.commands = new Collection() // to instantly find / -> next command ( through map )

const commandsPath = path.join(__dirname, 'commands')
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'))

for (const file of commandFiles)
{
    const command = require(path.join(commandsPath, file))

    if ('data' in command && 'execute' in command) //exists check for data and execute
    {
        client.commands.set( command.data.name, command )
        console.log(`Loaded command: /${command.data.name}`)
    }
    else { //skip commands that are missing properties
        console.log(`[Warning] ${file} is missing "data" or "execute" so it was skipped.`)
    }
}


async function deployCommands()
{
    const body = client.commands.map( command => command.data.toJSON() )
    const rest = new REST().setToken(token)

    try
    {
        await rest.put(Routes.applicationCommands(clientId), {body})
        console.log(`Registered ${body.length} global command(s)`)
        console.log(`global commands can take upto an hour to appear in every server.`)

        if (guildId && guildId !== '1576191639804838090')
        {
            await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body })
            console.log(`Also register to server ${guildId} for instant testing.`)
        }
    }
    catch (error) {
        console.error(`Couldnt register commands, The bot will still start`)
        console.log(error)
    }   
}


client.once(Events.ClientReady, async readyClient => {

    console.log(`Logged in as ${readyClient.user.tag}`)
    console.log(`Serving ${readyClient.guilds.cache.size} server(s)`)

    await deployCommands()

    console.log('Bot is ready.')
})


client.on(Events.InteractionCreate, async Interaction => {
    if (!Interaction.isChatInputCommand()) return

    const command = client.commands.get(Interaction.commandName)

    if (!command)
    {
        console.error(`No command matching ${Interaction.command} was found.`)
        return;
    }

    try
    {
        await command.execute(Interaction)
    }
    catch (error)
    {
        console.error(error)

        const errorReply = {
            content: 'Something went wrong running that command',
            flags: MessageFlags.Ephemeral
        }

        if (Interaction.replied || Interaction.deferred) {
            await Interaction.followUp(errorReply)
        } else {
            await Interaction.reply(errorReply)
        }
    }
});

client.login(token)

// node .\theBot.js
# The Gaming Bot 🎮

A Discord bot built with **JavaScript**, **Node.js**, and **Discord.js v14**, featuring gaming-related slash commands and an AI-powered conversational assistant using Google's Gemini API.


## Features

- `/game` — Get game recommendations.
- `/platform` — Explore gaming platforms.
- `/profile` — View your Discord profile.
- `/help` — Browse available commands.
- **AI Chat** — Have natural conversations with an AI assistant in a designated Discord channel.


## Technologies

- Node.js
- JavaScript
- Discord.js v14
- Google Gemini API


## Installation

1. Clone this repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `config.json` file in the project root:

   ```json
   {
     "token": "YOUR_DISCORD_BOT_TOKEN",
     "clientId": "YOUR_APPLICATION_ID",
     "guildId": "YOUR_SERVER_ID",
     "aiChannelId": "YOUR_AI_CHANNEL_ID",
     "geminiApiKey": "YOUR_GEMINI_API_KEY"
   }
   ```

4. Enable the Message Content Intent in the Discord Developer Portal.
5. Start the bot:

   ```bash
   npm start
   ```


## Security

Never commit your `config.json` or share your API keys and bot token publicly.


## License

ISC - HeadShot Gaming
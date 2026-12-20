require('dotenv').config();
const { REST, Routes } = require('discord.js');
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

rest.put(Routes.applicationGuildCommands(process.env.DISCORD_APP_ID, process.env.GUILD_ID), {
  body: [{ name: 'createkey', description: 'Create a PWF key' }]
}).then(console.log).catch(console.error);   
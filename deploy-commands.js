require('dotenv').config();
const { REST, Routes } = require('discord.js');
const rest = new REST().setToken(process.env.DISCORD_TOKEN);

rest.put(Routes.applicationGuildCommands(process.env.DISCORD_APP_ID, process.env.GUILD_ID), {
  body: [
    {
      name: 'createkey', description: 'Create a license key',
      options: [
        { name: 'days', type: 4, description: 'Duration in days', required: false },
        { name: 'hours', type: 4, description: 'Duration in hours', required: false }
      ]
    },
    {
      name: 'keyinfo', description: 'Look up a key',
      options: [{ name: 'key', type: 3, description: 'The license key', required: true }]
    },
    {
      name: 'bankey', description: 'Ban a key',
      options: [{ name: 'key', type: 3, description: 'The license key', required: true }]
    },
    {
      name: 'unbankey', description: 'Unban a key',
      options: [{ name: 'key', type: 3, description: 'The license key', required: true }]
    },
    {
      name: 'resethwid', description: 'Reset HWID for a key',
      options: [{ name: 'key', type: 3, description: 'The license key', required: true }]
    },
    {
      name: 'addtime', description: 'Add time to a key',
      options: [
        { name: 'key', type: 3, description: 'The license key', required: true },
        { name: 'days', type: 4, description: 'Days to add', required: false }
      ]
    },
    {
      name: 'deletekey', description: 'Delete a key',
      options: [{ name: 'key', type: 3, description: 'The license key', required: true }]
    }
  ]
}).then(console.log).catch(console.error);   
require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== 'createkey') return;

  const res = await fetch('https://pwfauth.com/api/v1/keys', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.PWF_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ duration: 30, max_devices: 1 })
  });
  const data = await res.json();
  await interaction.reply({ content: `Raw: ${JSON.stringify(data)}`, flags: 64 });   
});

client.login(process.env.DISCORD_TOKEN);   
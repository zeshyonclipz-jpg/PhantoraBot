require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

async function pwf(method, url, body) {
  const res = await fetch(`https://pwfauth.com/api/v1/${url}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.PWF_KEY}`,
      'Content-Type': 'application/json'
    },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  return res.json();
}

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  await interaction.deferReply({ flags: 64 });

  switch (interaction.commandName) {
    case 'createkey': {
      const days = interaction.options.getInteger('days');
      const hours = interaction.options.getInteger('hours');
      const body = hours ? { hours, max_devices: 1 } : { duration: days || 30, max_devices: 1 };
      const d = await pwf('POST', 'keys', body);
      await interaction.editReply(`Raw: ${JSON.stringify(d)}`);
      break;
    }
    case 'keyinfo': {
      const key = interaction.options.getString('key');
      const d = await pwf('GET', `keys/${key}`);
      await interaction.editReply(`Raw: ${JSON.stringify(d)}`);
      break;
    }
    case 'bankey': {
      const key = interaction.options.getString('key');
      const d = await pwf('PUT', `keys/${key}/ban`);
      await interaction.editReply(`Raw: ${JSON.stringify(d)}`);
      break;
    }
    case 'unbankey': {
      const key = interaction.options.getString('key');
      const d = await pwf('PUT', `keys/${key}/unban`);
      await interaction.editReply(`Raw: ${JSON.stringify(d)}`);
      break;
    }
    case 'resethwid': {
      const key = interaction.options.getString('key');
      const d = await pwf('PUT', `keys/${key}/reset-hwid`);
      await interaction.editReply(`Raw: ${JSON.stringify(d)}`);
      break;
    }
    case 'addtime': {
      const key = interaction.options.getString('key');
      const days = interaction.options.getInteger('days') || 1;
      const d = await pwf('PUT', `keys/${key}/add-time`, { days });
      await interaction.editReply(`Raw: ${JSON.stringify(d)}`);
      break;
    }
    case 'deletekey': {
      const key = interaction.options.getString('key');
      const d = await pwf('DELETE', `keys/${key}`);
      await interaction.editReply(`Raw: ${JSON.stringify(d)}`);
      break;
    }
  }
});

client.login(process.env.DISCORD_TOKEN);   
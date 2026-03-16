const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: 'ward1.aternos.me',
  port: 35547,
  username: 'AFK_Bot'
})

bot.on('spawn', () => {
  console.log('Bot joined server')

  setInterval(() => {
    bot.setControlState('jump', true)

    setTimeout(() => {
      bot.setControlState('jump', false)
    }, 500)

  }, 30000)

})

bot.on('end', () => {
  console.log('Disconnected, reconnecting...')
  setTimeout(() => process.exit(), 5000)
})

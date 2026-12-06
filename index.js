const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys')
const pino = require('pino')
const fs = require('fs')
const path = require('path')

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session')
  const sock = makeWASocket({ logger: pino({ level: 'silent' }), auth: state })
  sock.ev.on('creds.update', saveCreds)

  if (!sock.authState.creds.registered) {
    setTimeout(async () => {
      try {
        const code = await sock.requestPairingCode('201274066063')
        console.log('الكود بتاعك:', code)
      } catch(e) { console.log('خطأ في الكود:', e.message) }
    }, 3000)
  }

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect } = update
    if (connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      if (shouldReconnect) start()
    } else if (connection === 'open') {
      console.log('✅ WEKA BOT اشتغل!')
    }
  })

  let plugins = []
  const pluginFolder = path.join(__dirname, 'plugins')
  fs.readdirSync(pluginFolder).forEach(file => {
    if (file.endsWith('.js')) {
      try { plugins.push(require(path.join(pluginFolder, file))) } catch(e) {}
    }
  })
  console.log(`تم تحميل ${plugins.length} أمر`)

  sock.ev.on('messages.upsert', async ({ messages }) => {
    const m = messages[0]
    if (!m.message || m.key.fromMe) return
    const text = m.message.conversation || m.message.extendedTextMessage?.text || ''
    const from = m.key.remoteJid
    const reply = (txt) => sock.sendMessage(from, { text: txt }, { quoted: m })
    for (let p of plugins) {
      if (text.trim() === p.name || (p.alias && p.alias.includes(text.trim()))) {
        try { await p.run({ reply, plugins, sock, m, text }) } catch(e) { reply('حصل خطأ: ' + e.message) }
        break
      }
    }
  })
}
start()

import express from 'express'
import { spawn } from 'child_process'

const app = express()
const PORT = process.env.DEV_TRIGGER_PORT || 4000
const SECRET = process.env.DEV_TRIGGER_SECRET

if (!SECRET) {
  console.error('DEV_TRIGGER_SECRET not set. Set DEV_TRIGGER_SECRET and restart this server.')
  process.exit(1)
}

app.use(express.json())

app.post('/start-dev', (req, res) => {
  const provided = req.headers['x-dev-secret'] || (req.body && req.body.secret)
  if (provided !== SECRET) {
    return res.status(403).json({ error: 'Forbidden' })
  }

  try {
    spawn('npm', ['run', 'dev'], { shell: true, stdio: 'inherit' })
    return res.json({ status: 'starting' })
  } catch (err) {
    console.error('Failed to start dev server:', err)
    return res.status(500).json({ error: 'failed to start dev server' })
  }
})

app.get('/', (req, res) => res.send('Dev trigger server running'))

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Dev trigger server listening at http://127.0.0.1:${PORT}`)
})

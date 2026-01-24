import http from 'node:http'
import path from 'node:path'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { getdata } from './getdata.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const PORT = 8000

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml'
}

const server = http.createServer(async (req, res) => {
  if (req.url === '/favicon.ico') {
    res.statusCode = 204
    return res.end()
  }

  // ================= API =================
  if (req.url === '/api') {
    if (req.method === 'GET') {
      try {
        const data = await getdata()
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify(data))
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' })
        res.end('Server Error')
        console.error(err)
      }
      return
    }

    if (req.method === 'POST') {
      try {
        let body = ''
        req.on('data', chunk => { body += chunk })
        req.on('end', async () => {
          const newCard = JSON.parse(body)        // new sighting from form
          const data = await getdata()           // existing sightings
          data.push(newCard)                     // add new sighting

          const pathhelp = path.join(__dirname, 'data', 'data.json')
          await fs.writeFile(pathhelp, JSON.stringify(data, null, 2), 'utf8')

          res.writeHead(201, { 'Content-Type': 'application/json' })
          res.end(JSON.stringify({ message: 'Sighting added successfully' }))
        })
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' })
        res.end('Server Error')
        console.error(err)
      }
      return
    }
  }

  // ================= STATIC FILES =================
  const abspath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url)
  try {
    const content = await fs.readFile(abspath)
    const ext = path.extname(abspath)
    const contentType = mimeTypes[ext] || 'application/octet-stream'

    res.writeHead(200, { 'Content-Type': contentType })
    res.end(content)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('404 - File Not Found')
  }
})

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

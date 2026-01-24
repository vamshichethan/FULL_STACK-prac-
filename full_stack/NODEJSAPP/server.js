import http from 'node:http'
import path from 'node:path'
import fs from 'node:fs/promises'

const PORT = 8000
const __dirname = import.meta.dirname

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

  const pathhelp = path.join(__dirname)
  const abspath = path.join(
    pathhelp,
    req.url === '/' ? 'index.html' : req.url
  )

  try {
    const content = await fs.readFile(abspath)

    const ext = path.extname(abspath)
    const contentType = mimeTypes[ext] || 'application/octet-stream'

    res.statusCode = 200
    res.setHeader('Content-Type', contentType)
    res.end(content)
  } catch {
    res.statusCode = 404
    res.setHeader('Content-Type', 'text/plain')
    res.end('404 - File Not Found')
  }
})

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

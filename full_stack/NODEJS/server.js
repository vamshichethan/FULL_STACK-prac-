import http from 'node:http';
import { getdata } from './db.js';

const port = 8000;

const server = http.createServer(async (req, res) => {
  const urlobj = new URL(req.url, `http://${req.headers.host}`);
  const queryobj = Object.fromEntries(urlobj.searchParams);

  if (urlobj.pathname === '/api/africa' && req.method === 'GET') {
    const data = await getdata();

    // FILTER BASED ON QUERY PARAMS
    const result = data.filter(item => {
      for (let key in queryobj) {
        if (String(item[key]).toLowerCase() !== queryobj[key].toLowerCase()) {
          return false;
        }
      }
      return true;
    });

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result));
  } 
  else {
    res.statusCode = 404;
    res.end('Wrong endpoint');
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

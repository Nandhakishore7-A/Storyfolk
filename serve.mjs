import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const types={html:'text/html',css:'text/css',mjs:'text/javascript',jpg:'image/jpeg',svg:'image/svg+xml'};
createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  const file=path==='/'?'index.html':path.slice(1);
  if(!/^(assets\/)?[a-z0-9-]+\.(html|css|mjs|svg|jpg)$/.test(file)) return res.writeHead(404).end();
  try {
    const body=await readFile(new URL(file,import.meta.url));
    res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store'}).end(body);
  } catch {res.writeHead(404).end()}
}).listen(4319,'127.0.0.1',()=>console.log('http://127.0.0.1:4319/'));

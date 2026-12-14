// Optional loopback preview only. GitHub Pages serves static files in production.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const types={html:'text/html',css:'text/css',mjs:'text/javascript',jpg:'image/jpeg',svg:'image/svg+xml'};
const allowed=new Set(['index.html','style.css','app.mjs','catalog.mjs','founders.mjs','collection.mjs','browser-state.mjs',
  'assets/mark.svg','assets/hero.jpg','assets/founders.jpg','assets/more.jpg','assets/panels.jpg']);
createServer(async(req,res)=>{
  if(req.method!=='GET'&&req.method!=='HEAD')return res.writeHead(405,{Allow:'GET, HEAD'}).end();
  try{
    const path=new URL(req.url,'http://localhost').pathname;
    const file=path==='/'?'index.html':path.slice(1);
    if(!allowed.has(file))return res.writeHead(404).end();
    const body=await readFile(new URL(file,import.meta.url));
    res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff','Content-Length':body.length}).end(req.method==='HEAD'?undefined:body);
  }catch{res.writeHead(404).end()}
}).listen(4319,'127.0.0.1',()=>console.log('http://127.0.0.1:4319/'));

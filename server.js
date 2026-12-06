const http=require('http'),fs=require('fs'),path=require('path');
const TYPES={'.html':'text/html;charset=utf-8','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml'},ALLOWED=new Set(['index.html','manifest.json','icon.svg','sw.js']);

const server=http.createServer((req,res)=>{let f=req.url.split('?')[0].slice(1)||'index.html';
 if(!ALLOWED.has(f)){res.writeHead(404);return res.end('not found')}
 fs.readFile(path.join(__dirname,f),(e,d)=>{if(e){res.writeHead(404);return res.end('not found')}res.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});res.end(d)})});

server.listen(process.env.PORT||3000,()=>console.log('顯示器色度計算伺服器已啟動'));

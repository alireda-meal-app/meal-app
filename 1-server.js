// Tiny family-sync server. No packages needed. Run: node server.js
const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||3000;
const DATA=process.env.DATA_FILE||path.join(__dirname,'data.json');
let db={}; try{db=JSON.parse(fs.readFileSync(DATA,'utf8'))}catch(e){}
const save=()=>{try{fs.writeFileSync(DATA,JSON.stringify(db))}catch(e){console.error(e.message)}};
http.createServer((req,res)=>{
  const m=req.url.match(/^\/api\/room\/([^/?]+)/);
  if(m){
    const code=decodeURIComponent(m[1]).toUpperCase().slice(0,40);
    res.setHeader('Content-Type','application/json');
    if(req.method==='GET'){res.end(JSON.stringify(db[code]?{exists:true,data:db[code]}:{exists:false}));return}
    if(req.method==='PUT'){let b='';req.on('data',c=>{b+=c;if(b.length>2e6)req.destroy()});
      req.on('end',()=>{try{const d=JSON.parse(b);
        if(!db[code]||(d.updatedAt||0)>=(db[code].updatedAt||0)){db[code]=d;save()}
        res.end('{"ok":true}')}catch(e){res.statusCode=400;res.end('{"ok":false}')}});return}
  }
  fs.readFile(path.join(__dirname,'index.html'),(e,d)=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(d)});
}).listen(PORT,()=>console.log('http://localhost:'+PORT));

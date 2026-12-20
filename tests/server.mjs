import {createServer} from 'node:http';
import next from 'next';
let handler,authority;
const server=createServer((req,res)=>{if(req.headers.host!==authority||req.socket.remoteAddress!=='127.0.0.1'){res.writeHead(404);res.end();return;}res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");return handler(req,res);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));authority='127.0.0.1:'+server.address().port;
const app=next({dev:false,hostname:'127.0.0.1',port:server.address().port});await app.prepare();handler=app.getRequestHandler();console.log(JSON.stringify({origin:'http://'+authority}));
process.on('SIGTERM',()=>{server.closeAllConnections();server.close(()=>void app.close().then(()=>process.exit(0)));});

// Servidor local sin dependencias: node servidor.js  (--red para abrirlo desde el celular en la misma Wi-Fi)
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const enRed = process.argv.includes('--red'), PUERTO = enRed ? 8124 : 8123; // puertos distintos para que no choquen

http.createServer((req, res) => {
  const ruta = req.url.split('?')[0];
  if (ruta !== '/' && ruta !== '/index.html') { res.writeHead(404); return res.end(); }
  res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'});
  fs.createReadStream(path.join(__dirname, 'index.html')).pipe(res);
}).listen(PUERTO, enRed ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`En esta computadora: http://localhost:${PUERTO}`);
  if (enRed) for (const lista of Object.values(os.networkInterfaces()))
    for (const i of lista) if (i.family === 'IPv4' && !i.internal) console.log(`En el celular:       http://${i.address}:${PUERTO}`);
});

@echo off
title Okupa Awards 2026 - Servidor Local
echo ====================================================
echo      OKUPA AWARDS 2026 - INICIANDO SERVIDOR
echo ====================================================
echo.
echo Abriendo aplicacion en http://localhost:3000 ...
start http://localhost:3000
node -e "const http = require('http'); const fs = require('fs'); const path = require('path'); const mimeTypes = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' }; const server = http.createServer((req, res) => { const parsedUrl = req.url.split('?')[0]; const filePath = path.join(__dirname, parsedUrl === '/' ? 'index.html' : parsedUrl); const ext = path.extname(filePath); if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) { res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'text/plain' }); res.end(fs.readFileSync(filePath)); } else { res.writeHead(404); res.end('Archivo no encontrado'); } }); server.listen(3000, () => { console.log('Servidor activo en http://localhost:3000 (Presiona Ctrl+C para detener)'); });"
pause

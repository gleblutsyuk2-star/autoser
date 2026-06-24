const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.json': 'application/json',
    '.pdf': 'application/pdf'
};

const server = http.createServer((req, res) => {
    // Basic path resolution
    let filePath = '.' + req.url.split('?')[0]; // strip query strings
    if (filePath === './') {
        filePath = './index.html';
    }

    const extname = String(path.extname(filePath)).toLowerCase();
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';

    // Decode URI component to handle Cyrillic filenames and spaces
    let resolvedPath;
    try {
        resolvedPath = path.resolve(decodeURIComponent(filePath));
    } catch(e) {
        res.writeHead(400);
        res.end('Bad Request');
        return;
    }

    // Security check: ensure path is within directory
    const dirPath = path.resolve('.');
    if (!resolvedPath.startsWith(dirPath)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    fs.readFile(resolvedPath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end('<h1>404 Файл не найден</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end(`Ошибка сервера: ${error.code}`);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`\x1b[32m[DrivePro Server] Сервер успешно запущен!\x1b[0m`);
    console.log(`\x1b[36mАдрес локального хоста: http://localhost:${PORT}/\x1b[0m`);
    console.log(`Для остановки сервера нажмите Ctrl + C в консоли.`);
});

const http = require('http');
const fs = require('fs');
const querystring = require('querystring');
const conexion = require('./db');

const PORT = 3000;

const server = http.createServer((req, res) => {

    // Mostrar formulario
    if (req.method === 'GET' && req.url === '/') {
        fs.readFile('./public/index.html', (err, data) => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data);
            res.end();
        });
    }

    // Recibir formulario y guardar en BD
    if (req.method === 'POST' && req.url === '/enviar') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const datos = querystring.parse(body);

            const sql = 'INSERT INTO usuarios (nombre, email) VALUES (?, ?)';
            conexion.query(sql, [datos.nombre, datos.email], (err) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/html' });
                    res.end('Error al guardar datos');
                    return;
                }

                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(`
                    <h2>Datos guardados correctamente</h2>
                    <p>Nombre: ${datos.nombre}</p>
                    <p>Email: ${datos.email}</p>
                    <a href="/">Volver</a>
                `);
                res.end();
            });
        });
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

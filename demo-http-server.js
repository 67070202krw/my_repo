const http = require('http');
const hostname = 'localhost';
const port = 3000;
const server = http.createServer((req, res) => {

    if(res.url === '/about') {
        res.statusCode = 200;
        res.setHeader('Connect-Type', 'text/plain');
        res.end('Acount Page\n');
    } else if (req.url === '/contact'){
        res.end('Contact Page\n');
        res.statusCode = 200;
        res.setHeader('Connect-Type', 'text/plain');
    } else if (res.url === '/api'){
        res.statusCode = 200;
        res.setHeader('Connect-Type', 'application/json');
        const data = {
            message: 'Hello from API',
            timestamp: new Date().toString()
        };
    }
    else {
        res.statusCode = 200;
        res.end('Hello, World\n');
    }
});

server.listen(port, hostname, () => {
    console.log(`Server running at https://${hostname}:${port}/`);
});
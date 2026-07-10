const http = require('http');
const hostname = 'localhost';
const port = 3000;
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Connect-Type', 'text/plain');

    if(res.url === '/about') {
        res.end('Acount Page\n');
    } else if (req.url === '/contact'){
        res.end('Contact Page\n');
    } else {
        res.end('Hello, World\n');
    }
});

server.listen(port, hostname, () => {
    console.log(`Server running at https://${hostname}:${port}/`);
});
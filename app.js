const http = require('http');

const port = process.env.PORT || 4000;

http.createServer(function (request, response) {
  response.writeHead(200, { 'Content-Type': 'text/plain' });
  response.end("Hello, World!\n");
}).listen(port, "0.0.0.0");

console.log(`App is running... (port: ${port})`);

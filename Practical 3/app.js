var http = require('http');
var Datemodule = require('./currentdate/currentdate');
var port = 8080;
// Create the server and listen to requests on the specified port.
http.createServer(function (request, response) {
    response.writeHead(200, { 'Content-Type': 'text/plain' });
    response.end('Hello Nodejs!! the time now is: ' +
        Datemodule.currentDateTime());
}).listen(port);
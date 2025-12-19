var http = require('http');
var d = new Date();
http.createServer(function (req, res) {
    if (req.url === '/kshitij') {
        res.write('hello this is kshitij');
    }
    if (req.url === '/') {
        res.write('hello this is home page');
    }
    if (req.url === '/datetime') {
        res.write(`current date andd time is: ${d}`);
    }
    res.end();
}).listen(8000);
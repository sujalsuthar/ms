
var http = require('http');
http.createServer(function (req, res) {
if (req.url === '/winter') {
        res.write('Winter is the coldest season of the year in polar and temperate zones');
    }
if (req.url === '/summer') {
        res.write('Summer is the hottest season of the year in polar and temperate zones');
    }s  res.end(); //end the responseon port 8080
console.log('server running at 8080');











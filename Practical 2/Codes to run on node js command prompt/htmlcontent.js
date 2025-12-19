
var express = require('express');

// create a new express server
var app = express();

// serve the files out of ./public as our main files
app.use(express.static(__dirname + '/public'));

app.listen(8000,function() {
  // print a message when the server starts listening
  console.log("server starting on " + 8000);
});

var fs = require('fs');

fs.appendFile('mynewfile2.txt', 'Hello content! my name is ramanpreet', function (err) {
  if (err) throw err;
  console.log('Saved!');
});
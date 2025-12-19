var fs = require('fs');

fs.writeFile('mynewfile2.txt', 'i am not feeling good', function (err) {
  if (err) throw err;
  console.log('Saved!');
});
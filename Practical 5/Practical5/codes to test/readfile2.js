
var fs = require('fs');


  fs.readFile('mynewfile2.txt','utf-8', function(err, data) {

if(err)
{
console.log(err);

}
else
{
    
console.log(data);
}
});
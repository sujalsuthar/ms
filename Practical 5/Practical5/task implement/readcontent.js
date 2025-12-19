const fs = require("fs");
fs.readFile("./user.json",'utf-8',(err, jsonString) => {
  if (err) {
    console.log("File read failed:", err);
    return;
  }
  console.log("File data:", jsonString);
});
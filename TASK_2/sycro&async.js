const fs = require("fs");


console.log("--------------------------------Sync Example Started--------------------------------");
const data = fs.readFileSync("syncFile.txt", "utf-8");
console.log("Sync File Content:", data);
console.log("Sync Example Finished\n");


console.log("--------------------------------Async Example Started--------------------------------");
fs.readFile("syncFile.txt", "utf-8", (err, data) => {
  if (err) throw err;
  console.log("Async File Content:", data);
});
console.log("Async Example Finished");

const fs = require("fs");

fs.appendFileSync("task.txt", "\nThis line was appended using fs.appendFileSync().");
console.log(" Data appended successfully.");

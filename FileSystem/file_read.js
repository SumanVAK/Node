const fs = require("fs");

const data = fs.readFileSync("task.txt", "utf-8");
console.log("File content:\n");
console.log(data);

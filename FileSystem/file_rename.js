const fs = require("fs");
fs.renameSync("task.txt", "completedTask.txt");
console.log(" File renamed successfully to completedTask.txt");


const { read, write } = require('./helper.js');

console.log(process.argv[2]);
const request = process.argv[2];

if(request === "read") {
    read();
} else if (request === "write") {
    write();
} else {
    console.log("read か write を指定してください");
}
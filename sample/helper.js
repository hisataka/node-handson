const fs = require('node:fs');

let person = {
    name: "Mike",
    age: 30
}

const read = function() {
    fs.readFile("sample.json", "utf-8", function(err, data) {
        if (err) {
            console.log("ファイル読み込みエラー");
            console.log(err);
        } else {
            console.log("ファイルの中身：");
            const person = JSON.parse(data);
            console.log(person.age);
        }  
    });
}

const write = function() {
    fs.writeFile("sample.json", JSON.stringify(person), function(err) {
        if (err) {
            console.log("ファイル書き込みエラー");
            console.log(err);
        } else {
            console.log("ファイル書き込み成功");
        }
    });
}

module.exports = {
    read: read,
    write: write
}
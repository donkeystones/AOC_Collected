let fs = require("fs");
var data = fs.readFileSync('./input.txt','utf8');

let dataArr = data.trim()
    .split(/\r?\n/)
    .map(row => [...row]);

let splitter_touched = 0;
for (let i = 0; i < dataArr.length-1;i++) {
    for(let j = 0; j < dataArr[i].length; j++) {
        if(dataArr[i][j] === "S" || dataArr[i][j] === "|"){
            if(dataArr[i+1][j] === ".") dataArr[i+1][j] = "|";
            else if(dataArr[i+1][j] === "^"){
                splitter_touched++;
                dataArr[i+1][j+1] = "|"
                dataArr[i+1][j-1] = "|"
            }
        }
    }
    console.log(dataArr[i].join(""));
};

console.log(splitter_touched);
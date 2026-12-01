let fs = require("fs");
var data = fs.readFileSync('./input.txt','utf8');

let dataArr = data.trim().split(/\r?\n/);

//Part 1

let dataArrCompute = [];

dataArr.forEach((row) => {
    dataArrCompute.push(row.split(" ").filter((a) => a.trim() !== ''));
});

let sum = 0;

for(let i = 0; i < dataArrCompute[0].length; i++){
    if(dataArrCompute[4][i] === "+"){
        sum += parseInt(dataArrCompute[0][i]) + parseInt(dataArrCompute[1][i]) + parseInt(dataArrCompute[2][i]) + parseInt(dataArrCompute[3][i])
    }else {
        sum += parseInt(dataArrCompute[0][i]) * parseInt(dataArrCompute[1][i]) * parseInt(dataArrCompute[2][i]) * parseInt(dataArrCompute[3][i])
    }
}

console.log(sum)

//Part 2
let dataArr2 = data.split(/\r?\n/);
let numbers = [];
let sum2 = 0;
for(let i = dataArr2[4].length-1; i >= 0; i--){
    numbers.push(parseInt(dataArr2[0][i]+dataArr2[1][i]+dataArr2[2][i]+dataArr2[3][i]))
    if(dataArr2[4][i] === "*"){
        sum2 += numbers.reduce((acc,curr) => acc * curr,1);
        i--;
        numbers = [];
    }else if(dataArr2[4][i] === "+"){
        sum2 += numbers.reduce((acc,curr) => acc + curr,0);
        i--;
        numbers = [];
    }
}


console.log(sum2);
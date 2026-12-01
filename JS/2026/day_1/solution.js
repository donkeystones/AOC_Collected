let fs = require("fs");
var data = fs.readFileSync('./input.txt','utf8');

let dataArr = data.trim().split(/\r?\n/);

let frequent_values = [];

dataArr.forEach(element => {
    let idx = frequent_values.findIndex((value) => value.num === parseInt(element));
    if(idx === -1){
        frequent_values.push({num: parseInt(element), occurance: 1});
    }else{
        frequent_values[idx].occurance += 1;
    }
});


frequent_values.sort((a,b) => b.occurance - a.occurance);

let sum = frequent_values[0].num * frequent_values[1].num * frequent_values[2].num;

console.log(sum);


frequent_values.sort((a,b) => a.occurance - b.occurance);

let sum2 = frequent_values[0].num * frequent_values[1].num * frequent_values[2].num;

console.log(sum2);
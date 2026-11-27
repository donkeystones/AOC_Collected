let fs = require("fs");
var data = fs.readFileSync('./input.txt','utf8');

let dataArr = data.trim().split(/\r?\n/);

let ranges = [];
let numbers = [];

//Part 1
let totalFresh = 0;

for (let i = 0; i < dataArr.length; i++){
    if(dataArr[i].match(/\d+-\d+/)){
        //Collect ranges
        let range = getRange(dataArr[i])
        ranges.push({max: range.max, min: range.min});
    }else if(dataArr[i].match(/\d+/)){
        //Collect number
        numbers.push(parseInt(dataArr[i]))
    }
}

console.log(ranges);

for(let numIdx = 0; numIdx < numbers.length; numIdx++){
    for (const range of ranges){
        if(numbers[numIdx] >= range.min && numbers[numIdx] <= range.max){
            totalFresh++;
            break;
        }
    }
}

console.log(totalFresh);

function getRange(str){
    let range = str.split("-");
        let max = 0;
        let min = 0;
        if(range[0] < range[1]){
            max = range[1];
            min = range[0];
        }else {
            max = range[0];
            min = range[1];
        }
        return {max: max, min: min}
}

//Part 2
let total_fresh_numbers = 0;
let max_fresh = ranges[0].max;
let min_fresh = ranges[0].min;

for(const range of ranges){
    if(max_fresh < range.max) max_fresh = range.max;
    if(min_fresh > range.min) min_fresh = range.min;
}

console.log(max_fresh-min_fresh);
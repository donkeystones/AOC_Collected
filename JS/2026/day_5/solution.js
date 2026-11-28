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
        let max = BigInt(0);
        let min = BigInt(0);
        if(BigInt(range[0]) < BigInt(range[1])){
            max = BigInt(range[1]);
            min = BigInt(range[0]);
        }else {
            max = BigInt(range[0]);
            min = BigInt(range[1]);
        }
        return {max: max, min: min}
}

//Part 2
let revised_ranges = ranges;
revised_ranges.sort((a, b) => {
    if (a.min < b.min) return -1;
    if (a.min > b.min) return 1;
    return 0;
});
for(let i = 0; i < revised_ranges.length-1; i++) {
    for(let j = i + 1; j < revised_ranges.length; j++){
        if (revised_ranges[i].max >= revised_ranges[j].min) {
            if(revised_ranges[i].max < revised_ranges[j].max){
                revised_ranges[i].max = revised_ranges[j].max;
                revised_ranges.splice(j,1);
                j--;
            }else if(revised_ranges[i].min <= revised_ranges[j].min && revised_ranges[i].max >= revised_ranges[j].max){
                revised_ranges.splice(j,1);
                j--;
            }
        }
    }
};

let sum = BigInt(0);

revised_ranges.forEach((range) => {
    sum += BigInt(BigInt(range.max) - BigInt(range.min) + BigInt(1));
})

console.log(sum);

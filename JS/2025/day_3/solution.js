let fs = require("fs");
var data = fs.readFileSync('./input.txt','utf8');

//Part 1
let dataArr = data.trim().split(/\r?\n/);

let sum = 0;
for(let bank = 0; bank < dataArr.length; bank++){
    let maxBank = 0;
    for(let i = 0; i < dataArr[bank].length-1; i++){
        for (let j = i+1; j < dataArr[bank].length; j++){
            //Take the number from dataArr[bank][i] and dataArr[bank][j] and place them next to each other to make a number, compare if that number is greater tham maxBank
            let currentBank = parseInt(dataArr[bank][i] + dataArr[bank][j]);
            if(currentBank > maxBank){
                maxBank = currentBank;
            }
        }
    }
    sum += maxBank;
}
console.log(sum);

//Part 2
function getMaxNumberInString(str, size) {
    let selected = "";
    let selectedIndex = 0;

    while (selected.length < size) {
        let maxIndex = str.length - (size - selected.length);
        let maxIndexFound = selectedIndex;

        for (let i = selectedIndex; i <= maxIndex; i++) {
            if (str[maxIndexFound] < str[i]) {
                maxIndexFound = i;
            }
        }

        selected += str[maxIndexFound];
        selectedIndex = maxIndexFound + 1;
    }

    return selected;
}

let sumPart2 = BigInt(0);
dataArr.forEach(bank => {
    sumPart2 += BigInt(getMaxNumberInString(bank, 12))
})

console.log(sumPart2);
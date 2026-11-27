let fs = require("fs");
var data = fs.readFileSync('./input.txt','utf8');

let dataArr = data.trim().split(/\r?\n/);
let accessableRollCoords = [];

function accessableRolls(map, maxAdjecent){
    let accessableRoll = 0;
    for(let y = 0; y < map.length; y++){
        for(let x = 0; x < map[y].length; x++){
            if(map[y][x] === "@" && getAdjecentRollAmount(map,y,x) < maxAdjecent){
                accessableRoll++;
                accessableRollCoords.push({y: y, x: x})
            }
        }
    }
    return accessableRoll;
}

function accessableRollsV2(map, maxAdjecent){
    let mapTemp = map;
    let totalAccessableRoll = 0;
    let currentAccessableRoll = 0;
    do {
        currentAccessableRoll = 0;
        for(let y = 0; y < mapTemp.length; y++){
            for(let x = 0; x < mapTemp[y].length; x++){
                if(mapTemp[y][x] === "@" && getAdjecentRollAmount(mapTemp,y,x) < maxAdjecent){
                    currentAccessableRoll++;
                    accessableRollCoords.push({y: y, x: x})
                }
            }
        }

        totalAccessableRoll += currentAccessableRoll;
        mapTemp = updateMap(mapTemp,accessableRollCoords);
        accessableRollCoords = [];
        
    } while(currentAccessableRoll > 0);
    return totalAccessableRoll;
}

function getAdjecentRollAmount(map, startY, startX){
    let adjecent = 0;
    for(let checkY = startY-1; checkY <= startY+1; checkY++){
        for (let checkX = startX -1; checkX <= startX+1; checkX++){
            if(checkY >= 0 && checkX >= 0 &&
                checkY < map.length && checkX < map[checkY].length &&
                (checkY !== startY || checkX !== startX)){
                if(map[checkY][checkX] === "@") adjecent++;
            }
        }
    }
    return adjecent;
}

function updateMap(map, accessCoords){
    let adjustedMap = map.map((row, y) => {
        let yedit = row.split("");

        for(let coord of accessCoords){
            if(coord.y === y){
                yedit[coord.x] = ".";
            }
        }

        return yedit.join("");
    });

    return adjustedMap;
}

function display_map(map){
    let adjustedMap = map.map((row, y) => {
        let yedit = row.split("");

        for(let coord of accessableRollCoords){
            if(coord.y === y){
                yedit[coord.x] = "X";
            }
        }

        return yedit.join("");
    });

    console.log(adjustedMap.join("\n"));
}



console.log(accessableRolls(dataArr, 4));
console.log(accessableRollsV2(dataArr,4));
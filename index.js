const fs = require('fs');
const path = require('path');

const itemsPath = path.join(__dirname, 'items.json');
const itemsData = fs.readFileSync(itemsPath, 'utf-8');
const items = JSON.parse(itemsData);

console.log(items.Scattergun);
const name = "Scattergun"
console.log(items[name]);



while("game's not over"){
    //gameloop

    //ask for player input

    //give feedback
}
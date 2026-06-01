import fs from 'fs'
import colors from 'colors';

const allText = fs.readFileSync('products.txt', 'utf-8');
const productsList = allText.split('\n');
const myColors = ["magenta", "red", "yellow", "blue", "brightCyan"];

for (let i = 0; i < productsList.length; i++) {
    const element = productsList[i].trim();
    console.log(element[myColors[i]]);
    
}


colors.setTheme({
    greenStyle: ["green", "underline"]
});

console.log(allText.greenStyle);

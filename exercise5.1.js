import pad from 'left-pad';
import fs from 'fs'
import { titleCase } from 'title-case'; 

let myText = "";
for (let i = 1; i <= 15; i++) {
    let str = "hello world";
    if(i % 2 == 0)
    {
        str = titleCase(str);
    }

    const paddedLine = pad(str, str.length + i, " ");
    console.log(paddedLine);
    myText += paddedLine + "\n";
}



fs.writeFileSync('output.txt', myText, 'utf-8');
console.log("The file is saved in the following path:", process.cwd());

// ההערה מסמלת שהחבילה מיושנת, אינה נתמכת יותר, ולא מומלץ להשתמש בה

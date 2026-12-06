const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let input = [];

rl.on('line', function (line) {
    input = [line];
}).on('close',function(){
    str = input[0];
    let i = 0;
    let len = str.length;
    while(i < len)
    {
        console.log(str[i]);
        i++;
    }
});
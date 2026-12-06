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
    let res = "";
    while(str[i])
    {
        if (str[i] >= 'a' && str[i] <= 'z')
            res += str[i].toUpperCase();
        else if (str[i] >= 'A' && str[i] <= 'Z')
            res += str[i].toLowerCase();
        else
            res += str[i];
        i++;
    }
    console.log(res);
});
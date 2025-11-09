var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var T = parseInt(input[0]);
for (var i = 1; i <= T; i++) {
    console.log(input[i]);
}
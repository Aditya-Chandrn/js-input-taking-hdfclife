var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var num = parseInt(input[0]);
console.log(num + 1);
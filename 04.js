var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var N = parseInt(input[0]);
var str = input[1];
console.log(str);
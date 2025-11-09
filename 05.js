var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var str = input[0];
console.log(str);
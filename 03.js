var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var N = parseInt(input[0]);
var arr = input[1].split(' ').map(Number);
var result = [];
for (var i = 0; i < N; i++) {
    result.push(arr[i] + 1);
}
console.log(result.join(' '));
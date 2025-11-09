var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var N = parseInt(input[0]);
for (var i = 1; i <= N; i++) {
    var row = input[i].split(' ').map(Number);
    var resultRow = [];
    for (var j = 0; j < N; j++) {
        resultRow.push(row[j] + 1);
    }
    console.log(resultRow.join(' '));
}
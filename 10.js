var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var dims = input[0].split(' ').map(Number);
var N = dims[0];
var M = dims[1];
for (var i = 1; i <= N; i++) {
    var row = input[i].split(' ').map(Number);
    var resultRow = [];
    for (var j = 0; j < M; j++) {
        resultRow.push(row[j] + 1);
    }
    console.log(resultRow.join(' '));
}
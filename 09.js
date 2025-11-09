var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var T = parseInt(input[0]);
var lineIndex = 1;
for (var t = 0; t < T; t++) {
    var N = parseInt(input[lineIndex]);
    lineIndex++;
    for (var i = 0; i < N; i++) {
        var row = input[lineIndex].split(' ').map(Number);
        lineIndex++;
        var resultRow = [];
        for (var j = 0; j < N; j++) {
            resultRow.push(row[j] + 1);
        }
        console.log(resultRow.join(' '));
    }
}
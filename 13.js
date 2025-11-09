var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var T = parseInt(input[0]);
var lineIndex = 1;
for (var t = 0; t < T; t++) {
    var [N, K] = input[lineIndex].split(' ').map(Number);
    lineIndex++;
    var arr = input[lineIndex].split(' ').map(Number);
    lineIndex++;
    
    var result = [];
    for (var i = 0; i < N; i++) {
        result.push(arr[i] + K);
    }
    console.log(result.join(' '));
}
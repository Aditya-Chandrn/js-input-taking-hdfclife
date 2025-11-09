var fs = require('fs');
var input = fs.readFileSync('/dev/stdin').toString().trim().split('\n');
var nums = input[0].split(' ').map(Number);
for (var i = 0; i < nums.length; i++) {
    console.log(nums[i] + 1);
}
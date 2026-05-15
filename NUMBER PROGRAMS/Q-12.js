// Sum of Middle Digits

// Example
// 12345

// Middle digits
// 2+3+4 = 9

let num = 5111115;

num = Math.floor(num/10);
let sum = 0;
while(num > 10){
    sum += num%10;
    num = Math.floor(num/10);
}

console.log(sum);
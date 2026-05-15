// Sum of Digits
// Example

// Number = 123

// Sum =
// 1+2+3 = 6

let number = 123;
let digit;
let temp = 123;
let sum = 0;

while(temp > 0){
    digit = temp%10;
    temp = Math.floor(temp/10);
    sum+=digit
}

console.log(sum);
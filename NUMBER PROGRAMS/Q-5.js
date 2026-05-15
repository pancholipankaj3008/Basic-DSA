// Reverse Number

// Example
// 123 → 321


let number = 123;
let temp = number;
let reverse = 0;
let digit ;

while(temp > 0){
    digit = temp % 10;
    temp = Math.floor(temp/10);
    reverse = reverse * 10 + digit
}

console.log(reverse)
// Armstrong Number

// Definition

// Armstrong number me digits ka cube sum number ke equal hota hai.

// Example
// 153

// 1³ + 5³ + 3³ = 153

let n = 9474;
let power = String(n).length;
let temp = n;
let sum = 0;

while(temp > 0){
    let digit = temp % 10;
    sum += digit ** power
    temp = Math.floor(temp/10);
}

console.log(sum === n ? "Armstrong" : "Not Armstrong")


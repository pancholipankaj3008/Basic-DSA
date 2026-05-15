// Sum of First and Last Digit

// Example
// 1234

// 1 + 4 = 5


let num = 41265134454;

let last = num % 10;

while(num >= 10){
    num = Math.floor(num/10);
}

console.log(last+num)
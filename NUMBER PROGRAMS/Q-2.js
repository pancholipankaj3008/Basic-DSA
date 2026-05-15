// Swapping without third variable
// Logic

// Addition aur subtraction ka use karke swap karte hain.


let a = 5;
let b = 1;

console.log(`before swap a=${a}, b=${b}`)
a = a+b;
b = a-b;
a = a-b;

console.log(`aftwr swap a=${a}, b=${b}`)
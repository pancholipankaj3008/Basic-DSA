// Union of Arrays (JavaScript)

// Union means:

// Dono arrays ke saare UNIQUE elements

let arr1 = [1,2,3,4];
let arr2 = [3,4,5,6];


let Union = [...new Set([...arr1,...arr2])];

console.log(Union);
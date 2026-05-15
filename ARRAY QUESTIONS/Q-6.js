// Second Largest Element

let arr=[10,20,5,8];
let sorted = [...arr];
sorted.sort((a,b)=>b-a,0);

console.log(sorted[1]);
console.log(arr);


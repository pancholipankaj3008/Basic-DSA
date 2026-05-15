// Intersection of Arrays (JavaScript)

// Intersection means:

// Jo elements dono arrays me common ho

let arr1 = [1,2,3,4];
let arr2 = [3,4,5,6];


let set1 = new Set(arr1);

let result = [];

for(let v of arr2){
    if(set1.has(v)){
        result.push(v);
    }
}

console.log(...result)
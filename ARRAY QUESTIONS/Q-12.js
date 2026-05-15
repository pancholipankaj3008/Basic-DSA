// Find Duplicate

let arr=[1,3,4,2,3,3,4];
let seen = new Set();
let duplicate = new Set();

for(let v of arr){
    if(seen.has(v)){
        duplicate.add(v);
    }else{
        seen.add(v);
    }
}

console.log(...duplicate);

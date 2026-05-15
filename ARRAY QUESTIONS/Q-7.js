// Remove Duplicate

// let arr = [1,2,2,4,3,5,4,3]

// let unique = [...new Set(arr)];


// console.log(unique);


let arr = [1,2,2,4,3,5,4,3];

let unique = arr.filter((v,i)=>{
    if(arr.indexOf(v) === i){
        return v;
    }
})

console.log(unique);
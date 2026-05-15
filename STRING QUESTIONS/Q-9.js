// Longest Word

let str="I love javascript programming";

let arr = str.split(" ");

let longest = ""

for(let v of arr){
    if(v.length > longest.length){
        longest = v;
    }
}

console.log(longest);
// Count Vowels and Consonants

let str="hello";
let Vowels = "aeiou";
let count = 0;

// for(let i of str){
//     if(Vowels.includes(i)){
//         count++;
//     }

// }

let left = 0;
let right = str.length - 1;

while(left < right){
    if(Vowels.includes(str[left])){
        count++;
    }
    if(Vowels.includes(str[right])){
        count++;
    }
    left++
    right--
    }

console.log(count);
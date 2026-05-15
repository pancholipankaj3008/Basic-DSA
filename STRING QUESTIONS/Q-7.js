// Anagram Check

function checkAnagram(a1,a2){

    return a1.split("").sort().join("") === a2.split("").sort().join("")
}

let a="listen";

let b="silent";



console.log(checkAnagram(a,b));

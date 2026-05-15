// Palindrome String

let str="madam";

let rev = str.split("").reverse().join("");

if(str === rev){
    console.log("Is Palindrome")
}else{
    console.log("Is not Palindrome")
}
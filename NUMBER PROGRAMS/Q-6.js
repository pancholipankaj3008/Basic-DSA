// Palindrome Number

// Definition:
// Jo number reverse karne par same aaye.

// Example
// 121, 1331


let number = 121121;
let temp = number;
let digit = 0 ;
let rev = 0;

while(temp > 0){
    digit = temp%10;
    temp = Math.floor(temp/10);
    rev = rev * 10 + digit;
}


if(rev === number){
    console.log("Is Palindrome");
}else{
    console.log("Is not Palindrome");
}
// Prime Number

// Definition:
// Prime number wo hota hai jo sirf 1 aur khud se divide ho.

// Example
// 2,3,5,7

let n = 7;
let prime = true;

for(let i = 2 ; i < n ; i++){
    if(n % i == 0){
        prime = false
    }
}

console.log(prime)
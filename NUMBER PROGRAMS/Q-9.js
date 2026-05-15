// Factorial

// Example
// 5! = 5×4×3×2×1 = 120


// let n = 5;
// let fact = 1;
// for(let i = 1; i <= n; i++){
//     fact*= i;
// }

// console.log(fact);


// recursion
function recursion(n){
    if(n == 0 || n == 1){
        return 1
    }

    return n * recursion(n-1)
}

console.log(recursion(5));
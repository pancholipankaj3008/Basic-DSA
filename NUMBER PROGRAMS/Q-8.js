// Fibonacci Series

// Definition

// Series jisme har next number previous two numbers ka sum hota hai.

// Example

// 0 1 1 2 3 5 8

// let n = 10 ;
// let a = 0
// let b = 1

// for(let i = 1 ; i <= n ; i++){
//     console.log(a);
//     let temp = a+b;
//     a = b
//     b = temp
// }

//Recursion

function Fibonacci(f,s,n){
    if(n <= 0){
        return
    }

    console.log(f);

    Fibonacci(s,f+s,n-1)

}

Fibonacci(0,1,5);
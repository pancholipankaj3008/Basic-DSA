// Move Zeros to End

let arr=[0,1,2,0,3,0];

let j = 0;

for(let i = 0 ; i < arr.length ; i++){
    if(arr[i] !== 0){
        [arr[j], arr[i]] = [arr[i], arr[j]];
        j++
    }
}

console.log(arr);

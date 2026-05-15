// Pair With Given Sum

let arr=[2,7,11,15];

let target=18;

let left = 0;
let right = arr.length-1;


while(left < right){
    let sum = arr[left] + arr[right];
    
    if(target > sum){
        left++;
    }
    if(target < sum){
        right--;
    }
    if(sum == target){
        console.log([left,right]);
        break
    }else{
        console.log("no match Found")
    }
}

// console.log(sum);
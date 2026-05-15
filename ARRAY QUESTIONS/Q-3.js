// Check Sorted Array


function isSorted(arr){

    let sorted = true;
    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i] > arr[i+1]){
            sorted = false
            return sorted;
        }
    }
return sorted;
}

let arr=[1,2,3,4];

// console.log(isSorted(arr));

let sorted = arr.sort((a,b)=> b-a);

console.log(sorted);
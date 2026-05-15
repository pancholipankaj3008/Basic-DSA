// Rotate Array by K

function RotateArr(arr,k){
    k = k % arr.length;

    Reverse(arr,0,arr.length-1);
    Reverse(arr,0,k-1);
    Reverse(arr,k,arr.length-1);

    return arr;


}

function Reverse(arr,start,end){
    while(start<end){
        [arr[start], arr[end]] = [arr[end], arr[start]]
        start++;
        end--
    }
}

let arr = [1,2,3,4,5,6,7]
let k = 3

console.log(RotateArr(arr,k));

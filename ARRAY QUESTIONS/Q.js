let arr = [1,2,5,4,5,6,5, 4, 2,2,1];

let map = new Map();

for(let v of arr){

    map.set(v,(map.get(v)||0)+1)
}

let maparr = [...map].sort((a,b)=> b[1]-a[1]);


console.log(maparr.slice(0,2));

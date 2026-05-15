// Character Frequency

let str="hello";

let freq = {};


for(let v of str){
    // if(freq[v]){
    //     freq[v]++;
    // }else{
    //     freq[v]=1;
    // }

    freq[v]= (freq[v]||0)+1

}

console.log(freq);
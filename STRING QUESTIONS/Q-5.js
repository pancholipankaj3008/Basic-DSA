// First Non Repeating Character

let str="aabbcd";

for(let ch of str){
    if(str.indexOf(ch)===str.lastIndexOf(ch)){
        console.log(ch);
        break;
    }
}


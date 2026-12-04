function stringChop(str, size) {
  // your code here
  let result = [];

  if(str !== null) {
    for(let i=0; i<=str.length-1; i += size) {
    let stringAdd = '';
    for(let j=i; j<i+size && j<=str.length-1; j++) {
        stringAdd += str[j];
    }
    result.push(stringAdd)
  }
  }
  
  return result;
}

// Do not change the code below
const str = prompt("Enter String.");
const size = prompt("Enter Chunk Size.");
alert(stringChop(str, size));
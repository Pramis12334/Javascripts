//this function repeatString without using a .repeat() method
function repeatStringNumTimes(string,number){
  let repeatString = "";
  for(let i =0; i<number; i++){
    repeatString+= string;
  }
  return repeatString;
}
console.log(repeatStringNumTimes("hi",2));
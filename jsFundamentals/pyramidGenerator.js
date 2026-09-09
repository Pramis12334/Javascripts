function pyramid(char,rows,bool){
  let result = "\n";
  for(let i = 0; i<rows; i++){
    let spaces;
    let characters;
    if(bool===false){
      result+= " ".repeat(rows-i-1);
    result+= char.repeat(2*i+1);
    } else{
      result+= " ".repeat(i);
    result+= char.repeat(2*(rows-i)-1);
    }
    
    result+= "\n"
  }
  return result;
}
console.log(pyramid("p", 5, true));
console.log(pyramid("o", 4, false));
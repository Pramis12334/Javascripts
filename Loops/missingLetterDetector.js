function fearNotLetter(string){
  const letter = "abcdefghijklmnopqrstuvwxyz";
  for(let i =0;i<string.length; i++){
    let index = letter.indexOf(string[0]);
    if(letter[i+index] !== string[i]){
      return letter[i+index];
    }
  }
}

console.log(fearNotLetter("bcdefghj"));
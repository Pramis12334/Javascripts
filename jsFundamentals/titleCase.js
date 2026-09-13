function titleCase(sentence){
  let sentenceCase = sentence.split(" ");
  let caseCap = "";
  for(let i =0; i<sentenceCase.length; i++){
    caseCap += sentenceCase[i][0].toUpperCase()+ sentenceCase[i].slice(1).toLowerCase() ;
    if(i<sentenceCase.length-1){
      caseCap += " ";
    }
  }
  return caseCap;
}
console.log(titleCase("I like to code"));
console.log(titleCase("I'm a little tea pot"));
console.log(titleCase("sHoRt AnD sToUt"));
 console.log(titleCase("HERE IS MY HANDLE HERE IS MY SPOUT"));
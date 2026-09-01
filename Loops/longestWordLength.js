function findLongestWordLength(sentence){
  let word = sentence.split(" ");
  let longestWord = "";
  for(let i=0; i<word.length;i++){
    if(longestWord.length < word[i].length){
      longestWord = word[i];
    }
  }
  return longestWord.length;
}
findLongestWordLength("The quick brown fox jumped over the lazy dog");

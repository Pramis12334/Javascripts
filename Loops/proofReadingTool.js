function isPalindrome(word){
    for(let i = 0; i<word.length; i++){
      for(let j = word.length-1; j>=0; j--){
        if(word[i].toLowerCase() === word[j].toLowerCase()){
          return true;
        }
        return false;
      }
  }
}

function findPalindromeBreaks(words){
  let nonPalindrome = [];
  if(words.length === 0){
    return nonPalindrome;
  }
  for(let i = 0; i<words.length; i++){
    let check = isPalindrome(words[i]);
    if(check === false){
      nonPalindrome.push(i);
    }
  }
  return nonPalindrome;
}

function findRepeatedPhrases(words,phraseLength){
  let repeatedIndices = [];
  let phrases = [];
  if(phraseLength>=words.length){
    return repeatedIndices;
  }
  for(let i = 0; i<=words.length-phraseLength; i++){
    const phrase = words.slice(i,i+phraseLength).join("");
    phrases.push(phrase);
  }
  for(let i = 0; i< phrases.length; i++){
    for(let j=i+1; j<phrases.length; j++){
      if(phrases[i] === phrases[j]){
        repeatedIndices.push(i,j);
      }
    }
  }
 
  return repeatedIndices;
}

function analyzeTexts(texts,phraseLength){
  let result = [];
  if(texts.length === 0){
    return result;
  }
  for(let i =0; i<texts.length; i++){
    let text = texts[i];
  result.push({
    repeatedPhrases : findRepeatedPhrases(text,phraseLength),
    palindromeBreaks : findPalindromeBreaks(text)
  });
  }
  return result;
}
console.log(analyzeTexts( [
  ["level", "hello", "racecar"],
  ["cat", "noon", "dog"]
],2));
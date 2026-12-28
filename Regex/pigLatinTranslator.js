function translatePigLatin(s){
  const vowel = "aeiou";
  let vowelIndex = 0;
  if(vowel.includes(s[0])){
    return s + "way";
  }
  for(let i =0;i<s.length; i++){
    if(vowel.includes(s[i])){
      vowelIndex = i;
      break;
    }
  }
  return s.slice(vowelIndex) + s.slice(0,vowelIndex) + "ay";

}

console.log(translatePigLatin("rhythm"));
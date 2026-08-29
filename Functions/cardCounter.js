let count = 0;

function cardCounter(card) {
  if(card>=2 && card<=6) {
    count++;
    
   return count>0 ? `${count} Bet` : `${count} Hold`;
  } else if(card>=7 && card<=9) {
    
   return count>0 ? `${count} Bet` : `${count} Hold`;
  } else if(card === 10 || card === "J" || card ==="Q" || card ==="K" || card === "A" ) {
    count--;
   return count>0 ? `${count} Bet` : `${count} Hold`;
  }
}
console.log(cardCounter(3));
console.log(cardCounter(2));
console.log(cardCounter("A"));
console.log(cardCounter(10));
console.log(cardCounter("K"));

function mutation(array){
  for(const char of array[1].toLowerCase()){
    if(!array[0].toLowerCase().includes(char)){
      return false;
    }
  }
  return true;
}
console.log(mutation(["hello", "Hello"]));
console.log(mutation(["zyxwvutsrqponmlkjihgfedcba", "qrstu"]));
function sumAll(numbers){
  let sum = 0;
  let op;
  for(let i =0; i<=numbers.length; i++){
    if(numbers[i] > numbers[i+1]){
      for(let j = numbers[i+1]; j<=numbers[i]; j++){
        sum += j;
      }
    } else {
      for(let j = numbers[i]; j<=numbers[i+1]; j++){
        sum+= j;
      }
    }
  }
  return sum;
}
console.log(sumAll([1,4]));
console.log(sumAll([4, 1]));
console.log(sumAll([5, 10]));
console.log(sumAll([10, 5]));
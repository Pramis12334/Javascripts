function largestOfAll(numbers){
  const largestArray = [];
  for(let i = 0; i<numbers.length; i++){
    let largest;
    for(let j = 0; j<numbers[i].length; j++){
      if(numbers[i][j] >largest || !largest){
        largest=numbers[i][j];
      }
      largestArray[i]= largest;
    }
  }
  return largestArray;
}

console.log(largestOfAll([[17, 23, 25, 12], [25, 7, 34, 48], [4, -10, 18, 21], [-72, -3, -17, -10]]));
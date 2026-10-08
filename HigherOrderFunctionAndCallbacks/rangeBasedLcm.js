function smallestCommons(array){
  array.sort((a,b) => a-b);

  function gcd(a,b){
    while(b){
      [a, b] = [b, a%b];
    }
    return a;
  }
  function lcm(a,b){
    return (a*b)/gcd(a,b);
  }

  let result = array[0];

  for(let i= array[0]+1; i<=array[1]; i++){ 
    result = lcm(result,i);
  }
  return result;
}

console.log(smallestCommons([1, 2]));
console.log(smallestCommons([5, 1]));
console.log(smallestCommons([2, 10]));
console.log(smallestCommons([1, 13]));
function steamrollArray(nested){
  let flattened = [];

  function flatten(nest){
    for(let item of nest){
    if(Array.isArray(item)){
      flatten(item);
    } else {
    flattened.push(item);
    }
  }
  }
  flatten(nested);
  return flattened;
}

console.log(steamrollArray([[1], [], [2, [3]]]));
console.log(steamrollArray([1, [2], [3, [[4]]]]));
console.log(steamrollArray([1, {}, [3, [[4]]]]));
function chunkArrayInGroups(array,size){
  let modifiedArray = [];
  for(let i = 0; i<array.length; i+=size){
    modifiedArray.push(array.slice(i,i+size)); 
  }
  return modifiedArray;
}
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 3));
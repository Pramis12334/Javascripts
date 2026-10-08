function diffArray(array1,array2){
  return [...array1.filter(a => !array2.includes(a)),
  ...array2.filter(a => !array1.includes(a))
   ];
  
}
console.log(diffArray(["hello","latrine"],["latrine","kiss"]));
console.log(diffArray(["diorite", "andesite", "grass", "dirt", "pink wool", "dead shrub"], ["diorite", "andesite", "grass", "dirt", "dead shrub"]));
console.log(diffArray(["diorite", "andesite", "grass", "dirt", "pink wool", "dead shrub"], ["andesite", "grass", "dirt", "dead shrub"]));
console.log(diffArray([], ["apple", "banana"]));
console.log(diffArray([], []));
const numbers = [1,2,3,4,5];

numbers.forEach(function(number){
    console.log( number * 4);
});

numbers.forEach((number,index,array) => {
    console.log( number , index, array);
});
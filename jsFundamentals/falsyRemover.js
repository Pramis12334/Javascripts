function falsyRemover(values){
    return values.filter(Boolean);
}

console.log(falsyRemover([1,"",undefined,null,"hii"]));
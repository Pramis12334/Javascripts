function pairElement(strings){
  let pair = [];
  for(let i =0; i<strings.length; i++){
    if(strings[i] === "A"){
      pair.push(["A","T"]);
    } else if(strings[i] === "T"){
      pair.push(["T","A"]);
    } else if(strings[i] === "C"){
      pair.push(["C","G"]);
    } else if(strings[i] === "G"){
      pair.push(["G","C"]);
    }
  }
  return pair;
}
console.log(pairElement("ATCGA"));
console.log(pairElement("TTGAG"));
console.log(pairElement("CTCTA"));
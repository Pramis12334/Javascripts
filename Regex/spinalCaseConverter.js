function spinalCase(s){
  let regex = /([a-z])([A-Z])/g;
  let matches = s.replace(regex,"$1 $2").replace(/[\s_]+/g,"-").toLowerCase();
  return matches;
}
console.log(spinalCase("AllThe-small Things"));
function myReplace(s,w,rw){
  const upperRegex = /[A-Z]/;
  if(upperRegex.test(w[0])){
    const rww = rw.slice(0,1).toUpperCase() + rw.slice(1);
    return s.replace(w,rww);
  }
  return s.replace(w,rw.toLowerCase());
}
console.log(myReplace("I think we should look up there", "up", "Down"));
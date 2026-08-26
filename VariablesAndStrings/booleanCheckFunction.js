function booWho(result) {
    //This will check whether the parameter is a boolean value or not.
  if(typeof(result) === "boolean") {
    return true;
  } else {
    return false;
  }

}
console.log(booWho("true"));
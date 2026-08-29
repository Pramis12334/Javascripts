function truncateString(string,number) {
  console.log(number);
  if(string.length > number) {
    return `${string.slice(0,number)}...`;
  }
  return `${string}`;
}
console.log(truncateString("A-tisket a-tasket A green and yellow basket", 8));
 console.log(truncateString("Peter Piper picked a peck of pickled peppers", 11));
 console.log(truncateString("A-tisket a-tasket A green and yellow basket", "A-tisket a-tasket A green and yellow basket".length));
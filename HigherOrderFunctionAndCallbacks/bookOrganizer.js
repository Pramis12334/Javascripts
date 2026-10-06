const books = [
  {
    title: "Hi",
    authorName: "Pramis",
    releaseYear: 1949
  },
  {
    title: "fi",
    authorName: "ramis",
    releaseYear: 2004
  },
  {
    title: "ti",
    authorName: "Pamis",
    releaseYear: 1945
  },
];

function sortByYear(book1,book2){
  if((book1.releaseYear-book2.releaseYear) < 0 ){
    return -1;
  } else if((book1.releaseYear-book2.releaseYear) > 0){
    return 1;
  } else {
    return 0;
  }
}

const filteredBooks =books.filter(book => book.releaseYear < 1950);

console.log(filteredBooks.sort(sortByYear));
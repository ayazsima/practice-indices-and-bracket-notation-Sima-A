/*You are managing a library system where books and movies are stored in a 2D
array, with each row representing a shelf, and each column representing an item
on that shelf.
Tasks
Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice.*/

let books = [
  ["To Kill a Mockingbird", "1984", "The Great Gatsby"],
  ["Harry Potter and the Sorcerer's Stone", "The Hunger Games", "The Hobbit"],
  ["Pride and Prejudice", "The Catcher in the Rye", "One Hundred Years of Solitude"]
];

// Task 2: Access and log all the elements in the array using bracket notation with
// numbers.
console.log(books[0][0]);
console.log(books[0][1]);
console.log(books[0][2]);
console.log(books[1][0]);
console.log(books[1][1]);
console.log(books[1][2]);
console.log(books[2][0]);
console.log(books[2][1]);
console.log(books[2][2]);



// Task 3: Access and log all the elements in the array using bracket notation with
// variables as indices. Use the variables row and item.
console.log("Books in the library: ");
for (let i = 0; i < books.length; i++){
    for (let j = 0; j < books[i].length; j++ ){
         console.log(books[i][j]);
    }
}

//Task 4: Write a loop that prints all the items on the second shelf
console.log("Books in the second shelf: ");
for(let i = 0; i < books.length; i++ ){
    for (let j = 0; j < books[i].length; j++){
        if (i == 1){
            console.log(books[i][j]);
        }
    }
}

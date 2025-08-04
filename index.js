class Author {
    constructor(authorName) {
        this.authorName = authorName;
    }

}

class Book {
    constructor(author, title, price) {
        this.author = author;
        this.title = title;
        this.price = price;
    }

    getDetils() {
        console.log(`this book is ${this.title} writen by ${this.author.authorName} price ${this.price}`);
    }
}
class Library {
    constructor() {
        this.books = [];

    }

    addBook(book) {
        this.books.push(book);
    }
    removeBook(index) {
        const remove = this.books.splice(index, 1)[0];
        return`${this.removeBook}`
    }
    showBook() {
        console.log(`available book`);
        if (this.books.length === 0) {
            console.log("No book available")
        }
        else {
            this.books.forEach((book, index) => {
                console.log(`${index + 1}: ${book}`)

            });
        }
    }

}

class User {
    constructor(userName){
        this.userName = userName;
        this.book1 = [];
    }
    buyBook(){
        this.book1.push(removeBook)
    }
   buyShowBook(){
    console.log(`bought book`)
   }


}

const library = new Library;
   library.addBook( new Book("The Great Gatsby", new Author("F. Scott Fitzgerald"),10)),
    library.addBook(new Book("1984", new Author("George Orwell"),15)),
    library.addBook(new Book("To Kill Mockingbird", new Author("Harper Lee"),12)),
    library.addBook(new Book("The Catcher in the Rye", new Author("J.D. Salinger"),14)),
    library.addBook(new Book("Pride and Prejudice", new Author("Jane Austen"),8)),
    library.addBook(new Book("The Hobbit ", new Author("J.R.R. Tokien"),20)),
    library.addBook(new Book("War and Peace", new Author("Leo Tolstoy"),25)),
    library.addBook(new Book("The Odyssey", new Author("Homer"),18)),
    library.addBook(new Book("The Divine Comedy", new Author("Dante Alighieri"),22)),
    library.addBook(new Book("The Brother", new Author("Fyodor Dostoevsky"),30))
    


    library.showBook();

    const userName = prompt("enter your name");
    const User = newUser(userName);



    let choice = parseInt(prompt("enter the number of the book to buy(1-10:"));

    if(choice >=1 && choice <=library.length){
        const bookToBuy = library.removeBook(choice-1);
        User.buy(bookToBuy);
    }
    else{
        console.log("Invailive choice ,please try again");
    }

    User.showBook();
    library.showBook();



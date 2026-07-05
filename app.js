

// store books
const library = [
    {
        title: "Avatar",
        author: "John",
        pages: 123,
        read: "Readed"
    },
];

function Book() {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
}

function addBookToLibrary(title, author, pages, read, id) {
    const book = new Book(title, author, pages, read, id);

    library.unshift(book);
}
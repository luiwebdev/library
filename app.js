const section = document.querySelector("section");
const inputs = document.querySelectorAll("input");
const submit = document.querySelector(".submit");

const library = [];

function Book(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
};

function addBookToLibrary(title, author, pages, read, id) {
    let book = new Book(title, author, pages, read, id);

    library.push(book);
};

addBookToLibrary("The Hobbit", "Tolkien", 295, false, crypto.randomUUID());

function createCard(book) {
    const card = document.createElement("div");
    const title = document.createElement("h2");
    const author = document.createElement("h4");
    const pages = document.createElement("p");
    const read = document.createElement("p");

    title.textContent = book.title;
    author.textContent = book.author;
    pages.textContent = book.pages;
    read.textContent = book.read ? "Readed" : "Not readed yet"

    card.append(title, author, pages, read);
    section.append(card);
}

function addBook() {
    library.map(book => {
        createCard(book);
    })
};

addBook();
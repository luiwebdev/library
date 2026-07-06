
const submitButton = document.querySelector("form .submit");
const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
const readInput = document.querySelector("#readed");
const notreadInput = document.querySelector("#notreaded");

const booksSection = document.querySelector(".books");


// store books
const library = [];

function Book(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
};

function addBookToLibrary(title, author, pages, read, id) {
    const book = new Book(title, author, pages, read, id);

    library.unshift(book);
};

function renderBook() {
    library.map(book => createBookCard(book.title, book.author, book.pages, book.read, book.id));
}

function clearDOM(elem) {
    booksSection.replaceChildren();
}

function createBookCard(title, author, pages, read, id) {
    // function createBookCard(book) {
    const card = document.createElement("div");
    const bookTitle = document.createElement("h2");
    const bookAuthor = document.createElement("p");
    const bookPages = document.createElement("p");
    const bookRead = document.createElement("p");
    const removeButton = document.createElement("button");

    bookTitle.textContent = title;
    bookAuthor.textContent = author;
    bookPages.textContent = pages;
    bookRead.textContent = read;
    removeButton.textContent = "remove";

    removeButton.addEventListener("click", () => {
        bookRemove(id, card);
    })

    card.append(bookTitle, bookAuthor, bookPages, bookRead, removeButton);
    booksSection.append(card);
}

function bookRemove(id, card) {
    const index = library.findIndex(book => book.id === id);
    console.log(id);
    console.log(index);

    if (index !== -1) {
        library.splice(index, 1);
        card.remove();
    }



    console.log(library)



}

// if (index !== -1) {
//     library.splice(index, 1);
// }

submitButton.addEventListener("click", (event) => {
    event.preventDefault();

    const title = titleInput.value;
    const author = authorInput.value;
    const pages = pagesInput.value;
    let read = "";
    const id = crypto.randomUUID();

    if (readInput.checked) {
        read = readInput.value;
    } else {
        read = notreadInput.value;
    }

    clearDOM();
    addBookToLibrary(title, author, pages, read, id);
    renderBook();
    console.log(library);
})




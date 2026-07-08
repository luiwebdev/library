
const submitButton = document.querySelector("form .submit");
const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
const readInput = document.querySelector("#readed");
const notreadInput = document.querySelector("#notreaded");
const form = document.querySelector("form");

const booksSection = document.querySelector(".books");
const warningMessage = document.createElement("p");


// array to store books
const library = [];

// Book constructor
function Book(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
};

Book.prototype.toggleRead = function() {
    this.read = !this.read;
}

// Create Book and add to the array
function addBookToLibrary(title, author, pages, read, id) {
    const book = new Book(title, author, pages, read, id);

    library.push(book);
};

// Add book to the DOM
// function renderBook() {
//     library.map(book => createBookCard(book.title, book.author, book.pages, book.read, book.id));
// }

// Create book card
function createBookCard(title, author, pages, read, id) {
    const card = document.createElement("div");
    const bookTitle = document.createElement("h2");
    const bookAuthor = document.createElement("p");
    const bookPages = document.createElement("p");
    const bookRead = document.createElement("p");
    const removeButton = document.createElement("button");
    const changeStatusButton = document.createElement("button");

    bookTitle.textContent = title;
    bookAuthor.textContent = author;
    bookPages.textContent = `Pages: ${pages}`;
    bookRead.textContent = read;
    removeButton.textContent = "remove";
    changeStatusButton.textContent = "Toggle Read"

    removeButton.addEventListener("click", () => {
        bookRemove(id, card);
    });

    changeStatusButton.addEventListener("click", () => {
        changeStatus(id, bookRead);
    })

    card.append(bookTitle, bookAuthor, bookPages, bookRead, removeButton, changeStatusButton);
    booksSection.append(card);
}

// Clear DOM before add another book to the DOM
// function clearDOM(elem) {
//     booksSection.replaceChildren();
// }

// Button to remove the book
function bookRemove(id, card) {
    const index = library.findIndex(book => book.id === id);

    if (index !== -1) {
        library.splice(index, 1);
        card.remove();
    }
}

function changeStatus(id, readTextElement) {
    const book = library.find((book) => book.id === id);

    if (book) {
        book.toggleRead();
        readTextElement.textContent = book.read ? "Readed" : "Not readed yet";
    }
}

function showWarningMessage() {
    warningMessage.textContent = "Please, fill the form!";
    form.append(warningMessage);
}

submitButton.addEventListener("click", (event) => {
    event.preventDefault();

    const title = titleInput.value;
    const author = authorInput.value;
    const pages = pagesInput.value;
    let read = readInput.checked ? readInput.value : notreadInput.value;
    const id = crypto.randomUUID();

    if (title !== "" && author !== "" && pages !== "") {
        
        if (warningMessage) {
            warningMessage.remove();
        }
        addBookToLibrary(title, author, pages, read, id);
        createBookCard(title, author, pages, read, id);
        form.reset();
    } else {
        showWarningMessage();
    }

    // clearDOM();
    // renderBook();

})





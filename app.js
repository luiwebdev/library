
const submitButton = document.querySelector("form .submit");
const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
const readInput = document.querySelector("#readed");
const notreadInput = document.querySelector("#notreaded");

const booksSection = document.querySelector(".books");


// store books
const library = [
    {
        title: "Avatar",
        author: "John",
        pages: 123,
        read: "Readed"
    },
];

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

function createBook(title, author, pages, read) {
    const card = document.createElement("div");
    const bookTitle = document.createElement("h2");
    const bookAuthor = document.createElement("p");
    const bookPages = document.createElement("p");
    const bookRead = document.createElement("p");

    bookTitle.textContent = title;
    bookAuthor.textContent = author;
    bookPages.textContent = pages;
    bookRead.textContent = read;

    card.append(bookTitle, bookAuthor, bookPages, bookRead);
    booksSection.append(card);
}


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

    if (title !== "" && author !== "" && pages !== "") {
        addBookToLibrary(title, author, pages, read, id);
        console.log("Submit")
    }


    // createBook(title, author, pages, read);


   



    console.log(library);
})



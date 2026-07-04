const section = document.querySelector("section");
const inputs = document.querySelectorAll("input");
const submit = document.querySelector(".submit");

const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
// const readInput = document.querySelector('input[name="read"]:checked');
const readedInput = document.querySelector("#readed");
const notReadedInput = document.querySelector("#notreaded");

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

    library.unshift(book);
};

function createCard(book) {
    const card = document.createElement("div");
    const title = document.createElement("h2");
    const author = document.createElement("h4");
    const pages = document.createElement("p");
    const read = document.createElement("p");
    const button = document.createElement("button");

    title.textContent = book.title;
    author.textContent = book.author;
    pages.textContent = book.pages;
    read.textContent = book.read ? "Readed" : "Not readed yet";
    button.textContent = "remove";

    card.append(title, author, pages, read, button);
    section.append(card);

    button.addEventListener("click", (e) => {
        library.map((book) => {
            const index = library.indexOf(book);
            library.splice(index, 1);
            section.removeChild(card);
        })
    })
}

// function removeBook(arr, index) {
//     arr.splice(index, 1);
// }

submit.addEventListener("click", (e) => {
    e.preventDefault();

    const title = titleInput.value;
    const author = authorInput.value;
    const pages = pagesInput.value;
    let read = "";

    if (readedInput.checked) {
        read = true;
    } else {
        read = false;
    }

    const id = crypto.randomUUID();



    if (title !== "" && author !== "" && pages !== "") {
        addBookToLibrary(title, author, pages, read, id);
        createCard(library[0]);
    }

})

console.log(library)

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

    title.textContent = book.title;
    author.textContent = book.author;
    pages.textContent = book.pages;
    read.textContent = book.read ? "Readed" : "Not readed yet";

    card.append(title, author, pages, read);
    section.append(card);
}

function addBookToPage() {
    library.map(book => {
        createCard(book);
    })
};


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



    if (title !== "" && author !== "" && pages !== "" && read !== "") {
        addBookToLibrary(title, author, pages, read, id);
        addBookToPage();
    }

})

console.log(library)


const submitButton = document.querySelector("form .submit");
const titleInput = document.querySelector("input #title");
const authorInput = document.querySelector("input #author");
const pagesInput = document.querySelector("input #pages");
const readInput = document.querySelector("input #readed");
const notreadInput = document.querySelector("input #notreaded");
console.log(readInput)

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
};

function addBookToLibrary(title, author, pages, read, id) {
    const book = new Book(title, author, pages, read, id);

    library.unshift(book);
};




submitButton.addEventListener("click", (event) => {
    event.preventDefault();

    const title = titleInput.value;
    const author = authorInput.value;
    const pages = pagesInput.value;
    const read = false;

    if (read.checked) {
        read = true;
    } else {
        read = false;
    }



   




    console.log("Submit")
})


console.log(library);
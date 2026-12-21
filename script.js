const myLibrary = [];

function Book(title, author, pages, read) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }

  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = crypto.randomUUID();

}

 Book.prototype.toggleRead = function () {
  this.read = !this.read;   
};

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

function iterateMyList(library) {
    const libraryGrid = document.querySelector("#library-grid");
    libraryGrid.innerHTML = "";
    for(const book of library) {
        const card = document.createElement("div");
        card.classList.add("book-card");
        card.dataset.id = book.id;

        const textTitle = document.createElement("p");
        const textAuthor = document.createElement("p");
        const textPages = document.createElement("p");
        const textRead = document.createElement("p");

        textTitle.textContent = book.title;
        textAuthor.textContent = `Author: ${book.author}`;
        textPages.textContent = `${book.pages} pages`;
        textRead.textContent = book.read ? "Status: Read" : "Status: Not read yet";

        const buttonToggle = document.createElement("button");
        buttonToggle.textContent = "Toggle Read";
        buttonToggle.classList.add("toggle-btn");
        buttonToggle.setAttribute("type", "button");

        const buttonRemove = document.createElement("button");
        buttonRemove.textContent = "Remove";
        buttonRemove.classList.add("remove-btn");
        buttonRemove.setAttribute("type", "button");

        card.append(textTitle, textAuthor, textPages, textRead, buttonToggle, buttonRemove);
        libraryGrid.appendChild(card);

        buttonRemove.addEventListener("click", () => {
        const id = card.dataset.id;
        const indice = myLibrary.findIndex((item) => item.id === id);
        if (indice !== -1) {
        myLibrary.splice(indice, 1);
        iterateMyList(myLibrary);
            }
        });

        buttonToggle.addEventListener("click", () => {
        const id = card.dataset.id;
        const targetBook = myLibrary.find((item) => item.id === id);
        if (targetBook) {
            targetBook.toggleRead();
            iterateMyList(myLibrary);
            }
        });


    }
        
    
}

const newBookBtn = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");

newBookBtn.addEventListener("click", () => {
    bookDialog.showModal();

})

const cancelBtn = document.querySelector("#cancel-btn");

cancelBtn.addEventListener("click", () =>{
    bookDialog.close();

})

const bookForm = document.querySelector("#book-form");
const titleInput = document.querySelector("#title");
const authorInput = document.querySelector("#author");
const pagesInput = document.querySelector("#pages");
const readInput = document.querySelector("#read");

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let title = titleInput.value;
    let author = authorInput.value;
    let pages = Number(pagesInput.value);
    let read = readInput.ariaChecked;

    addBookToLibrary(title, author, pages, read);
    iterateMyList(myLibrary);
    bookForm.reset()
    bookDialog.close()

})


const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

// Sample books
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("Dune", "Frank Herbert", 658, true);

const library = document.getElementById("library");

function displayBooks() {

    library.innerHTML = "";

    myLibrary.forEach(book => {

        const card = document.createElement("div");
        card.classList.add("card");

        card.dataset.id = book.id;

        card.innerHTML = `
            <h2>${book.title}</h2>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Pages:</strong> ${book.pages}</p>
            <p><strong>Status:</strong> ${book.read ? "Read" : "Not Read"}</p>
        `;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", () => {
            const index = myLibrary.findIndex(item => item.id === book.id);
            myLibrary.splice(index, 1);
            displayBooks();
        });

        const readBtn = document.createElement("button");
        readBtn.textContent = "Toggle Read";

        readBtn.addEventListener("click", () => {
            book.toggleRead();
            displayBooks();
        });

        card.appendChild(removeBtn);
        card.appendChild(readBtn);

        library.appendChild(card);

    });

}

displayBooks();

const dialog = document.getElementById("bookDialog");
const newBookBtn = document.getElementById("newBookBtn");
const cancelBtn = document.getElementById("cancelBtn");
const form = document.getElementById("bookForm");

newBookBtn.addEventListener("click", () => {
    dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
    dialog.close();
});

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;

    addBookToLibrary(title, author, pages, read);

    displayBooks();

    form.reset();
    dialog.close();

});
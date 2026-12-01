
/* Page 1: Want to Read */

// Load saved books from localStorage
let books = JSON.parse(localStorage.getItem("books")) || [];

// Load books that are currently being read
let readingBooks = JSON.parse(localStorage.getItem("readingBooks")) || [];

// Add a book to Want to Read
function addBook()
{
    const titleInput = document.getElementById("book-title");
    const authorInput = document.getElementById("book-author");

    let title = titleInput.value;
    let author = authorInput.value;

    if(title == "" || author == "")
    {
        alert("Please enter a book title and author!");
        return;
    }

    let book = title + " by " + author;

    books.push(book);

    saveBooks();
    updateBooks();

    titleInput.value = "";
    authorInput.value = "";
}

// Display books on the Want to Read page
function updateBooks()
{
    const bookList = document.getElementById("book-list");

    // Make sure we are on the Want to Read page
    if(bookList == null)
    {
        return;
    }

    bookList.innerHTML = "";

    for(let i = 0; i < books.length; i++)
    {
        let currentBook = books[i];

        let htmlToInject =
            "<div class='book-item'>" +
                "<input type='checkbox'>" +
                "<span>" + currentBook + "</span>" +
                "<button onclick='startReading(" + i + ")'>Start Reading</button>" +
                "<button onclick='deleteBook(" + i + ")'>Delete</button>" +
            "</div>";

        bookList.innerHTML += htmlToInject;
    }
}

// Delete a book from Want to Read
function deleteBook(index)
{
    books.splice(index, 1);

    saveBooks();
    updateBooks();
}

// Save Want to Read books
function saveBooks()
{
    localStorage.setItem("books", JSON.stringify(books));
}

// Load Want to Read books
function loadBooks()
{
    let savedBooks = localStorage.getItem("books");

    if(savedBooks != null)
    {
        books = JSON.parse(savedBooks);
    }

    updateBooks();
}

// Move a book to Currently Reading
function startReading(index)
{
    let selectedBook = books[index];

    // Add the book to Currently Reading
    readingBooks.push(selectedBook);

    // Remove it from Want to Read
    books.splice(index, 1);

    // Save both lists
    localStorage.setItem("readingBooks", JSON.stringify(readingBooks));
    saveBooks();

    updateBooks();

    alert("Book moved to Currently Reading!");
}


/* Page 2: Currently Reading */

// Display books on the Currently Reading page

function updateReading()
{
    const readingList = document.getElementById("reading-list");

    if(readingList == null)
    {
        return;
    }

    readingList.innerHTML = "";

    for(let i = 0; i < readingBooks.length; i++)
    {
        let currentBook = readingBooks[i];

        let htmlToInject =
            "<div class='reading-item'>" +
                "<h3>" + currentBook + "</h3>" +

                "<p>Current Page:</p>" +
                "<input type='number' id='current-" + i + "' placeholder='Page read'>" +

                "<p>Total Pages:</p>" +
                "<input type='number' id='total-" + i + "' placeholder='Total pages'>" +

                "<button onclick='updateProgress(" + i + ")'>Update Progress</button>" +

                "<p>Reading Progress: <span id='percent-" + i + "'>0%</span></p>" +

                "<div class='progress-container'>" +
                    "<div class='progress-bar' id='progress-" + i + "'></div>" +
                "</div>" +
            "</div>";

        readingList.innerHTML += htmlToInject;
    }
}


function updateProgress(index)
{
    let currentPage = Number(document.getElementById("current-" + index).value);
    let totalPages = Number(document.getElementById("total-" + index).value);

    if(totalPages <= 0 || currentPage < 0 || currentPage > totalPages)
    {
        alert("Please enter valid page numbers!");
        return;
    }

    let percentage = (currentPage / totalPages) * 100;

    document.getElementById("percent-" + index).innerText = percentage.toFixed(1) + "%";

    document.getElementById("progress-" + index).style.width = percentage + "%";
}

/* Load books when the website opens */

loadBooks();
updateReading();

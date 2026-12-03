
/* Page 1: Want to Read */

// Load saved books from localStorage
let books = JSON.parse(localStorage.getItem("books")) || [];

// Load books that are currently being read
let readingBooks = JSON.parse(localStorage.getItem("readingBooks")) || [];

let currentPages = JSON.parse(localStorage.getItem("currentPages")) || [];
let totalPages = JSON.parse(localStorage.getItem("totalPages")) || [];
let finishedBooks = JSON.parse(localStorage.getItem("finishedBooks")) || [];

let selectedRating = 0;
let selectedEmoji = "";

let bookReviews = JSON.parse(localStorage.getItem("bookReviews")) || [];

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

        let currentPage = currentPages[i] || 0;
        let totalPage = totalPages[i] || 0;

        let percentage = 0;

        if(totalPage > 0)
        {
            percentage = (currentPage / totalPage) * 100;
        }

        let htmlToInject =
            "<div class='reading-item'>" +
                "<h3>" + currentBook + "</h3>" +

                "<p>Current Page:</p>" +
                "<input type='number' id='current-" + i + "' value='" + currentPage + "'>" +

                "<p>Total Pages:</p>" +
                "<input type='number' id='total-" + i + "' value='" + totalPage + "'>" +

                "<button onclick='updateProgress(" + i + ")'>Update Progress</button>" +
                "<button onclick='finishBook(" + i + ")'>Mark as Finished</button>" +
                "<button onclick='deleteReadingBook(" + i + ")'>Delete Book</button>" +
                
                "<p>Reading Progress: <span id='percent-" + i + "'>" + percentage.toFixed(1) + "%</span></p>" +

                "<div class='progress-container'>" +
                    "<div class='progress-bar' id='progress-" + i + "' style='width: " + percentage + "%'></div>" +
                "</div>" +
            "</div>";

        readingList.innerHTML += htmlToInject;
    }
}

function updateProgress(index)
{
    let currentInput = document.getElementById("current-" + index);
    let totalInput = document.getElementById("total-" + index);

    if(currentInput.value == "" || totalInput.value == "")
    {
        alert("Please enter both page numbers!");
        return;
    }

    let currentPage = Number(currentInput.value);
    let totalPage = Number(totalInput.value);

    if(totalPage <= 0 || currentPage < 0 || currentPage > totalPage)
    {
        alert("Please enter valid page numbers!");
        return;
    }

    // Save the page numbers for this book
    currentPages[index] = currentPage;
    totalPages[index] = totalPage;

    localStorage.setItem("currentPages", JSON.stringify(currentPages));
    localStorage.setItem("totalPages", JSON.stringify(totalPages));

    // Calculate the reading percentage
    let percentage = (currentPage / totalPage) * 100;

    document.getElementById("percent-" + index).innerText = percentage.toFixed(1) + "%";

    document.getElementById("progress-" + index).style.width = percentage + "%";
}


function deleteReadingBook(index)
{
    let answer = confirm("Are you sure you want to delete this book?");

    if(answer == true)
    {
        // Remove the selected book
        readingBooks.splice(index, 1);

        // Remove its saved page numbers
        currentPages.splice(index, 1);
        totalPages.splice(index, 1);

        // Save the updated lists
        localStorage.setItem("readingBooks", JSON.stringify(readingBooks));
        localStorage.setItem("currentPages", JSON.stringify(currentPages));
        localStorage.setItem("totalPages", JSON.stringify(totalPages));

        // Update the screen
        updateReading();
    }
}


/* Move book to Finished Books */

function finishBook(index)
{
    let selectedBook = readingBooks[index];

    let answer = confirm("Are you sure you finished this book?");

    if(answer == true)
    {
        // Add the book to Finished Books
        finishedBooks.push(selectedBook);

        // Remove the book from Currently Reading
        readingBooks.splice(index, 1);

        // Remove its saved reading progress
        currentPages.splice(index, 1);
        totalPages.splice(index, 1);

        // Save all updated lists
        localStorage.setItem("finishedBooks", JSON.stringify(finishedBooks));
        localStorage.setItem("readingBooks", JSON.stringify(readingBooks));
        localStorage.setItem("currentPages", JSON.stringify(currentPages));
        localStorage.setItem("totalPages", JSON.stringify(totalPages));

        updateReading();

        alert("Congratulations! You finished your book!");
    }
}


/* Page 4: Finished Books */


function updateFinished()
{
    const completedBooks = document.getElementById("completed-books");

    if(completedBooks == null)
    {
        return;
    }

    completedBooks.innerHTML = "";

    for(let i = 0; i < finishedBooks.length; i++)
    {
        let currentBook = finishedBooks[i];

        let htmlToInject =
            "<div class='book-item'>" +
                "<div>" +
                    "<h3>" + currentBook + "</h3>";

        // Find saved reviews for this book
        for(let j = 0; j < bookReviews.length; j++)
        {
            if(bookReviews[j].title == currentBook)
            {
                htmlToInject +=
                    "<p>Rating: " + bookReviews[j].rating + "/5</p>" +
                    "<p>Emoji: " + bookReviews[j].emoji + "</p>" +
                    "<p>Review: " + bookReviews[j].review + "</p>";
            }
        }

        htmlToInject +=
                "</div>" +
            "</div>";

        completedBooks.innerHTML += htmlToInject;
    }
}

/* Finished Books: Ratings and Reviews */

function rateBook(rating)
{
    selectedRating = rating;

    document.getElementById("rating-display").innerText = rating;

    // Update the stars to show the selected rating
    const stars = document.querySelectorAll("#star-rating button");

    for(let i = 0; i < stars.length; i++)
    {
        if(i < rating)
        {
            stars[i].innerText = "★";
        }
        else
        {
            stars[i].innerText = "☆";
        }
    }
}

function chooseEmoji(emoji)
{
    selectedEmoji = emoji;

    document.getElementById("emoji-display").innerText = emoji;
}


function saveReview()
{
    let titleInput = document.getElementById("finished-title");
    let reviewInput = document.getElementById("book-review");

    let title = titleInput.value;
    let review = reviewInput.value;

    if(title == "" || selectedRating == 0)
    {
        alert("Please enter a book title and select a star rating!");
        return;
    }

    // Make sure the title matches a finished book
    let bookFound = false;

    for(let i = 0; i < finishedBooks.length; i++)
    {
        if(finishedBooks[i] == title)
        {
            bookFound = true;
        }
    }

    if(bookFound == false)
    {
        alert("Please enter a book from your Finished Books list!");
        return;
    }

    // Save the review
    let savedReview = {
        title: title,
        rating: selectedRating,
        emoji: selectedEmoji,
        review: review
    };

    bookReviews.push(savedReview);

    localStorage.setItem("bookReviews", JSON.stringify(bookReviews));

    alert("Your review has been saved!");

    titleInput.value = "";
    reviewInput.value = "";

    selectedRating = 0;
    selectedEmoji = "";

    document.getElementById("rating-display").innerText = "0";
    document.getElementById("emoji-display").innerText = "None";

    updateFinished();
}


function updateBookOptions()
{
    const titleInput = document.getElementById("finished-title");

    if(titleInput == null)
    {
        return;
    }

    titleInput.innerHTML = "<option value=''>Choose a finished book...</option>";

    for(let i = 0; i < finishedBooks.length; i++)
    {
        let currentBook = finishedBooks[i];

        titleInput.innerHTML +=
            "<option value='" + currentBook + "'>" +
            currentBook +
            "</option>";
    }
}


/* Page 3: Reading Timer */

let timeLeft = 900; // 15 minutes = 900 seconds
let timerId = null;

// Start the reading timer
function startTimer()
{
    // Prevent starting multiple timers at once
    if(timerId != null)
    {
        return;
    }

    const startButton = document.getElementById("start-btn");
    const timerMessage = document.getElementById("timer-message");

    startButton.disabled = true;
    timerMessage.innerText = "Keep reading! You got this!";

    timerId = setInterval(countdown, 1000);
}

// Count down every second
function countdown()
{
    timeLeft--;

    updateTimerDisplay();

    if(timeLeft <= 0)
    {
        clearInterval(timerId);
        timerId = null;

        document.getElementById("start-btn").disabled = true;

        document.getElementById("timer-message").innerText =
            "Great job! You completed your 15-minute reading goal!";
    }
}

// Pause the timer
function pauseTimer()
{
    clearInterval(timerId);
    timerId = null;

    const startButton = document.getElementById("start-btn");

    if(timeLeft > 0)
    {
        startButton.disabled = false;
    }
}

// Reset the timer
function resetTimer()
{
    clearInterval(timerId);
    timerId = null;

    timeLeft = 900;

    updateTimerDisplay();

    document.getElementById("start-btn").disabled = false;

    document.getElementById("timer-message").innerText =
        "You got this! Happy reading!";
}

// Update the timer display
function updateTimerDisplay()
{
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    // Add a zero before single-digit seconds
    if(seconds < 10)
    {
        seconds = "0" + seconds;
    }

    document.getElementById("time-display").innerText =
        minutes + ":" + seconds;
}

// Display completed books when the page opens
updateFinished();

/* Load books when the website opens */

loadBooks();
updateReading();

updateBookOptions();


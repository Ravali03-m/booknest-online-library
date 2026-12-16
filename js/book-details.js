import {books} from "./data.js";
const params=new URLSearchParams(window.location.search);
const bookId = params.get("id");
// find the book which id matches with the id passed through URL search query paramaters.
const selectedBook=books.find(function(book){
    return book.id === Number(bookId);
});
 document.getElementById("detail-image").src=selectedBook.image;
 const titleElements = [ document.getElementById("detail-title"),
                         document.getElementById("info-title")];
 titleElements.forEach(function(element){
    element.textContent = selectedBook.title;

 });                    

 const authorElements = [document.getElementById("detail-author"),
                         document.getElementById("info-author")];
 
    authorElements[0].textContent = "By "+selectedBook.author;
    authorElements[1].textContent = selectedBook.author;
                       
 const priceElements = [document.getElementById("detail-price"),
                        document.getElementById("info-price")];
 priceElements.forEach(function(element){
    element.textContent = "$"+ selectedBook.price.toFixed(2);
 })                       
 document.getElementById("detail-description").textContent = selectedBook.description;
 document.getElementById("info-category").textContent = selectedBook.category;
document.getElementById("detail-availability").textContent = selectedBook.inStock ? "Availability: Available" : "Availability: Out of Stock"  ;
document.getElementById("info-availability").textContent = selectedBook.inStock ? "Available" : "Out of Stock";                             

// selected the book who categeory matches with the selected book category

const relatedBooks = books.filter(function(book){
    return book.category === selectedBook.category && book.id !== selectedBook.id
   
});

// dynamically display those related books on the webpage

const relatedBooksHTML = relatedBooks.map(function(book){
    return `  <div class="related-book-card">
                    <div class="image" >
                    <img src="${book.image}" alt="${book.title} cover image">
                    </div>
                    <h3>${book.title}</h3>
                    <p class="book-price">$${book.price.toFixed(2)}</p>
                </div>
                   `;
}).join("");

const relatedBooksContainer = document.getElementById("related-books-container");
if (relatedBooks.length === 0) {
    relatedBooksContainer.textContent = "No related books found.";
} else {
    relatedBooksContainer.innerHTML = relatedBooksHTML;
}
 

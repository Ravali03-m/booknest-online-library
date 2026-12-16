import {books} from "./data.js";

const booksCollectionHTML = books.map(function(book){
    return `<div class="book-card listing-card">
                    <div class="image">
                        <img src="${book.image}" alt="${book.title} cover image">
                    </div>
                    <div class="details">
                        <h3>${book.title}</h3>
                        <p>${book.author}</p>
                        <p class="book-category">${book.category}</p>
                        <p class="book-price" >$${book.price.toFixed(2)}</p>
                        <div class="book-actions">
                       <a href="./book-details.html?id=${book.id}">View Details</a>
                        <button type="button">Add to Wishlist</button>
                        </div>
                    </div>
                    </div>`
}).join("");

const booksContainer = document.getElementById("books-collection");
booksContainer.innerHTML = booksCollectionHTML;
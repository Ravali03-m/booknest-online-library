import {books} from "./data.js";

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
const wishlistCount = document.getElementById("wishlist-count");
wishlistCount.textContent = wishlist.length;
const featuredBooksContainer = document.getElementById("featured-books-container");
const featuredBooksHTML = books.map(function(book) {
    return `
        <div class="book-card">
            <img src="${book.image}" alt="${book.title} book cover">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p class="book-price">$${book.price.toFixed(2)}</p>
            <a class="book-button" href="./book-details.html?id=${book.id}">
                View Details
            </a>
             <button type="button" class="wishlist-btn" data-book-id="${book.id}" >Add to Wishlist</button>
        </div>
    `;
}).join("");

featuredBooksContainer.innerHTML = featuredBooksHTML;
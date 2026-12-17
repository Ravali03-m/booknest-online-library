import {books} from "./data.js";
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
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
                        <button type="button" class="wishlist-btn" data-book-id="${book.id}" >Add to Wishlist</button>
                        </div>
                    </div>
                    </div>`
}).join("");
// Insert generated HTML into the DOM

const booksContainer = document.getElementById("books-collection");
booksContainer.innerHTML = booksCollectionHTML;

// Select all wishlist buttons

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

// Attach click events to all wishlist buttons

wishlistButtons.forEach(function(button){
    button.addEventListener("click",function(){
        // get the clicked book Id
        const bookId =Number(button.dataset.bookId);
        // find the complete book object
        const selectedBook = books.find(function(book){
            return book.id === bookId;
        });
        // checks the selectedBook Id already exists in wishlist array or not using some()

        const alreadyExists = wishlist.some(function(book){
            return book.id === bookId;
        });
        if(!alreadyExists){
            wishlist.push(selectedBook);
            localStorage.setItem("wishlist",JSON.stringify(wishlist));
            alert(`${selectedBook.title} added to your wishlist`);
             displayWishlist();
        }
        else{
            alert(`${selectedBook.title} is already in your wishlist`);
        }
    });
});

function displayWishlist(){
    const wishlistCount = document.getElementById("wishlist-count");
    wishlistCount.textContent = wishlist.length;
    const wishlistHTML = wishlist.map(function(book){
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
                       <button type="button" class="remove-wishlist-btn" data-book-id="${book.id}">Remove</button>
                        </div>
                    </div>
                    </div>`
}).join("");

const wishlistContainer = document.getElementById("wishlist-container");
if(wishlist.length === 0){
    wishlistContainer.textContent ="Your wishlist is Empty";
}
else{
wishlistContainer.innerHTML = wishlistHTML;
}
const removeButtons = document.querySelectorAll(".remove-wishlist-btn");

removeButtons.forEach(function(button){
    button.addEventListener("click",function(){
        const bookId = Number(button.dataset.bookId);
       wishlist = wishlist.filter(function(book){
        return book.id !== bookId;
       });
       localStorage.setItem("wishlist", JSON.stringify(wishlist));
       displayWishlist();
    });
});
}
// Initialy renders when the page loads empty wishlist msg appears
displayWishlist();
 


import {books} from "./data.js";
const params=new URLSearchParams(window.location.search);
const bookId = params.get("id");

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

 

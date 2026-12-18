const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");

form.addEventListener("submit", function(event){
    event.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    if(isNameValid && isEmailValid && isPhoneValid){
        alert("Contact Form submitted successfully");
    }
    else{
        alert("Contact Form not submitted");
    }
});
nameInput.addEventListener("input",validateName);
emailInput.addEventListener("blur",validateEmail);
phoneInput.addEventListener("blur",validatePhone);

function validateName(){
    const nameField = nameInput.value.trim();
    const namePattern = /^[A-Z]+[a-z]{4,8}$/;
    if(nameField === ""){
        nameError.textContent="Name cannot be empty";
        return false;
    }
    if(namePattern.test(nameField)){
        nameError.textContent= " ";
        return true;
    }
    else{
    nameError.textContent = "Enter name in valid format";
    return false;
    }

}
function validateEmail(){
    const emailField = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailField === ""){
        emailError.textContent = "Email filed cannot be empty";
        return false;
    }
    if(emailPattern.test(emailField)){
        emailError.textContent = "";
        return true;
    }
    else{
        emailError.textContent = "Enter email in valid format";
        return false;
    }
}
function validatePhone(){
    const phoneField = phoneInput.value.trim();
    const phonePattern = /^(\+91)?\d{10}$/;
    if(phoneField === ""){
        phoneError.textContent = "Phone number cannot be empty";
        return false;
    }
    if(phonePattern.test(phoneField)){
        phoneError.textContent = "";
        return true;
    }
    else{
        phoneError.textContent = "Enter phone number in valid format";
        return false;
    }
}


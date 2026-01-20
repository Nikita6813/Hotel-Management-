document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("contactForm").addEventListener("submit", function (event) {
        let isValid = true;

        // Clear previous error messages
        document.querySelectorAll(".text-danger").forEach((errorElement) => {
            errorElement.textContent = '';
        });

        // Clear success message before validating
        document.getElementById("successMessage").style.display = "none";

        // Name validation (only alphabetic characters)
        let name = document.getElementById("name").value.trim();
        let namePattern = /^[A-Za-z ]+$/;  // Only alphabetic characters and spaces
        if (name === "") {
            document.getElementById("nameError").textContent = "Please enter your name.";
            isValid = false;
        } else if (!namePattern.test(name)) {
            document.getElementById("nameError").textContent = "Name must only contain letters.";
            isValid = false;
        }

        // Email validation
        let email = document.getElementById("email").value.trim();
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Address validation
        let address = document.getElementById("address").value.trim();
        if (address === "") {
            document.getElementById("addressError").textContent = "Please enter your address.";
            isValid = false;
        }

        // Phone validation (must be 10 digits)
        let phone = document.getElementById("phone").value.trim();
        let phonePattern = /^[0-9]{10}$/;  // Ensure the phone number is exactly 10 digits
        if (!phonePattern.test(phone)) {
            document.getElementById("phoneError").textContent = "Please enter a valid 10-digit phone number.";
            isValid = false;
        }

        // City validation
        let city = document.getElementById("city").value.trim();
        if (city === "") {
            document.getElementById("cityError").textContent = "Please enter your city.";
            isValid = false;
        }

        // State validation
        let state = document.getElementById("state").value;
        if (state === "Choose...") {
            document.getElementById("stateError").textContent = "Please select your state.";
            isValid = false;
        }

        // Message validation
        let message = document.getElementById("message").value.trim();
        if (message === "") {
            document.getElementById("messageError").textContent = "Please enter your message.";
            isValid = false;
        }

        // If validation passes, show success message and reset the form
        if (isValid) {
            event.preventDefault();  // Prevent actual form submission
            document.getElementById("successMessage").style.display = "block";  // Show success message
            document.getElementById("contactForm").reset();  // Reset form after submission
        } else {
            event.preventDefault(); // Prevent form submission if validation fails
        }
    });
});

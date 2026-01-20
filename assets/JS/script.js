// navbar
$(document).ready(function(){
    $(window).scroll(function(){
        var scroll = $(window).scrollTop();
        if (scroll > 10) {
          $(".navbar").css("background" , "#404040");;
        }
  
        else{
            $(".navbar").css("background" , "transparent"); 	
        }
    })
  })

// testimonial
$(document).ready(function () {
    $.ajax({
        url: "https://jsonplaceholder.typicode.com/comments",
        method: "GET",
        success: function (data) {
            let testimonials = data.slice(0, 3);
            let images = ["assets/Images/testimonial-img1.png", "assets/Images/testimonial-img2.png", "assets/Images/testimonial-img3.png"];

            testimonials.forEach((testimonial, index) => {
                let starHtml = "";

                let testimonialCard = `
            <div class="col mt-4 mb-5">
                <div class="card h-100 testimonial-card">
                    <img src="${images[index]}" class="testimonial-img card-img-top" alt="testimonial-img">
                    <div class="card-body mb-2">
                        <p>Email: ${testimonial.email}</p>
                        
                        <p class="card-title">Ratings: ${starHtml}</p>
                        <p class="card-text"><i class="bi bi-quote"></i> ${testimonial.body}</p>
                        <small>- ${testimonial.name.split(' ')[0]}</small>
                    </div>
                </div>
            </div>
        `;
                $("#testimonial-container").append(testimonialCard);
            });
        },
        error: function () {
            alert("Failed to load testimonials.");
        }
    });
});



// form validation

var config = {
    cUrl: 'https://api.countrystatecity.in/v1/countries',
    ckey: 'NHhvOEcyWk50N2Vna3VFTE00bFp3MjFKR0ZEOUhkZlg4RTk1MlJlaA=='
}


var countrySelect = document.querySelector('.country'),
    stateSelect = document.querySelector('.state'),
    citySelect = document.querySelector('.city')


function loadCountries() {

    let apiEndPoint = config.cUrl

    fetch(apiEndPoint, {headers: {"X-CSCAPI-KEY": config.ckey}})
    .then(Response => Response.json())
    .then(data => {
        // console.log(data);

        data.forEach(country => {
            const option = document.createElement('option')
            option.value = country.iso2
            option.textContent = country.name 
            countrySelect.appendChild(option)
        })
    })
    .catch(error => console.error('Error loading countries:', error))

    stateSelect.disabled = true
    citySelect.disabled = true
    stateSelect.style.pointerEvents = 'none'
    citySelect.style.pointerEvents = 'none'
}


function loadStates() {
    stateSelect.disabled = false
    citySelect.disabled = true
    stateSelect.style.pointerEvents = 'auto'
    citySelect.style.pointerEvents = 'none'

    const selectedCountryCode = countrySelect.value
    // console.log(selectedCountryCode);
    stateSelect.innerHTML = '<option value="">Select State</option>' // for clearing the existing states
    citySelect.innerHTML = '<option value="">Select City</option>' // Clear existing city options

    fetch(`${config.cUrl}/${selectedCountryCode}/states`, {headers: {"X-CSCAPI-KEY": config.ckey}})
    .then(response => response.json())
    .then(data => {
        // console.log(data);

        data.forEach(state => {
            const option = document.createElement('option')
            option.value = state.iso2
            option.textContent = state.name 
            stateSelect.appendChild(option)
        })
    })
    .catch(error => console.error('Error loading countries:', error))
}


function loadCities() {
    citySelect.disabled = false
    citySelect.style.pointerEvents = 'auto'

    const selectedCountryCode = countrySelect.value
    const selectedStateCode = stateSelect.value
    // console.log(selectedCountryCode, selectedStateCode);

    citySelect.innerHTML = '<option value="">Select City</option>' // Clear existing city options

    fetch(`${config.cUrl}/${selectedCountryCode}/states/${selectedStateCode}/cities`, {headers: {"X-CSCAPI-KEY": config.ckey}})
    .then(response => response.json())
    .then(data => {
        // console.log(data);

        data.forEach(city => {
            const option = document.createElement('option')
            option.value = city.iso2
            option.textContent = city.name 
            citySelect.appendChild(option)
        })
    })
}

window.onload = loadCountries



// Function to validate input fields while typing or changing
function validateField(fieldId, errorId, regex, errorMessage) {
    const field = document.getElementById(fieldId);
    const errorField = document.getElementById(errorId);

    field.addEventListener("input", function () {
        if (regex.test(field.value.trim())) {
            errorField.textContent = "";
        } else {
            errorField.textContent = errorMessage;
        }
    });

    field.addEventListener("change", function () {
        if (regex.test(field.value.trim())) {
            errorField.textContent = "";
        } else {
            errorField.textContent = errorMessage;
        }
    });
}

// Mobile and Landline Validation for India
const mobileRegex = /^[6789]\d{9}$/; // Valid mobile numbers (10 digits, starting with 6-9)
const landlineRegex = /^0\d{2,4}-\d{6,8}$/; // Valid landline (0 followed by area code (2-4 digits) and 6-8 digit number)
const emailRegex = /^[^\s@]+@[^\s@]+\.(com|in)$/; // Updated email validation

validateField("inputName", "nameError", /^[A-Za-z\s]{3,30}$/, "Name must contain only letters (3-30 characters)");
validateField("inputMobile", "mobileError", new RegExp(`(${mobileRegex.source})|(${landlineRegex.source})`), 
    "Enter a valid 10-digit mobile (starting with 6-9) or landline (e.g., 011-23456789)");
validateField("inputEmail", "emailError", emailRegex, "Enter a valid email ending with .com or .in");
validateField("inputAddress", "addressError", /.+/, "Address is required");
validateField("inputZip", "zipError", /^\d{6}$/, "Enter a valid 6-digit zip code");
validateField("inputPreference", "preferenceError", /.+/, "Select a preference");
validateField("noRooms", "roomsError", /^[1-9]\d*$/, "Enter a valid number of rooms");

// Form submission validation
document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault();
    let isValid = true;

    const fields = [
        { id: "inputName", regex: /^[A-Za-z\s]{3,30}$/, errorId: "nameError", errorMsg: "Name must contain only letters (3-30 characters)" },
        { id: "inputMobile", regex: new RegExp(`(${mobileRegex.source})|(${landlineRegex.source})`), errorId: "mobileError", errorMsg: "Enter a valid 10-digit mobile (starting with 6-9) or landline (e.g., 011-23456789)" },
        { id: "inputEmail", regex: emailRegex, errorId: "emailError", errorMsg: "Enter a valid email ending with .com or .in" },
        { id: "inputAddress", regex: /.+/, errorId: "addressError", errorMsg: "Address is required" },
        { id: "inputState", regex: /.+/, errorId: "stateError", errorMsg: "Select a state" },
        { id: "inputCity", regex: /.+/, errorId: "cityError", errorMsg: "Select a city" },
        { id: "inputZip", regex: /^\d{6}$/, errorId: "zipError", errorMsg: "Enter a valid 6-digit zip code" },
        { id: "inputPreference", regex: /.+/, errorId: "preferenceError", errorMsg: "Select a preference" },
        { id: "noRooms", regex: /^[1-9]\d*$/, errorId: "roomsError", errorMsg: "Enter a valid number of rooms" }
    ];

    fields.forEach(field => {
        const value = document.getElementById(field.id).value.trim();
        const errorField = document.getElementById(field.errorId);

        if (field.regex.test(value)) {
            errorField.textContent = "";
        } else {
            errorField.textContent = field.errorMsg;
            isValid = false;
        }
    });

    if (isValid) {
        document.getElementById("successMessage").style.display = "block";
    }
});

// Cancel button functionality
document.getElementById("cancelBtn").addEventListener("click", function () {
    document.getElementById("myForm").reset();
    document.getElementById("successMessage").style.display = "none";
    document.querySelectorAll(".error-text").forEach(el => el.textContent = "");
});



function toggleTheme() {
    document.body.classList.toggle("dark");

    
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}


window.onload = function () {
    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }
};



const loginForm = document.querySelector(".login form");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let email = loginForm.querySelector("input[type='email']").value;
        let password = loginForm.querySelector("input[type='password']").value;

        if (email === "" || password === "") {
            alert("Please fill all fields");
            return;
        }

        if (!email.includes("@")) {
            alert("Invalid email");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters");
            return;
        }

       
        localStorage.setItem("userEmail", email);

        alert("Login successful!");
    });
}



const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = contactForm.querySelector("input[type='text']").value;
        let email = contactForm.querySelector("input[type='email']").value;
        let message = contactForm.querySelector("textarea").value;

        if (name === "" || email === "" || message === "") {
            alert("All fields are required");
            return;
        }

        if (!email.includes("@")) {
            alert("Invalid email");
            return;
        }

   
        let messages = JSON.parse(localStorage.getItem("messages")) || [];

        messages.push({ name, email, message });

        localStorage.setItem("messages", JSON.stringify(messages));

        alert("Message sent successfully!");

        contactForm.reset();
    });
}



const searchInput = document.querySelector(".search input");

if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let value = searchInput.value.toLowerCase();

      
        let cars = ["bmw", "mercedes", "audi", "toyota"];

        if (cars.includes(value)) {
            console.log("Car found:", value);
        }
    });
}



const nav = document.querySelector(".nav-logo");

if (nav) {
    let user = localStorage.getItem("userEmail");

    if (user) {
        nav.innerHTML += " | Welcome";
    }
}
const carsData = [
    { name: "BMW M2", brand: "BMW" },
    { name: "Mercedes E450", brand: "Mercedes" },
    { name: "Audi A6", brand: "Audi" },
    { name: "Toyota Corolla", brand: "Toyota" },
    { name: "Honda Civic", brand: "Honda" },
    { name: "Chevrolet Corvette", brand: "Chevrolet" }
];

const searchInputBox = document.getElementById("searchInput");
const resultsBox = document.getElementById("results");

if (searchInputBox) {

    function showCars(list) {
        resultsBox.innerHTML = "";

        if (list.length === 0) {
            resultsBox.innerHTML = "<p>No cars found</p>";
            return;
        }

        list.forEach(car => {
            resultsBox.innerHTML += `
                <div class="result-card">
                    <h3>${car.name}</h3>
                    <p>${car.brand}</p>
                </div>
            `;
        });
    }

  
    showCars(carsData);

    searchInputBox.addEventListener("keyup", function () {
        let value = this.value.toLowerCase();

        let filtered = carsData.filter(car =>
            car.name.toLowerCase().includes(value) ||
            car.brand.toLowerCase().includes(value)
        );

        showCars(filtered);
    });
}
// Time-based greeting

let hour = new Date().getHours();

let greeting;

if (hour < 12) {
    greeting = "Good morning, I am sindhu";
}
else if (hour < 17) {
    greeting = "Good afternoon, I am sindhu";
}
else {
    greeting = "Good evening, I am sindhu";
}

document.getElementById("greeting").innerText = greeting;


// Display current year

document.getElementById("year").innerText =
    new Date().getFullYear();


// Skills using JavaScript array

let skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "Python",
    "SQL"
];

let skillsGrid = document.getElementById("skillsGrid");

skills.forEach(function(skill) {

    let div = document.createElement("div");

    div.className = "skill";

    div.innerText = skill;

    skillsGrid.appendChild(div);

});


// Dark mode button

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerText = "Light";
    }
    else {
        themeBtn.innerText = "Dark";
    }

});


// Contact form validation

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;

    let formMessage = document.getElementById("formMessage");

    if (name.trim() === "" ||
        email.trim() === "" ||
        message.trim() === "") {

        formMessage.innerText = "Please fill all fields.";

    }
    else {

        formMessage.innerText =
            "Thank you! Your message has been submitted.";

        contactForm.reset();

    }

});
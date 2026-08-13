//Profile object
const profile = {
    name:"Nargis",
    city:"Kabul",
    skills: ["JavaScript","HTML","CSS"]
};

//Destructuring
const {name, city, skills } = profile;

//select HTML elements 
const nameElement = document.querySelector(".name");
const cityElement = document.querySelector(".city");
const skillsElement = document.querySelector(".skills");

//select profile image
const imageContainer = document.querySelector(".profile-image");
imageContainer.innerHTML = `
     <img src="pro1.png" alt="Profile Picture"> `;

    // image style
     const image = imageContainer.querySelector("img");

        image.style.width = "120px";
        image.style.height = "120px";
        image.style.borderRadius = "50%";
        image.style.objectFit = "cover";
        image.style.display = "block";
        image.style.margin = "0 auto 20px";
     


//Add name and city
nameElement.textContent = `Name: ${name}`;
cityElement.textContent = `City: ${city}`;

//Create skill bages using map() and join("")
skillsElement.innerHTML = skills 
    .map(skill => `<span>${skill}</span>`)
    .join("");


//select all badges
const badges = document.querySelectorAll(".skills span");

//add class and style to each badge
badges.forEach(badge => {
    badge.classList.add("badge");
      badge.style.backgroundColor = "lightblue";
      badge.style.padding = "5px 10px";
      badge.style.margin = "5px";
      badge.style.borderRadius = "5px";
      badge.style.display = "inline-block";

})


//style the profile card

const card = document.querySelector(".profile-card");
card.style.width = "350px";
card.style.padding = "30px";
card.style.backgroundColor = "yellow";
card.style.borderRadius = "15px";
card.style.textAlign = "center";
card.style.boxShadow = "0 5px rgba(0, 0, 0, 0, 0.15)";
card.style.fontFamily= "Arial, sans-serif";

//style the page 
document.body.style.backgroundColor = "#f0f48";
document.body.style.display = "flex";
document.body.style.justifyContent= "center";
document.body.style.alignItems = "center";
document.body.style.minHeight = "100vh";
document.body.style.margin = "0";

//style name 
nameElement.style.color = "#222";
nameElement.style.marginBottom = "10px";

//style city
cityElement.style.color = "#222";
cityElement.style.marginBottom = "25px";



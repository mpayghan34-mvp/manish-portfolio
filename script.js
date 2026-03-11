// Typing Animation

const text = "Manish Payghan";
let index = 0;

function typeEffect() {
let typing = document.getElementById("typing");

if(index < text.length){
typing.innerHTML += text.charAt(index);
index++;
setTimeout(typeEffect,100);
}
}

typeEffect();


// Smooth Scrolling

document.querySelectorAll("nav a").forEach(anchor => {
anchor.addEventListener("click", function(e){
e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({
behavior:"smooth"
});

});
});


// Reveal animation on scroll

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

cards.forEach(card => {

let position = card.getBoundingClientRect().top;
let screenPosition = window.innerHeight / 1.2;

if(position < screenPosition){
card.style.opacity = "1";
card.style.transform = "translateY(0)";
}

});

});
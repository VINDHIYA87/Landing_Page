// =========================
// Typing Animation
// =========================

const text =
"AI-Powered Career Guidance | Skill Analysis | Learning Roadmaps | Internship Support";

let index = 0;

function typeEffect() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 60);

    }

}

window.onload = typeEffect;


// =========================
// Smooth Scroll
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});


// =========================
// Navbar Shadow on Scroll
// =========================

window.addEventListener("scroll", function(){

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";

    }

    else{

        nav.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";

    }

});


// =========================
// Button Click Animation
// =========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", function(){

        this.style.transform = "scale(0.95)";

        setTimeout(() => {

            this.style.transform = "scale(1)";

        },150);

    });

});


// =========================
// Fade-in Animation on Scroll
// =========================

const cards = document.querySelectorAll(
".feature-card, .testimonial-card, .contact-card, .stat-box"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.8s";

    observer.observe(card);

});
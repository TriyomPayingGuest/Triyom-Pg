/*=========================================
Triyom Paying Guest
script.js
=========================================*/

// ==========================
// Mobile Menu
// ==========================

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("show-menu");
    });

    document.querySelectorAll("#navbar a").forEach(link => {
        link.addEventListener("click", () => {
            navbar.classList.remove("show-menu");
        });
    });
}

// ==========================
// FAQ Accordion
// ==========================

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(button => {

    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;

        const icon = button.querySelector("i");

        if(answer.style.display === "block"){

            answer.style.display = "none";

            icon.classList.remove("fa-minus");
            icon.classList.add("fa-plus");

        }

        else{

            document.querySelectorAll(".faq-answer").forEach(item=>{

                item.style.display="none";

            });

            document.querySelectorAll(".faq-question i").forEach(i=>{

                i.classList.remove("fa-minus");
                i.classList.add("fa-plus");

            });

            answer.style.display="block";

            icon.classList.remove("fa-plus");
            icon.classList.add("fa-minus");

        }

    });

});

// ==========================
// Gallery Lightbox
// ==========================

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(image=>{

    image.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImage.src=image.src;

    });

});

if(closeLightbox){

closeLightbox.addEventListener("click",()=>{

    lightbox.style.display="none";

});

}

if(lightbox){

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});

}

// ==========================
// Back To Top
// ==========================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topBtn.style.display="flex";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ==========================
// Scroll Reveal
// ==========================

const revealElements=document.querySelectorAll(

".card,.facility,.gallery-item,.pricing-card,.review-card,.contact-card"

);

const reveal=()=>{

const trigger=window.innerHeight*0.90;

revealElements.forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<trigger){

el.classList.add("show");

}

});

};

window.addEventListener("scroll",reveal);

window.addEventListener("load",reveal);

// ==========================
// Smooth Scroll
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// ==========================
// Active Navigation
// ==========================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("#navbar a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ==========================
// Footer Year
// ==========================

const year=document.getElementById("year");

if(year){

year.textContent=new Date().getFullYear();

}
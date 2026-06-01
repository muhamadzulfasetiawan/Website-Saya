// ===============================
// PAGE TRANSITION
// ===============================

document.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', function(e){

        const href = this.getAttribute('href');

        if(
            href &&
            !href.startsWith('#') &&
            !href.startsWith('http') &&
            !href.startsWith('mailto')
        ){

            e.preventDefault();

            document.body.style.opacity = '0';

            setTimeout(()=>{
                window.location.href = href;
            },300);

        }

    });

});

window.addEventListener('load', ()=>{

    document.body.style.opacity = '1';

});

// ===============================
// ACTIVE NAVBAR
// ===============================

const currentPage =
window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-link")
.forEach(link => {

    const href = link.getAttribute("href");

    if(href === currentPage){

        link.classList.add("active");

    }

});

// ===============================
// NAVBAR SHADOW
// ===============================

window.addEventListener('scroll', ()=>{

    const navbar =
    document.querySelector('.navbar');

    if(window.scrollY > 20){

        navbar.classList.add('shadow');

    }else{

        navbar.classList.remove('shadow');

    }

});

// ===============================
// TYPING EFFECT
// ===============================

const texts = [
    "Information Technology Student"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect(){

    const target =
    document.getElementById("typing-text");

    if(!target) return;

    if(charIndex < texts[textIndex].length){

        target.textContent +=
        texts[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,100);

    }else{

        setTimeout(eraseEffect,1500);

    }

}

function eraseEffect(){

    const target =
    document.getElementById("typing-text");

    if(charIndex > 0){

        target.textContent =
        texts[textIndex].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(eraseEffect,50);

    }else{

        textIndex++;

        if(textIndex >= texts.length){

            textIndex = 0;

        }

        setTimeout(typeEffect,300);

    }

}

window.addEventListener(
    "load",
    typeEffect
);

// ===============================
// CARD REVEAL ANIMATION
// ===============================

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform =
            "translateY(0)";

        }

    });

});

document.querySelectorAll(".card")
.forEach(card=>{

    card.style.opacity = "0";

    card.style.transform =
    "translateY(40px)";

    card.style.transition =
    "all .8s ease";

    observer.observe(card);

});


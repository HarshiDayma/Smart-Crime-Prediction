// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

};

function scrollTopPage() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}



// ==========================================
// FADE UP ANIMATION
// ==========================================

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

},

{

    threshold: 0.15

}

);

document.querySelectorAll(".fade-up").forEach((el) => {

    observer.observe(el);

});



// ==========================================
// COUNTER ANIMATION
// ==========================================

const counters = document.querySelectorAll(

".stats-card h1, .achievement h1, .hero-stats h3"

);

const speed = 80;

counters.forEach(counter => {

    let started = false;

    const animate = () => {

        if (started) return;

        started = true;

        const target = Number(counter.innerText.replace(/\D/g, ""));

        if (isNaN(target)) return;

        let count = 0;

        const inc = Math.ceil(target / speed);

        const update = () => {

            count += inc;

            if (count >= target) {

                counter.innerText = target + "+";

            } else {

                counter.innerText = count + "+";

                requestAnimationFrame(update);

            }

        };

        update();

    };

    observer.observe(counter);

    counter.addEventListener("animationstart", animate);

    animate();

});



// ==========================================
// PARALLAX HERO EFFECT
// ==========================================

window.addEventListener("mousemove", function(e){

    const card = document.querySelector(".hero-card");

    if(!card) return;

    const x = (window.innerWidth/2 - e.pageX)/45;

    const y = (window.innerHeight/2 - e.pageY)/45;

    card.style.transform =

    `rotateY(${x}deg) rotateX(${-y}deg)`;

});



// ==========================================
// RESET HERO CARD
// ==========================================

window.addEventListener("mouseleave",function(){

    const card=document.querySelector(".hero-card");

    if(card){

        card.style.transform="rotateX(0deg) rotateY(0deg)";

    }

});



// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================

document.querySelectorAll(".primary-btn,.secondary-btn").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(button.clientWidth,button.clientHeight);

circle.style.width=diameter+"px";
circle.style.height=diameter+"px";
circle.style.left=e.offsetX-diameter/2+"px";
circle.style.top=e.offsetY-diameter/2+"px";
circle.classList.add("ripple");

const ripple=button.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

button.appendChild(circle);

});

});
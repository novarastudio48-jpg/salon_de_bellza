// Navbar cambia de color al hacer scroll

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if(window.scrollY > 100){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});

// Animación al aparecer

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";

}

});

},{
threshold:0.15
});

const elements = document.querySelectorAll(
".service-card,.team-card,.gallery-grid img,.stat,.about-text,.about-image,.founder-text,.founder-image"
);

elements.forEach(el=>{

el.style.opacity="0";
el.style.transform="translateY(50px)";
el.style.transition="all .8s ease";

observer.observe(el);

});

// Formulario demo

const form = document.querySelector(".contact-form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const button = form.querySelector("button");

button.innerHTML = "Enviando...";

setTimeout(()=>{

button.innerHTML = "Solicitud Enviada ✓";

alert(
"Gracias por contactarnos. Un especialista se comunicará contigo pronto."
);

form.reset();

setTimeout(()=>{

button.innerHTML = "Solicitar Consulta";

},2500);

},1500);

});

// Contadores animados

const counters = document.querySelectorAll(".stat h3");

const runCounter = (counter)=>{

const target = counter.innerText;

const numericTarget = parseInt(target);

if(isNaN(numericTarget)) return;

let current = 0;

const increment = numericTarget / 100;

const updateCounter = ()=>{

if(current < numericTarget){

current += increment;

counter.innerText = Math.ceil(current);

requestAnimationFrame(updateCounter);

}else{

counter.innerText = target;

}

};

updateCounter();

};

const statObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter = entry.target.querySelector("h3");

runCounter(counter);

statObserver.unobserve(entry.target);

}

});

},{
threshold:0.5
});

document.querySelectorAll(".stat").forEach(stat=>{

statObserver.observe(stat);

});

// Scroll suave para enlaces internos

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target = document.querySelector(
this.getAttribute("href")
);

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});

});
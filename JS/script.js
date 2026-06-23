document.getElementById("bookingForm").addEventListener("submit", function(e){

e.preventDefault();

let name =
document.querySelector('input[type="text"]').value;

let mobile =
document.querySelector('input[type="tel"]').value;

let message =
`New Booking%0AName: ${name}%0AMobile: ${mobile}`;

window.open(
`https://wa.me/917223075923?text=${message}`,
"_blank"
);

});
const menuBtn =
document.querySelector(".menu-btn");

const menu =
document.querySelector("nav ul");

menuBtn.addEventListener("click",()=>{

menu.classList.toggle("active");

});
window.addEventListener("load",()=>{

document.getElementById("loader")
.style.display="none";

});
const slides =
document.querySelectorAll(".slide");

let currentSlide = 0;

setInterval(()=>{

slides[currentSlide]
.classList.remove("active");

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

slides[currentSlide]
.classList.add("active");

},3000);
const counters =
document.querySelectorAll(".stat-box h2");

counters.forEach(counter=>{

let start = 0;

let end =
parseInt(counter.innerText);

let speed = 50;

let count = setInterval(()=>{

start++;

counter.innerText = start + "+";

if(start >= end){

clearInterval(count);

}

},speed);

});
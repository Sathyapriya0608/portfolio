// Smooth scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior:"smooth"
})

})

})

/* PARTICLES BACKGROUND */

particlesJS("particles-js", {
particles: {
number: {
value: 80
},
color: {
value: "#ff7b00"
},
shape: {
type: "circle"
},
opacity: {
value: 0.5
},
size: {
value: 3
},
line_linked: {
enable: true,
distance: 150,
color: "#ff7b00",
opacity: 0.4,
width: 1
},
move: {
enable: true,
speed: 3
}
},

interactivity: {
events: {
onhover: {
enable: true,
mode: "repulse"
}
}
},

retina_detect: true
});
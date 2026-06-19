document.addEventListener("DOMContentLoaded", () => {

const text =
"Explore the technologies used to defend networks, systems, and data from cyber threats.";

let i = 0;

function typeWriter(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,40);

}

}

typeWriter();

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target =
+counter.dataset.target;

const current =
+counter.innerText;

const increment =
Math.max(1,target/100);

if(current < target){

counter.innerText =
Math.ceil(current+increment);

setTimeout(update,20);

}else{

counter.innerText =
target;

}

};

update();

});

const reveals =
document.querySelectorAll(".reveal");

function revealElements(){

reveals.forEach(item=>{

const top =
item.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

item.classList.add("active");

}

});

}

window.addEventListener("scroll",revealElements);

revealElements();

});
// main.js

let clickable = document.getElementById('clickable');
let rotate = document.getElementById('wiggle');

function the_wiggle() {
    rotate.classList.remove('wiggle')
    rotate.classList.add('wiggle')
}

clickable.addEventListener("click", the_wiggle)
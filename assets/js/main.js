// main.js

let clickable = document.getElementById('clickable');
let rotate = document.getElementById('wiggle1');
let rotate2 = document.getElementById('wiggle2');

function the_wiggle1() {
    rotate.classList.remove('wiggle1');
    void rotate.offsetWidth;
    rotate.classList.add('wiggle1');
}

function the_wiggle2() {
    rotate2.classList.remove('wiggle2');
    void rotate2.offsetWidth;
    rotate2.classList.add('wiggle2');
}

clickable.addEventListener("click", the_wiggle1);
clickable.addEventListener("click", the_wiggle2);
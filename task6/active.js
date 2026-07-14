const time = document.getElementById("time");
const start = document.getElementById("start");
const box = document.getElementById("box");

start.onclick = function () {
    box.style.animationDuration= time.value+"s";
     box.style.animationPlayState = "running";
};



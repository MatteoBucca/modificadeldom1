function bottone1(){
var c = document.getElementById("myCanvas");
var ctx = c.getContext("2d");
let size = 500;      
let step = 25;      
while (size > 0) {
    ctx.fillStyle = "#" + Math.floor(Math.random() * 16777215).toString(16);
    let x = (c.width - size) / 2;
    let y = (c.height - size) / 2;
    ctx.fillRect(x, y, size, size);
    size -= step; 
}
}
function bottone2() {
    var canvas = document.getElementById("myCanvas");
    var ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    let x = centerX;
    let y = centerY;
    let angolo = 0;
    const lengths = [5, 15, 25, 40, 50, 50, 60, 60, 70, 70, 90, 90, 110, 110];

    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let len of lengths) {
        x += Math.cos(angolo) * len;
        y += Math.sin(angolo) * len;
        ctx.lineTo(x, y);
        angolo += Math.PI / 2;
    }
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#000";
    ctx.stroke();
}


const titolo = document.getElementById("titolo");
const bottone = document.getElementById("bottonecambio");
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");
let stato = 1; 
bottone.addEventListener("click", () => {
    if (stato === 1) {
        titolo.textContent = "Prontone";
        bottone.textContent = "Disegna";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stato = 2;

    } else if (stato === 2) {
        titolo.textContent = "Disegnone!";
        bottone.textContent = "Ricomincia";
        ctx.fillStyle = "orange";
        ctx.fillRect(20, 20, 260, 260);
        stato = 3;

    } else if (stato === 3) {
        titolo.textContent = "Ciaone";
        bottone.textContent = "Cambia testo";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
         stato = 1;
    }
});

    
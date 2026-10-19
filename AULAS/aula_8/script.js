/*
let idades = [18,19];
console.log(idades);

idades.push(20);
console.log(idades);

idades.pop();
console.log(idades);


/*let retangulo = {
    x: 10,
    y: 10,
    l: 50,
    a: 30,
    cor1: "blue",
    cor2: "red"
}
*/

class retangulo {
    constructor(x, y, l, a, cor1, cor2){
        this.x = x;
        this.y = y;
        this.l = l;
        this.a = a;
        this.cor1 = cor1;
        this.cor2 = cor2;
    }
    desenha(){
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.fillStyle = this.cor2;
        ctx.strokeStyle = this.cor1;
        ctx.strokeRect(this.x, this.y, this.l, this.a);
        ctx.fillRect(this.x, this.y, this.l, this.a);
        ctx.closePath();
    }
}

let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let r1 = new retangulo(10, 10, 50, 50, "black", "coral");
let r2 = new retangulo(340, 10, 50, 50, "black", "pink");
let r3 = new retangulo(10, 340, 50, 50, "black", "purple");
let r4 = new retangulo(340, 340, 50, 50, "black", "red");

r1.desenha();
r2.desenha();
r3.desenha();
r4.desenha()


let aux = 1

function animacao(){
    //apaga canvas
    ctx.clearRect(0, 0, 400, 400);

    //move objeto
    if (r1.x == 340){
        aux = -5;
    }

    if(r1.x == 0){
        aux = 5;
    }
    
    r1.x += aux;
    //desenha novamente

    r1.desenha();

    requestAnimationFrame(animacao);
}

animacao();
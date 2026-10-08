function adivinhar(){
    let numero = document.getElementById("n").value;
    let x = Math.floor((Math.random() * 100)+1);
    let not = "";

    if(numero < x){
        not = "Número menor";
        console.log(not)
    }else if(numero > x){
        not = "Número maior";
        console.log(not)
    }else if(numero == x){
        not = "Número igual";
        console.log(not)
    }

    document.getElementById("resp").innerHTML = not
}
console.log(document.getElementById("nome").innerHTML);

document.getElementById("nome").innerHTML = "Keity"




function imprimir(){
    let x = document.getElementById("i1").value;
    console.log(x);
    document.getElementById("s1").innerHTML = x;
}

function ex1(){
    let nome = document.getElementById("ex1_nome").value;
    let idade = document.getElementById("ex1_idade").value;
    let ano_atual = 2026;
    let ano_nascimento = ano_atual - idade;

    let resposta = "Olá " + nome + ", o seu ano de nascimento é " + ano_nascimento + "!";
    document.getElementById("r1").innerHTML = resposta;
}

function soma(a, b){
    return a + b;
}

function mult(a, b){
    return a * b;
}

console.log(soma(8,4));
console.log(mult(8,4));

function increm(){
    let numero = document.getElementById("n1").value;

    let resp = "";
    for (let i = 0; i <= numero; i++){
        resp += i + "";
    }
    document.getElementById("r2").innerHTML = resp;
}
let http = require("http");
let express = require("express");
let  bodyParser = require('body-parser');

let app = express();
app.use(express.static("./public"));
app.use(bodyParser.urlencoded({extended: false }));
app.use(bodyParser.json());
app.set("view engine", "ejs");
app.set("views", "./views");

let server = http.createServer(app);

server.listen(80);

console.log("Conexão realizada com sucesso!")

app.post("/cadastra", function(requisicao, resposta){
    let nome = requisicao.body.nome;
    let senha = requisicao.body.senha

    console.log(nome, senha);
})

app.get("/login", function(requisicao, resposta){
    let nome = requisicao.query.nome;
    let senha = requisicao.query.senha

    resposta.render("resposta.ejs", {
        nome_template: nome, senha_teplate: senha}
    );
})
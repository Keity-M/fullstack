let colors = require("colors");
let http = require("http");
let express = require("express");
const console = require("console");
let bodyParser = require("body-parser");
let mongodb  = require("mongodb");

const MongoClient = mongodb.MongoClient;
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri, { useNewUrlParser: true });

let dbo = client.db("exemplo_bd");
let usuarios = dbo.collection("usuarios");
let posts = dbo.collection("posts")

let app = express();
app.use(express.static("./public")); 
app.use(bodyParser.urlencoded({extended: false }))
app.use(bodyParser.json());
app.set('view engine', 'ejs');
app.set('views', './views');

let server = http.createServer(app);
server.listen(80);

console.log("Conexão realizada com sucesso!");

//////////////////////////////////////////////

app.get("/voltar", function(req,res){
    res.redirect("lista.ejs")
})

app.get("/dados", function(req, resp) {
    let aluno = req.query.aluno;
    let ex = req.query.ex;
    let carga = req.query.carga;

    let data = {
        db_aluno: aluno,
        db_ex: ex,
        db_carga: carga
    }

    posts.insertOne(data, function (err) {
      if (err) {
        console.log(err);
        resp.render('resposta_nok.ejs', {resposta: "Erro: a carga informada não é um número válido"})
      }else {
        res.render('resposta_ok.ejs',{nome_aluno: nome, carga_aluno: carga})

        let data = {}
        posts.find(data).toArray(function(err, itens){
            res.render('lista.ejs', {itens})        
        })
      };
    });
});
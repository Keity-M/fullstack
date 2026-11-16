let  colors = require("colors");
let http = require("http");
let express = require("express");
const console = require("console");
let bodyParser = require("body-parser");
let mongodb = require("mongodb");

const MongoClient = mongodb.MongoClient;
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri, { useNewUrlParser: true });

let dbo = client.db("exemplo_bd");
let usuarios = dbo.collection("usuarios");

let app = express();
app.use(express.static("./public"));
app.use(bodyParser.urlencoded({extended: false }));
app.use(bodyParser.json());
app.set("view engine", "ejs");
app.set("views", "./views");


let server = http.createServer(app);
server.listen(3000);

console.log("Conexão realizada com sucesso!".rainbow);

///////////////////

app.get("/cadastrar_get", function(req, res){
    let nome = req.query.nome;
    let sobrenome = req.query.sobrenome;
    let email = req.query.email;
    let senha = req.query.senha;

    console.log(nome, sobrenome, email, senha);
});

app.post("/cadastrar", function(req, res){
    let nome = req.body.nome;
    let sobrenome = req.body.sobrenome;
    let email = req.body.email;
    let senha = req.body.senha;

    console.log(nome, sobrenome, email, senha);
})

///////////////////////////

app.post("/cadastrar_usuario", function(req, resp) {
    let data = { db_nome: req.body.nome, db_login: req.body.login, db_senha: req.body.senha };

    usuarios.insertOne(data, function (err) {
      if (err) {
        console.log(err);
        resp.render('resposta_usuario.ejs', {resposta: "Erro ao cadastrar usuário!"})
      }else {
        resp.render('resposta_usuario.ejs', {resposta: "Usuário cadastrado com sucesso!"})        
      };
    });
  });

app.post("/logar_usuario", function(req, resp) {
  let login = req.body.login;
  let senha = req.body.senha;

  let data = {db_login: login, db_senha: senha};

  usuarios.find(data).toArray(function(err, itens) {
    console.log(itens);
    if(err){
      resp.render('resposta_usuario.ejs', {resposta: "Erro ao buscar usuário!"})
    }else if(itens.length == 0){
      resp.render('resposta_usuario.ejs', {resposta: "Usuário ou senha não encontrado!"})
    }else{
      resp.render('resposta_usuario.ejs', {resposta: "Usuário logado com sucesso!"})
    }
})
})

///////////////////////////

app.post("/editar_usuario", async function(req, resp){
  let login = req.body.login;
  let senha = req.body.senha;
  let novasenha = req.body.novasenha;

  let data = {db_login: login, db_senha: senha};
  let newdata = {$set: {db_senha: novasenha}};

  const result = await usuarios.updateOne(data, newdata);
  console.log(result);

  if(result.metchedCount == 0){
    resp.render('resposta_usuario.ejs', {resposta: "Usuário ou senha não encontrado!"})
  }else{
    resp.render('resposta_usuario.ejs', {resposta: "Senha atualizada com sucesso!"})
  }
})

app.post("/remover_usuario", async function(req, resp){

  let login = req.body.login;
  let senha = req.body.senha;
  let data = {db_login: login, db_senha: senha};

  const result = await usuarios.updateOne(data);
  console.log(result);

  if(result.metchedCount == 0){
    resp.render('resposta_usuario.ejs', {resposta: "Usuário ou senha não encontrado!"})
  }else{
    resp.render('resposta_usuario.ejs', {resposta: "Usuário removido com sucesso!"})
  }

})

//////////////////////////

app.post("/for", function(req, res){
  let qtde = req.query.qtde;
  res.render("for.ejs", {qtde: qtde})
})

//npm init -y//
//npm install ejs//
//npm install express//
//criar: post//
//buscar: get//

/////////////////RODAR SERVIDOR////////////////////

let http = require("http");
let express = require("express");
const console = require("console");
let bodyParser = require("body-parser");

let app = express();
app.use(express.static("./public")); 
app.use(bodyParser.urlencoded({extended: false }))
app.use(bodyParser.json());
app.set('view engine', 'ejs');
app.set('views', './views');

let server = http.createServer(app);
server.listen(80);

console.log("Servidor rodando ...");

/////////////////CREATE////////////////////

app.get("/criar", function(req, resp) {
    let data = { db_nome: req.query.nome, db_login: req.query.login, db_senha: req.query.senha };

    usuarios.insertOne(data, function (err) {
      if (err) {
        console.log(err);
        resp.render('resposta.ejs', {resposta: "Erro ao cadastrar usuário!"})
      }else {
        resp.render('resposta.ejs', {resposta: "Usuário cadastrado com sucesso!"})        
      };
    });
  });

/////////////////READ////////////////////

app.post("/ler", function(req, resp) {
    let data = {db_login: req.body.login, db_senha: req.body.senha };

    usuarios.find(data).toArray(function(err, items) {
      console.log(items);
      if (items.length == 0) {
        resp.render('resposta.ejs', {resposta: "Usuário/senha não encontrado!"})
      }else if (err) {
        resp.render('resposta.ejs', {resposta: "Erro ao logar usuário!"})
      }else {
        resp.render('resposta.ejs', {resposta: "Usuário logado com sucesso!"})        
      };
    });
  });

/////////////////UPDATE////////////////////

app.post("/atualizar", async function(req, resp) {
	try {
		let filtro = { db_login: req.body.login, db_senha: req.body.senha };
		let newData = { $set: { db_senha: req.body.novasenha } };


		const result = await usuarios.updateOne(filtro, newData);
		console.log(result);


		if (result.matchedCount == 0) {
			resp.render('resposta', { resposta: "Usuário/senha atual não encontrado!" });
		} else {
			resp.render('resposta', { resposta: "Usuário atualizado com sucesso!" });
		}
	} catch (err) {
	console.error(err);
	resp.render('resposta', { resposta: "Erro ao atualizar usuário!" });
	}
});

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

console.log("Servidor rodando ...".rainbow);

/////////////////////////////////

app.get("/blog", function(req, res){
    let itens = [];
    res.render("blog.ejs", {itesn})
})

app.get("/criar", function(req, res){
    res.redirect("criar_post.html")
})

app.get("/criar_post", function(req, res){
    let titulo = req.query.titulo;
    let resumo = req.query.resumo;
    let conteudo = req.query.conteudo;

    let data = {
        db_titulo: titulo, 
        db_resumo: resumo, 
        db_conteudo: conteudo
    }

    post.insertOne(data, function (err){
        if(err){
            console.log(err);
            res.render('resposta_usuario.ejs', {resposta: "Erro"})
        }else {
            let data = {}
                post.find(data).toArray(function(err, itens){
                    res.render('blog.ejs', {itens})
                })
        };
    });
})

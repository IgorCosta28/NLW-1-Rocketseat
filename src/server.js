const express = require("express");
const server = express();

//Importa o banco de dados
const db = require("./database/db.js")

//configura a pasta publica
//Tornala visivel na url da pagina 
server.use(express.static("public"))

//habilitar o uso de req.body na nossa aplicação
server.use(express.urlencoded({extended:true}))

//utilizando template engine(nunjucks)
const numjuncks = require("nunjucks")
numjuncks.configure("src/views",{
    express:server,
    noCache:true
})

//configura caminhos da minha aplicação
//pagína inicial
//req: requisição
//res: resposta

server.get("/",(req,res)=>{
    //__dirname: retorna o diretorio atual do arquivo
    //res.sendFile(__dirname + "/views/index.html");
    
    //.render(): e uma metodo do numjuncks, ele ira renderizar a pagina
    // E possivel ultilizalo aqui na Express por causa da configuracao
    return res.render("index.html");
});

server.get("/create-pont",(req,res)=>{

    console.log(req.query);

    //__dirname: retorna o diretorio atual do arquivo
    //res.sendFile(__dirname + "/views/create-pont.html");
    return res.render("create-pont.html");
});

server.post("/save-point",(req,res)=>{
    //req.body: corpo de formulario
    console.log(req.body.address2);
    
    //inserir dados no banco de dados 
    const query = `
    INSERT INTO places(
         image,
         name,
         address,
         addresS2,
        state,
         city,
         items 
    ) VALUES (?,?,?,?,?,?,?);`

    const values = [
        req.body.image,
        req.body.name,
        req.body.address,
        req.body.address2,
        req.body.state,
        req.body.city,
        req.body.items
    ]

    function afterInsertData(err) {
        if (err) {
            console.log(err)
            return res.send("ERRO NO CADASTRO")
        }
        console.log("Cadastrado com sucesso");
        console.log(this);
        return res.render("create-pont.html",{saved:true})
    }

    db.run(query,values,afterInsertData)
    
})

server.get("/search",(req,res)=>{

    const search = req.query.search

    if (search == "") {
        //pesquisa vazia 
        return res.render("search-results.html",{total:0});
    }

    //pegar os dados do banco de dados
    db.all(`SELECT * FROM places WHERE city LIKE '%${search}%'`, function (err, rows) {
        if (err) {
            return console.log(err)
        }
        //console.log("Dados da tabela");
        //console.log(rows);

        const total = rows.length

        return res.render("search-results.html",{places:rows, total:total});

    })

    //__dirname: retorna o diretorio atual do arquivo
    //res.sendFile(__dirname + "/views/create-pont.html");
});

//ligar o servidor
server.listen(3000);

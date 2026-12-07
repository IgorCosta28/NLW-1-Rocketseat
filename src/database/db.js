//Importa a dependencia do sqlite3
const sqlite3 = require("sqlite3").verbose();

// //cria o objeto que ira fazer as operacoes do bando de dados
const db = new sqlite3.Database("./src/database/database.db")
module.exports = db;
// ////ultilizar o obejeto de bancos de dados, para nossas oparecoes 
// db.serialize(() => {
//     //cria uma tabela
//     db.run(`
//         CREATE TABLE IF NOT EXISTS places(
//             id INTEGER PRIMARY KEY AUTOINCREMENT,
//             image TEXT,
//             name TEXT,
//             address TEXT,
//             addresS2 TEXT,
//             state TEXT,
//             city TEXT,
//             items TEXT
//         );
//     `)

//     //Inserir dados na tabela
//     const query = `
//     INSERT INTO places(
//         image,
//         name,
//         address,
//         addresS2,
//         state,
//         city,
//         items 
//     ) VALUES (?,?,?,?,?,?,?);
//     `

//     const values = [
//         "https://images.unsplash.com/photo-1567393528677-d6adae7d4a0a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=750&q=80",
//         "Pepersider",
//         "Guilherme Gemballa, Jardim América",
//         "Nº 260",
//         "Catarina",
//         "Rio do Sul",
//         "Papéis e Papelão"
//     ]

//     function afterInsertData(err) {
//         if (err) {
//             return console.log(err)
//         }
//         console.log("Cadastrado com sucesso");
//         console.log(this);
//     }

//     db.run(query,values,afterInsertData)

//     //consulta dados da tabela
//     db.all(`SELECT * FROM places`, function (err, rows) {
//         if (err) {
//             return console.log(err)
//         }
//         console.log("Dados da tabela");
//         console.log(rows);
//     })

//     //deleta dados da tabela 
//     db.run(`DELETE FROM places WHERE id = ?`, [5], function (err) {
//         if (err) {
//             return console.log(err)
//         }
//         console.log("Registro deletado com sucesso");
//     })


// })
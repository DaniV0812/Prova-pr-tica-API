/* 
Instale as bibliotecas e o cliente de API:
npm init
npm i express
Procure pela extensão RapidAPI Client no VSCode.
*/
// Para executar a API no terminal: node index.js
// Link para testar a API: http://localhost:3000/rota

const express = require("express");
const app = express();
const fs = require("fs");
app.use(express.json());

let filmes = JSON.parse(fs.readFileSync("filmes.json"));

app.get("/filmes", (req, res) => {
    res.json(filmes);
});

app.get("/filmes/:id", (req, res) => {
    let id = Number(req.params.id);

    let filme = filmes.find(f => f.id == id);

    if (filme) {
        res.json(filme);
    } else {
        res.status(404).json({ erro: "Filme não encontrado" });
    }
});

app.post("/filmes", (req, res) => {
    let novoFilme = req.body;

    filmes.push(novoFilme);

    fs.writeFileSync("filmes.json", JSON.stringify(filmes, null, 2));

    res.status(201).json({ mensagem: "Filme cadastrado com sucesso!" });
});

app.delete("/filmes/:id", (req, res) => {
    let id = Number(req.params.id);

    let filme = filmes.find(f => f.id == id);

    if (!filme) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }

    filmes = filmes.filter(f => f.id != id);

    fs.writeFileSync("filmes.json", JSON.stringify(filmes, null, 2));

    res.json({ mensagem: "Filme removido com sucesso!" });
});

app.get("/filmes/genero/:genero", (req, res) => {
    let genero = req.params.genero;

    let lista = filmes.filter(f => f.genero == genero);

    if (lista.length > 0) {
        res.json(lista);
    } else {
        res.status(404).json({ erro: "Nenhum filme desse gênero" });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
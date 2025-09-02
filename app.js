//Exercicio 4

const express = require('express');
const app = express ();
const PORT = 8081;
const fs = require("fs");


app.get("/livros", (req,res)=>{
    try {
        const data = fs.readFileSync("./livros.json", "utf-8")
        
        let livros = JSON.parse(data); //converter o conteúdo para objeto JS

        let {titulo, autor, ano} = req.query;

        if(titulo){  //filtro dos títulos
            livros = livros.filter(
                livro =>
                    livro.titulo.toLowerCase()
                    .includes(titulo.toLowerCase())
            )
        }

        if(autor){ //filtro do autor
            livros = livros.filter(
                livro => 
                    livro.autor.toLowerCase()
                    .includes(autor.toLowerCase())
            )
        }

        if(ano){ //filtro do ano
            livros = livros.filter(
                livro =>
                    livro.ano == parseFloat(ano)
            )
        }

        res.status(200).json(livros); //mostrar o status de sucesso

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).json({message: "Erro interno no servidor"})  //mensagens de erro tanto no json quanto no servidor
    }
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
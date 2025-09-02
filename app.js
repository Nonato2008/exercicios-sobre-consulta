//Exercicio 2

const express = require('express');
const app = express ();
const PORT = 8081;
const fs = require("fs");


app.get("/usuarios", (req,res)=>{
    try {
        const data = fs.readFileSync("./usuarios.json", "utf-8")
        
        let usuarios = JSON.parse(data); //converter o conteúdo para objeto JS

        let {nomesUsuarios} = req.query;

        if(nomesUsuarios){ //filtro para nomes
            usuarios = usuarios.filter(
                usuario =>
                    usuario.nome.toLowerCase()
                .includes(nomesUsuarios.toLowerCase()));
        }

        res.status(200).json(usuarios); //mostrar o status de sucesso

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).json({message: "Erro interno no servidor"})  //mensagens de erro tanto no json quanto no servidor
    }
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
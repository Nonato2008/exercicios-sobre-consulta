//Exercicio 1

const express = require('express');
const app = express ();
const PORT = 8081;
const fs = require("fs");


app.get("/usuarios", (req,res)=>{
    try {
        const data = fs.readFileSync("./usuarios.json", "utf-8")
        
        const usuarios = JSON.parse(data); //converter o conteúdo para objeto JS


        res.status(200).json(usuarios); //mostrar o status de sucesso

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).json({message: "Erro interno no servidor"})  //mensagens de erro tanto no json quanto no servidor
    }
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
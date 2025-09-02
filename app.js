//Exercicio 3

const express = require('express');
const app = express ();
const PORT = 8081;
const fs = require("fs");


app.get("/eventos", (req,res)=>{
    try {
        const data = fs.readFileSync("./eventos.json", "utf-8")
        
        let eventos = JSON.parse(data); //converter o conteúdo para objeto JS

        const {dataEvento} = req.query;

        if(dataEvento){//filtro para data do evento 
            eventos = eventos.filter(
                eventos =>
                    eventos.data.toLowerCase()
                    .includes(dataEvento.toLowerCase())
            )
        }


        res.status(200).json(eventos); //mostrar o status de sucesso

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).json({message: "Erro interno no servidor"})  //mensagens de erro tanto no json quanto no servidor
    }
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
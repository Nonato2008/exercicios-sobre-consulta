//Exercicio 5

const express = require('express');
const app = express ();
const PORT = 8081;
const fs = require("fs");


app.get("/produtos/:pagina", (req,res)=>{
    try {
        const data = fs.readFileSync("./produtos.json", "utf-8")
        
        let produtos = JSON.parse(data); //converter o conteúdo para objeto JS

        const {pagina} = req.params;
        let qtd = produtos.length;

        if (pagina == undefined | pagina == "" || isNaN(pagina)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`)
        }

        
        if(pagina){
            let contador = pagina * 10 //parte para colocar quantidade de itens minima e máxima apartir do número da página
            let outro = contador - 10
            produtos = produtos.slice(outro, contador) //metódo slice para mostrar apenas 10 itens
        }

        if(produtos.length<=0){
            produtos = res.status(404).send("Não há produto nesta página!") //alerta para páginas sem produto
        }

        res.status(200).json(produtos); //mostrar o status de sucesso

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON", error);
        res.status(500).json({message: "Erro interno no servidor"})  //mensagens de erro tanto no json quanto no servidor
    }
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
//Atividade 1
const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/usuario/novo', (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        console.log(nome, email, senha);
        //novoUsuario: para o terminal mostrar as informações que o usuário colocou
        if (nome == undefined || email == undefined || senha == undefined || nome.length >= 3 || email.include(`@`) || senha.length >= 4) {
            return res.status(400).send(`Você digitou um dos campos errado! Tente novamente.`)
            //if: para o usuário não digitar o nome, senha e email errados
        }
        res.status(201).json({ message: `Bem vindo, ${nome}!` });
    } catch (error) {
        console.error(`Erro: `, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})
//Atividade 2
const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs")

app.use(express.json());

app.post(`/notas/media`, (req, res) => {

    try {
        const { nome, notasAlunos } = req.body;
//nome: armazena o nome do aluno
//notasAlunos: armazena as notas do alunos
        const somatoria = notasAlunos.reduce((acc, nota) => acc + nota);
//somatoria: vai ser o resultado da soma de todas as notas para fazer a média em seguida
        const media = somatoria / notasAlunos.length;
//media: o resultado da média do aluno
        if (media < 6) {
            res.status(201).json({ menssagem: (`${nome} foi reprovado! A media dele(a) é ${media}`) });
        } else {
            res.status(201).json({ menssagem: (`${nome} foi aprovado! A media dele(a) é ${media}`) });
        }



    } catch (error) {
        console.error(Erro, error)
        res.status(500).json({ errorMassage: error });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})
//Atividade 2
const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs")

app.use(express.json());

app.post(`/notas/media`, (req, res) => {

    try {
        const { nome, notasAlunos } = req.body;
        const somatoria = notasAlunos.reduce((acc, nota) => acc + nota);
        const media = somatoria / notasAlunos.length;
        if (media < 6) {
            res.status(201).json({ menssagem: (`O aluno ${nome} está reprovado a media dele é de ${media}`) })
        } else {
            res.status(201).json({ menssagem: (`O aluno ${nome} esta Aprovado a media dele foi de ${media}`) })
        }



    } catch (error) {
        console.error(Erro, error)
        res.status(500).json({ errorMassage: error });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})
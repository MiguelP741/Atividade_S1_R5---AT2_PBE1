//Atividade 3
const express = require("express"); 
const app = express(); 
const PORT = 8081; 
app.use(express.json()); 

app.post("/soma", (req, res) => {
    try {
        const numeros = req.body.numeros; 
        for (const numero of numeros) {
            if (isNaN(numero)) {
                return res.status(400).json({ message: "isso não é um número! Tente novamente." });
            }
        }
        const resultado = numeros.reduce((todosNumeros, numero) => {
            return todosNumeros + numero;
        }, 0);     
        res.status(200).json({ message: `A soma dos números foi: ${resultado}` });
    } catch (error) {
        console.error("Erro ao ler o arquivo JSON");
        res.status(500).send("Erro interno no servidor");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
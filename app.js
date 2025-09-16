//Atividade 1
const express = require('express');
const app = express();
const PORT = 8081;
const fs = require("fs")

app.use(express.json());

app.post('/usuario/novo', (req, res) => { 
    try {
        const {nome, senha, email } = req.body;
//nome: armazena o nome da pessoa
//senha: armazena a senha da pessoa
//email: armazena o email da pessoa

        if (!nome || !email || !senha) {
            return res.status(400).json({ error: "Nome, email e senha são obrigatórios." });
        }

        if (nome.length < 3) {
            return res.status(400).json({ error: "O nome deve conter pelo menos 3 caracteres." });
        }
//para a pessoa não logar uma conta com nome com menos de três caracteres
        if (!email.includes('@')) {
            return res.status(400).json({ error: "O email deve conter @."});
        }
//para a pessoa não logar um email sem @
        if (senha.length < 4) {
            return res.status(400).json({ error: "A senha deve conter pelo menos 4 caracteres."});
        }
//para a pessoa não logar uma conta com senha com menor de quatro caracteres
        
        let novoUsuario = [];
//novoUsuario: vai armazenar todas as informações do usuário em um vetor
        if (fs.existsSync('usuarios.json')) {
            const data = fs.readFileSync('usuarios.json', 'utf-8');
            novoUsuario = JSON.parse(data);

        }else {
            novoUsuario = [];
            
        }

            const criacaoUsuario = {nome, email, senha };
            novoUsuario.push(criacaoUsuario);

            fs.writeFileSync('usuarios.json', JSON.stringify(novoUsuario, null, 2));
            res.status(201).json(criacaoUsuario);

        } catch (error) {
            console.error("Erro ao ler o arquivo JSON");
            res.status(500).send("Erro interno no servidor");
        }
    });


app.listen(PORT, () => {
    console.log(`Servidor rodando em HTTP://localhost:${PORT}`);
});
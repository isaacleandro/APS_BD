//APS - Tecnicas de Implementação de Banco de Dados
//Aluno: Isaac Leandro Luna Araujo  


const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'plataforma_cursos'
});

// CREATE
app.post('/alunos', (req, res) => {
    const { nome, email, telefone } = req.body;
    conexao.query(
        'INSERT INTO alunos (nome, email, telefone) VALUES (?, ?, ?)',
        [nome, email, telefone],
        (erro) => {
            if (erro) throw erro;
            res.send('Aluno cadastrado!');
        }
    );
});

// READ
app.get('/alunos', (req, res) => {
    conexao.query('SELECT * FROM alunos', (erro, resultado) => {
        if (erro) throw erro;
        res.json(resultado);
    });
});

// UPDATE
app.put('/alunos/:id', (req, res) => {
    const { nome } = req.body;
    const { id } = req.params;

    conexao.query(
        'UPDATE alunos SET nome = ? WHERE id_aluno = ?',
        [nome, id],
        (erro) => {
            if (erro) throw erro;
            res.send('Aluno atualizado!');
        }
    );
});
// DELETE
app.delete('/alunos/:id', (req, res) => {
    const { id } = req.params;

    conexao.query(
        'DELETE FROM alunos WHERE id_aluno = ?',
        [id],
        (erro) => {
            if (erro) throw erro;
            res.send('Aluno removido!');
        }
    );
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
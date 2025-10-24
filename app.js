// Importa os modulos Necessarios 
const express = require("express");
const fs = require("fs"); // <-- File System para manipular os arquivos
const app = express ();
const PORT = 8081;

/**
* Rota GET / usuarios 
*Lista todos os usuarios ou filtra por nome via parametro de query (?nome=...)
*Exemplo: GET /usuarios?nome=ana 
*/ 

app.get('/usuarios', (req, res) => {
    try {
        // Lê o arquivo usuarios
        const data = fs.readFileSync ('usuarios.json');
        const usuarios = JSON.parse(data);

        // Captura o Parametro de query chamado 'nome'
        const {nome} = req.query;

        // Se nome for fornecido, filtra  ignorando maiusculas/minusculas
        let resultado = usuarios;
        if (nome) {
            resultado = usuarios.filter(user => 
                user.nome.toLowerCase().includes(nome.toLocaleLowerCase())
            );
        }

        // Retorna o resultado (Filtrado ou completo)
        res.status(200).json(resultado);

    } catch (error) {
        // Em caso de erro na leitura/parse, retorna status 500 (erro de servidor)
        res.status(500).json({ erro: 'Erro ao ler arquivos de usuarios.'});
    }
});

/**
 * Rotas GET/ usuarios/:id 
 * Busca um Usuario pelo seu ID usando parametros de path
 * Exemplo : GET /usuarios/2
 */

app.get('/usuarios/:id', (req, res) => {
    try {
        // Le o arquivos de Usuarios
        const data = fs.readFileSync('usuarios.json');
        const usuarios = JSON.parse(data);

        // Captura o parametro de patch chamado 'id'
        const {id} = req.params;
        // Procura o usuario que tenha o id igual ao passado na URL
        const usuario = usuarios.find (user => user.id == id);
         
        if (usuario) {
            // Retorna o Usuario encontrado 
            res.status(200).json(usuario);
        } else {
            // Se nao encontrar, responde 404
            res.status(404).json({erro: 'Erro ao ler arquivos de Usuarios.'});
        }
    } catch (error) {
        // Em caso de erro, responde erro 500
        res.status(500).json({erro: 'Erro ao ler arquivos de usuarios.'});
    }
});

// Inicia o Servidor 
app.listen(PORT, () =>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
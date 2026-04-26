const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/produtos', (req, res) => {
  db.query('SELECT * FROM produtos', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.post('/produtos', (req, res) => {
  const { nome, preco, descricao } = req.body;
  db.query(
    'INSERT INTO produtos (nome, preco, descricao) VALUES (?, ?, ?)',
    [nome, preco, descricao],
    (err) => {
      if (err) throw err;
      res.send('Produto adicionado com sucesso');
    }
  );
});

app.delete('/produtos/:id', (req, res) => {
  db.query('DELETE FROM produtos WHERE id = ?', [req.params.id], (err) => {
    if (err) throw err;
    res.send('Produto removido');
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
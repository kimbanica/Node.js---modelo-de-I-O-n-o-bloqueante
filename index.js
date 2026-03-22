const express = require('express');
const app = express();
const port = 3000;

// rota inicial
app.get('/', (req, res) => {
  res.send(`
    <h1>Exemplo Node.js - modelo de I/O não bloqueante</h1>
    <p>Teste estas rotas:</p>
    <ul>
      <li><a href="/mensagem">/mensagem</a> (demora 5 segundos)</li>
      <li><a href="/status">/status</a> (responde na hora)</li>
    </ul>
  `);
});

// rota que simula processamento demorado
app.get('/mensagem', (req, res) => {
  console.log('Recebi uma solicitação de mensagem...');

  setTimeout(() => {
    res.send('Mensagem processada após 5 segundos.');
  }, 5000);
});

// rota rápida
app.get('/status', (req, res) => {
  res.send('Servidor ativo e respondendo imediatamente.');
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
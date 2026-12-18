const express = require('express');
const path = require('path');

const app = express();
const PORTA = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', [path.join(__dirname, 'views'), path.join(__dirname, '..', 'views')]);
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/', (req, res) => {
  res.render('index', { resultado: null, erro: null });
});

app.get('/resultado', (req, res) => {
  const { nome, nota1, nota2, nota3 } = req.query;

  const textos = [nota1, nota2, nota3];
  const notas = textos.map(Number);
  const notasValidas = textos.every(
    (texto, i) => typeof texto === 'string' && texto.trim() !== '' &&
                  notas[i] >= 0 && notas[i] <= 10
  );

  if (typeof nome !== 'string' || !nome.trim() || !notasValidas) {
    return res.status(400).render('index', {
      resultado: null,
      erro: 'Informe o nome e três notas entre 0 e 10.'
    });
  }

  const media = (notas[0] + notas[1] + notas[2]) / 3;

  let situacao = 'Reprovado';
  if (media >= 7) situacao = 'Aprovado';
  else if (media >= 5) situacao = 'Recuperação';

  const resultado = {
    nome: nome.trim(),
    notas,
    media: media.toFixed(2),
    situacao
  };

  res.render('index', { resultado, erro: null });
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});

const path = require('path')
const express = require('express')

const app = express()
const PORT = process.env.PORT || 3000

// Usa o EJS para gerar as páginas, a partir da pasta "views"
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// Permite ler os valores enviados pelo formulário (req.body)
app.use(express.urlencoded({ extended: false }))

// Exibe a página com o formulário
app.get('/', (req, res) => {
    res.render('formulario')
})

// Recebe os valores do formulário e exibe a saudação
app.post('/enviar', (req, res) => {
    const { nome, sobrenome, cidade } = req.body
    const dados = `${nome} ${sobrenome}, de ${cidade}`

    res.render('saudacao', { dados })
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})

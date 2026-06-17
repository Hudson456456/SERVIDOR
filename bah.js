const express = require('express')
const app = express()
app.use(express.json());

app.post('/aba1/:nome', (req, res) => {
    const dados = req.body
    console.log(dados)
    res.send(req.params.nome)
})

app.get('/saudacao/:nome', (req, res) => {
    
    res.send('Ola! ' + req.params.nome)
})

app.post('/validacao', (req, res) => {
    const dados = req.body
    //console.log(dados)
    let Idade = "0"
    
    if (dados.nome === "") {
        res.send("erro! prenchimento nome vazio");
    }

    if (dados.idade === "") {
        res.send("erro! prenchimento idade vazio")
    }
    
    if (dados.idade >= 1 && dados.idade < 18) {
        Idade = "Menor"
        res.send("Olá! " + dados.nome + ", você é " + Idade )
    } else {
        Idade = "Maior"
        res.send("Olá! " + dados.nome + ", você é " + Idade )
    }
})

app.listen(3000, () =>{
    console.log('Server running')
})
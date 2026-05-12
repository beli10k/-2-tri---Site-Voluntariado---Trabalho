// script.js

const formulario = document.getElementById("formulario")

const mensagem = document.getElementById("mensagem")

const contador = document.getElementById("contador")

let total = localStorage.getItem("voluntarios")

if(total === null){
    total = 0
}

contador.textContent = total

if(localStorage.getItem("usuarioCadastrado")){
    mensagem.textContent = "Você já está inscrito como voluntário!"
}

formulario.addEventListener("submit", function(event){

    event.preventDefault()

    const nome = document.getElementById("nome").value

    const idade = document.getElementById("idade").value

    const email = document.getElementById("email").value

    const doacao = document.getElementById("doacao").value

    const dados = {
        nome,
        idade,
        email,
        doacao
    }

    localStorage.setItem("usuarioCadastrado", JSON.stringify(dados))

    total++

    localStorage.setItem("voluntarios", total)

    contador.textContent = total

    mensagem.textContent = `Obrigado por participar, ${nome}!`

    formulario.reset()

})
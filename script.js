const formulario = document.getElementById("formulario")
const mensagem = document.getElementById("mensagem")
const contador = document.getElementById("contador")
const topoBtn = document.getElementById("topoBtn")
const cursor = document.querySelector(".cursor")

let total = localStorage.getItem("voluntarios")

if(total === null){
    total = 0
}

contador.textContent = total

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

    localStorage.setItem("usuario", JSON.stringify(dados))

    total++

    localStorage.setItem("voluntarios", total)

    contador.textContent = total

    mensagem.innerHTML = `
        Obrigado por participar, 
        <strong>${nome}</strong> 💙
    `

    mensagem.style.opacity = "1"

    formulario.reset()

})

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){
        topoBtn.style.display = "block"
    }

    else{
        topoBtn.style.display = "none"
    }

})

topoBtn.addEventListener("click", function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    })

})

const elementos = document.querySelectorAll(".fade-up")

function animarScroll(){

    elementos.forEach(elemento => {

        const topo = elemento.getBoundingClientRect().top

        if(topo < window.innerHeight - 100){
            elemento.classList.add("show")
        }

    })

}

window.addEventListener("scroll", animarScroll)

animarScroll()

document.addEventListener("mousemove", function(e){

    cursor.style.left = e.clientX + "px"
    cursor.style.top = e.clientY + "px"

})

const cards = document.querySelectorAll(".tilt-card")

cards.forEach(card => {

    card.addEventListener("mousemove", function(e){

        const rect = card.getBoundingClientRect()

        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const rotateY = ((x / rect.width) - 0.5) * 18
        const rotateX = ((y / rect.height) - 0.5) * -18

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `

    })

    card.addEventListener("mouseleave", function(){

        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
        `

    })

})

const contadorAnimado = document.querySelectorAll(".contador-card h2")

contadorAnimado.forEach(numero => {

    const atualizarNumero = () => {

        const valorFinal = +numero.innerText.replace("+","").replace("kg","")
        let valorInicial = 0

        const intervalo = setInterval(() => {

            valorInicial += 2

            if(valorInicial >= valorFinal){

                numero.innerText = numero.innerText.includes("kg")
                ? `+${valorFinal}kg`
                : numero.innerText.includes("+")
                ? `+${valorFinal}`
                : valorFinal

                clearInterval(intervalo)

            }

            else{

                numero.innerText = numero.innerText.includes("kg")
                ? `+${valorInicial}kg`
                : numero.innerText.includes("+")
                ? `+${valorInicial}`
                : valorInicial

            }

        }, 20)

    }

    atualizarNumero()

})

const botoes = document.querySelectorAll("button, a")

botoes.forEach(botao => {

    botao.addEventListener("mouseenter", function(){

        cursor.style.transform = "translate(-50%, -50%) scale(1.8)"

    })

    botao.addEventListener("mouseleave", function(){

        cursor.style.transform = "translate(-50%, -50%) scale(1)"

    })

})
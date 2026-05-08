function baixar(){

let link = document.getElementById("link").value

document.getElementById("resultado").innerHTML =
`Use este serviço: https://ssstik.io/?url=${link}`

}

function sortear(){

let comentarios =
document.getElementById("comentarios").value.split("\n")

let sorteado =
comentarios[Math.floor(Math.random()*comentarios.length)]

document.getElementById("ganhador").innerHTML =
"Ganhador: "+sorteado

}

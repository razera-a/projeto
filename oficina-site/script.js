window.onscroll = function () {
  let botao = document.getElementById("btnTopo")

  if (document.documentElement.scrollTop > 200) {
    botao.style.display = "block"
  } else {
    botao.style.display = "none"
  }
}

document.getElementById("btnTopo").onclick = function () {
  window.scroll({
    top: 0,
    behavior: "smooth",
  })
}

let imagens = document.querySelectorAll(".img-galeria")
let modal = document.getElementById("modal")
let imgGrande = document.getElementById("imgGrande")
let fechar = document.getElementById("fechar")

let listaImagens = []
let indexAtual = 0

imagens.forEach((img, index) => {
  listaImagens.push(img.src)
  img.addEventListener("click", () => {
    modal.style.display = "flex"
    imgGrande.src = img.src
    indexAtual = index
  })
})

fechar.onclick = function () {
  modal.style.display = "none"
}

let anterior = document.getElementById("anterior")
let proximo = document.getElementById("proximo")

anterior.onclick = function () {
  indexAtual--

  if (indexAtual < 0) {
    indexAtual = listaImagens.length - 1
  }
  imgGrande.src = listaImagens[indexAtual]
}

proximo.onclick = function () {
  indexAtual++

  if (indexAtual >= listaImagens.length) {
    indexAtual = 0
  }

  imgGrande.src = listaImagens[indexAtual]
}

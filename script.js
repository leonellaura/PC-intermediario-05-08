let items = [
    {
        title: "Titulo 1",
        content: "Conteudo 1"
    },
    {
        title: "Titulo 2",
        content: "Conteudo 2"
    },
    {
        title: "Titulo 3",
        content: "Conteudo 3"
    },
]

for (let contador = 0; contador < items.length; contador++)
{
let card = document.createElement("div")
card.className = "card"

let h2 = document.createElement("h2")
h2.textContent = items[contador].title

let p = document.createElement("p")
p.textContent = items[contador].content

card.appendChild(h2)
card.appendChild(p)

let container = document.getElementById("container")
container.appendChild(card)
}
let snippetEndpoint = "https://fakestoreapi.com/products"

fetch(snippetEndpoint)
    .then((snippetReply) => {
        return snippetReply.json()
    })
    .then((snippetList) => {
        snippetList.forEach((snippetItem) => {
            let snippetTarget = document.querySelector("#snippetTarget")
            let textRow = document.createElement("div")
            textRow.className = "textRow"

            let shortText = snippetItem.description.slice(0, 20)

            textRow.innerHTML = `
                <p>Title: ${snippetItem.title}</p>
                <p>Description: ${shortText}...</p>
            `

            snippetTarget.append(textRow)
        })
    })
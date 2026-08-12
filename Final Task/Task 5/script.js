let listEndpoint = "https://fakestoreapi.com/products"

fetch(listEndpoint)
    .then((listReply) => {
        return listReply.json()
    })
    .then((listData) => {
        listData.forEach((listEntry) => {
            let listTarget = document.querySelector("#listTarget")
            let rowEntry = document.createElement("div")
            rowEntry.className = "rowEntry"

            rowEntry.innerHTML = `
                <p>Title: ${listEntry.title}</p>
                <p>Category: ${listEntry.category}</p>
                <p>Price: $${listEntry.price}</p>
            `

            listTarget.append(rowEntry)
        })
    })
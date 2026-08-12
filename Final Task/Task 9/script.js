let purchaseEndpoint = "https://fakestoreapi.com/products"

fetch(purchaseEndpoint)
    .then((purchaseReply) => {
        return purchaseReply.json()
    })
    .then((purchaseList) => {
        purchaseList.forEach((purchaseItem) => {
            let cardTarget = document.querySelector("#cardTarget")
            let purchaseBox = document.createElement("div")
            purchaseBox.className = "purchaseBox"

            let formattedPrice = purchaseItem.price.toFixed(2)

            purchaseBox.innerHTML = `
                <h4>${purchaseItem.title}</h4>
                <button>Buy for $${formattedPrice}</button>
            `

            cardTarget.append(purchaseBox)
        })
    })
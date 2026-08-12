let catalogEndpoint = "https://fakestoreapi.com/products"

fetch(catalogEndpoint)
    .then((catalogReply) => {
        return catalogReply.json()
    })
    .then((catalogList) => {
        catalogList.forEach((catalogItem) => {
            let catalogTarget = document.querySelector("#catalogTarget")
            let catalogBox = document.createElement("div")
            catalogBox.className = "catalogBox"

            let shortDesc = catalogItem.description.slice(0, 60)
            let formattedPrice = catalogItem.price.toFixed(2)

            catalogBox.innerHTML = `
                --------------------------------
                <img src="${catalogItem.image}" alt="${catalogItem.title}">
                <h4>${catalogItem.title}</h4>
                <p>Category: ${catalogItem.category}</p>
                <p>Description: ${shortDesc}...</p>
                <p>Price: $${formattedPrice}</p>
                <p>Rating: ${catalogItem.rating.rate} | Reviews: ${catalogItem.rating.count}</p>
                <button>BUY NOW</button>
                --------------------------------
            `

            catalogTarget.append(catalogBox)
        })
    })
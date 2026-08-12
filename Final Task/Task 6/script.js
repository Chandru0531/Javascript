let api = "https://fakestoreapi.com/products"

fetch(api)
    .then((responce) => {
        return responce.json()
    })
    .then((data) => {
        data.forEach((c) => {
            console.log(c);
            let card = document.querySelector(".card")

            let ele = document.createElement("div");
            ele.className = "card-container"

            ele.innerHTML += `
            <h3>${c.title}</h3>
                <img src="${c.image}">
                <p>Description: ${c.description}</p>
                <p>Category: ${c.category}</p>
                <p>Price: $${c.price}</p>
                <p>Rating:⭐ ${c.rating.rate}</p>`
            card.append(ele)

        })
    })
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

            ele.innerHTML += `
       <h3> Product: ${c.title}</h3>
       <p> Rating: ⭐ ${c.rating.rate} </p>
        <p> Reviews:${c.rating.count}</p>
        <hr>`
            card.append(ele)

        })
    })
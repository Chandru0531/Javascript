let productEndpoint = "https://fakestoreapi.com/products"


fetch(productEndpoint)
    .then((serverReply) => {
        return serverReply.json()
    })
    .then((productList) => {
        productList.forEach((currentItem) => {
            console.log(currentItem);
            let cardHolder = document.querySelector(".card")
            let newBox = document.createElement("div");
            newBox.className = "box"
            newBox.innerHTML += `
           <h4>Title: ${currentItem.title}</h4> <br>
           <img src="${currentItem.image}" alt="${currentItem.title}" width="200">
           <p> Description :${currentItem.description.slice(0, 30)}</p>
           <button>Price: ${currentItem.price} </button>
           <p>Rating: ⭐ ${currentItem.rating.rate}</p>
           <p>Review: ${currentItem.rating.count}</p>
           <button> buy now </button>
            `
            cardHolder.append(newBox)
        })
    })
let galleryEndpoint = "https://fakestoreapi.com/products"

fetch(galleryEndpoint)
    .then((galleryReply) => {
        return galleryReply.json()
    })
    .then((galleryList) => {
        galleryList.forEach((galleryItem) => {
            let galleryTarget = document.querySelector("#galleryTarget")
            let pictureTag = document.createElement("img")
            pictureTag.src = galleryItem.image
            pictureTag.alt = galleryItem.title

            galleryTarget.append(pictureTag)
        })
    })
const productCardContainer = document.querySelector("#productCardContainer");

fetch("https://fakestoreapi.com/products")
  .then(productApiResponse => productApiResponse.json())
  .then(productDataList => {
    productDataList.forEach(productDataItem => {
      const productCardBox = document.createElement("div");

      productCardBox.classList.add("productCardBox");

      productCardBox.innerHTML = `
        <h3>${productDataItem.title}</h3>

        <img
          src="${productDataItem.image}"
          alt="${productDataItem.title}"
        >

        <p><strong>Price:</strong> $${productDataItem.price}</p>
        <p><strong>Category:</strong> ${productDataItem.category}</p>
        <p><strong>Rating:</strong> ${productDataItem.rating.rate}</p>
      `;

      productCardContainer.append(productCardBox);
    });
  });
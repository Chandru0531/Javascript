const apiProductContainer = document.querySelector(".api");

fetch("https://fakestoreapi.com/products")
  .then(productListResponse => productListResponse.json())
  .then(productListData => {
    productListData.forEach(productListItem => {
      const productListCard = document.createElement("div");

      productListCard.classList.add("productListCard");

      productListCard.innerHTML = `
        <p><strong>Product:</strong> ${productListItem.title}</p>
        <p><strong>Price:</strong> $${productListItem.price}</p>
        <p><strong>Category:</strong> ${productListItem.category}</p>

        <img
          src="${productListItem.image}"
          alt="${productListItem.title}"
        >
      `;

      apiProductContainer.append(productListCard);
    });
  });
const descriptionProductContainer = document.querySelector(
  "#descriptionProductContainer"
);

fetch("https://fakestoreapi.com/products")
  .then(descriptionApiResponse => descriptionApiResponse.json())
  .then(descriptionProductList => {
    descriptionProductList.forEach(descriptionProductItem => {
      const firstFiftyCharacters = descriptionProductItem.description.slice(
        0,
        50
      );

      const descriptionProductBox = document.createElement("div");

      descriptionProductBox.classList.add("descriptionProductBox");

      descriptionProductBox.innerHTML = `
        <h3>Title: ${descriptionProductItem.title}</h3>
        <p>
          <strong>Description:</strong>
          ${firstFiftyCharacters}...
        </p>
        <p>
          <strong>Price:</strong>
          $${descriptionProductItem.price}
        </p>
      `;

      descriptionProductContainer.append(descriptionProductBox);
    });
  });
async function fetchDesserts() {
  const response = await fetch("./data.json");
  const desserts = await response.json();

  const dessertCart = document.querySelector(".dessertCart");
  const cartItems = document.querySelector(".cartItems");

  desserts.forEach((dessert) => {
    // -------------------------
    // CREATE DESSERT CARD
    // -------------------------

    const dessertCard = document.createElement("div");
    dessertCard.classList.add("dessert-card");

    const img = document.createElement("img");
    img.src = dessert.image.desktop;
    img.alt = dessert.name;

    const category = document.createElement("h4");
    category.textContent = dessert.category;

    const name = document.createElement("h3");
    name.textContent = dessert.name;

    const price = document.createElement("p");
    price.textContent = `$${dessert.price}`;

    dessertCard.appendChild(img);
    dessertCard.appendChild(category);
    dessertCard.appendChild(name);
    dessertCard.appendChild(price);

    dessertCart.appendChild(dessertCard);

    // -------------------------
    // CLICK DESSERT
    // -------------------------

    img.addEventListener("click", () => {
      // Check if dessert already exists
      let existingCartItem = document.querySelector(
        `[data-name="${dessert.name}"]`,
      );

      if (existingCartItem) {
        return;
      }

      // Create cart item
      const cartItem = document.createElement("div");
      cartItem.classList.add("cartItem");
      cartItem.dataset.name = dessert.name;

      // Create image
      const cartImage = document.createElement("img");
      cartImage.src = dessert.image.desktop;
      cartImage.alt = dessert.name;

      // Dessert name
      const cartName = document.createElement("h3");
      cartName.textContent = dessert.name;

      
     
      //cartPrice.classList.add("cartPricing");
























// crud create remove update and delete











      // Quantity
      let quantity = 1;

      const quantityContainer = document.createElement("div");
      quantityContainer.classList.add("quantityControls");

      const minusButton = document.createElement("button");
      minusButton.textContent = "-";

      const quantityText = document.createElement("span");
      quantityText.textContent = quantity;

      const plusButton = document.createElement("button");
      plusButton.textContent = "+";

      // Increase
      plusButton.addEventListener("click", () => {
        quantity++;
        quantityText.textContent = quantity;
        cartItem.dataset.quantity = quantity;
        const cartPrice = document.createElement("h4");
        cartPrice.textContent = ` ${dessert.price * quantity}`;//
        //.log(quantity)
        //console.log(dessert.price * quantity)
        updateTotal();
        return  quantity
      });
      forEach(item => {
        
      });
      console.log(quantity)
      const cartPrice = document.createElement("h4");
      cartPrice.textContent = ` ${dessert.price * quantity}`;

      // Decrease
      minusButton.addEventListener("click", () => {
        if (quantity > 1) {
          quantity--;
          quantityText.textContent = quantity;
          cartItem.dataset.quantity = quantity;
          console.log(cartItem);

          updateTotal();
        }
      });

      
      //cartPrice.textContent = ` ${dessert.price * quantity}`;
      //console.log(quantity)
      //quantity = dessert.price * quantity

      // Total Price
      const cartItems = document.querySelector(".cartItems");
      const totalPrice = document.getElementById("totalPrice");

      function updateTotal() {
        let total = 0;

        const cartItemsList = document.querySelectorAll(".cartItem");

        cartItemsList.forEach((item, value) => {
          const price = Number(item.dataset.price);

          //console.log(document.querySelector(".cartPricing"));
          const Prefix = document.querySelector(".cartPricing");
         // console.log(Prefix.value);
          // console.log(item.dataset.price);
        //  console.log(cartItem);
          const quantity = Number(item.dataset.quantity);
          // console.log(typeof price);
          // console.log(typeof quantity);
          //console.log(price);
        //  console.log(quantity);
          let see = (total += price * quantity);
          // console.log(typeof see);
          //console.log(see);
        });

        totalPrice.textContent = total.toFixed(2);
      }

      quantityContainer.appendChild(minusButton);
      quantityContainer.appendChild(quantityText);
      quantityContainer.appendChild(plusButton);

      // Add everything to cart item
      cartItem.appendChild(cartImage);
      cartItem.appendChild(cartName);
      cartItem.appendChild(cartPrice);
      cartItem.appendChild(quantityContainer);

      // Add cart item to the right side
      cartItems.appendChild(cartItem);
    });
  });
}

fetchDesserts();

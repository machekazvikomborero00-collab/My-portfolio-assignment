function setupCarDemo() {
  const cars = [
    { name: "Toyota Corolla 2018", price: 14500 },
    { name: "Honda Fit 2019", price: 12500 },
    { name: "BMW 320i 2017", price: 22000 },
    { name: "Nissan X-Trail 2020", price: 28500 },
    { name: "Mercedes C200 2016", price: 26000 }
  ];

  const budgetRange = document.getElementById("budgetRange");
  const budgetValue = document.getElementById("budgetValue");
  const carList = document.getElementById("carList");

  if (!budgetRange || !budgetValue || !carList) {
    return;
  }

  function renderCars(maxBudget) {
    carList.innerHTML = "";
    const visibleCars = cars.filter((car) => car.price <= maxBudget);
    visibleCars.forEach((car) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.innerHTML = `<h3>${car.name}</h3><p>Price: $${car.price.toLocaleString()}</p>`;
      carList.appendChild(card);
    });
  }

  budgetRange.addEventListener("input", () => {
    const amount = Number(budgetRange.value);
    budgetValue.textContent = `$${amount.toLocaleString()}`;
    renderCars(amount);
  });

  renderCars(Number(budgetRange.value));
}

function setupGroceryDemo() {
  const items = [
    { name: "Bread", price: 1.8 },
    { name: "Milk", price: 1.5 },
    { name: "Eggs", price: 2.6 },
    { name: "Tomatoes", price: 2.2 },
    { name: "Rice", price: 4.5 }
  ];

  const groceryItems = document.getElementById("groceryItems");
  const cartList = document.getElementById("cartList");
  const cartTotal = document.getElementById("cartTotal");

  if (!groceryItems || !cartList || !cartTotal) {
    return;
  }

  const cart = [];

  function renderTotal() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotal.textContent = total.toFixed(2);
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>$${item.price.toFixed(2)}</p>
      <button class="btn small-btn">Add to Cart</button>
    `;
    const button = card.querySelector("button");
    button.addEventListener("click", () => {
      cart.push(item);
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
      cartList.appendChild(li);
      renderTotal();
    });
    groceryItems.appendChild(card);
  });
}

function setupTaskDemo() {
  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");

  if (!taskForm || !taskInput || !taskList) {
    return;
  }

  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = taskInput.value.trim();
    if (!value) {
      return;
    }

    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
      <span>${value}</span>
      <div>
        <button type="button" class="done-btn">Done</button>
        <button type="button" class="delete-btn">Delete</button>
      </div>
    `;

    li.querySelector(".done-btn").addEventListener("click", () => {
      li.classList.toggle("completed");
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
      li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";
  });
}

setupCarDemo();
setupGroceryDemo();
setupTaskDemo();

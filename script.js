const userList = document.getElementById("userList");
const errorMsg = document.getElementById("errorMsg");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUserData() {
  userList.innerHTML = "Loading...";
  errorMsg.textContent = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const users = await response.json();

    if (!users.length) {
      throw new Error("No user data found");
    }

    displayUsers(users);

  } catch (error) {
    userList.innerHTML = "";
    errorMsg.textContent = `Error: ${error.message}`;
  }
}

function displayUsers(users) {
  userList.innerHTML = "";
  users.forEach(user => {
    const userCard = document.createElement("div");
    userCard.classList.add("user-card");

    userCard.innerHTML = `
      <h2>${user.name}</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;

    userList.appendChild(userCard);
  });
}

reloadBtn.addEventListener("click", fetchUserData);

// Fetch data on page load
fetchUserData();

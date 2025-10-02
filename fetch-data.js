// define an async function to fetch and display users
async function fetchUserData() {
  const apiUrl = "https://jsonplaceholder.typicode.com/users";
  const dataContainer = document.getElementById("api-data");

  try {
    // fetch API data
    const response = await fetch(apiUrl);
    const users = await response.json();

    // clear the "Loading..." message
    dataContainer.innerHTML = "";

    // create a <ul> element
    const userList = document.createElement("ul");

    // loop through users and create <li> for each
    users.forEach(user => {
      const li = document.createElement("li");
      li.textContent = user.name; // only show name
      userList.appendChild(li);
    });

    // append the list to the container
    dataContainer.appendChild(userList);

  } catch (error) {
    // show error message if fetch fails
    dataContainer.innerHTML = "Failed to load user data.";
  }
}

// run function when DOM is loaded
document.addEventListener("DOMContentLoaded", fetchUserData);


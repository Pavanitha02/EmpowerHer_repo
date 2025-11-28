//Function to display a greeting
function displayMessage(name) {
  console.log(`Hello, ${name}!`);
}

// Function to simulate fetching a username and using a callback
function getUserInput(callback) {
  //simulate 1 second delay (1000 ms)
  setTimeout(function () {
    const username = "Alice";   // simulated retrieved username
    callback(username);         // call the callback with the name
  }, 1000);
}

//call getUserInput with displayMessage as the callback
getUserInput(displayMessage);

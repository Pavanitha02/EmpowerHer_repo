//Define the timer function
function timer(duration, onComplete) {
  // duration is in milliseconds
  // onComplete is a callback function
  setTimeout(function () {
    const message = `Timer of ${duration} ms finished`;
    onComplete(message);
  }, duration);
}

//Example usage:
function handleFinish(msg) {
  console.log(msg);
}

// Start a timer for 3000 ms (3 seconds)
timer(3000, handleFinish);


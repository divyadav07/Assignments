// The variable stores the current counter value.
let count = 0;

// Select the HTML elements that JavaScript needs to control.
const counterValue = document.getElementById("counterValue");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const resetBtn = document.getElementById("resetBtn");

// Update the number and its color on the page.
function updateCounter() {
    counterValue.textContent = count;

    // Remove the previous color class before applying the correct one.
    counterValue.classList.remove("positive", "negative", "zero");

    if (count > 0) {
        counterValue.classList.add("positive");
    } else if (count < 0) {
        counterValue.classList.add("negative");
    } else {
        counterValue.classList.add("zero");
    }
}

// Increase the value by 1 when Increment is clicked.
incrementBtn.addEventListener("click", function () {
    count++;
    updateCounter();
});

// Decrease the value by 1 when Decrement is clicked.
decrementBtn.addEventListener("click", function () {
    count--;
    updateCounter();
});

// Set the value back to 0 when Reset is clicked.
resetBtn.addEventListener("click", function () {
    count = 0;
    updateCounter();
});

// Show the correct initial value and color.
updateCounter();

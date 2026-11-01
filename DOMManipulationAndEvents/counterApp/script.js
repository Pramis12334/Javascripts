const textInput = document.getElementById("text-input");
const charCount = document.getElementById("char-count");

const maxLength = 50;

textInput.addEventListener("input", function () {

    // Trim extra characters if the count exceeds 50
    if (textInput.value.length > maxLength) {
        textInput.value = textInput.value.substring(0, maxLength);
    }

    // Get the current character count
    const count = textInput.value.length;

    // Update the character counter
    charCount.textContent = `Character Count: ${count}/50`;

    // Change the color when the limit is reached
    if (count >= maxLength) {
        charCount.style.color = "red";
    } else {
        charCount.style.color = "#2563eb";
    }

});
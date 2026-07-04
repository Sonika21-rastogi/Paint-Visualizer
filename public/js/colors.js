// ==========================
// Color Palette
// ==========================

colors.forEach(color => {

    color.addEventListener("click", () => {

        currentColor = color.dataset.color;

        selectedColor.textContent = currentColor;

        // Color Picker ko bhi update karo
        if (colorPicker) {
            colorPicker.value = currentColor;
        }

        drawCanvas();

    });

});

// ==========================
// Custom Color Picker
// ==========================

if (colorPicker) {

    colorPicker.addEventListener("input", () => {

        currentColor = colorPicker.value;

        selectedColor.textContent = currentColor;

        drawCanvas();

    });

}

// ==========================
// Opacity Slider
// ==========================

opacitySlider.addEventListener("input", () => {

    opacityValue.textContent = opacitySlider.value;

    drawCanvas();

});

// ==========================
// Reset Button
// ==========================

resetBtn.addEventListener("click", () => {

    currentColor = null;

    selectedColor.textContent = "None";

    if (colorPicker) {
        colorPicker.value = "#E53935";
    }

    drawCanvas();

});
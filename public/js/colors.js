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

    companyName.textContent = "Custom";
    colorName.textContent = "Custom Color";
    colorCode.textContent = currentColor;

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

    companyName.textContent = "-";
    colorName.textContent = "-";
    colorCode.textContent = "-";

    if (colorPicker) {
        colorPicker.value = "#E53935";
    }

    drawCanvas();

});
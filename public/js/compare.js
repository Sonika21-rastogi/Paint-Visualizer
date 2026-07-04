// ==========================
// Before Button
// ==========================

beforeBtn.addEventListener("click", () => {

    if (!originalImage) return;

    slider.style.left = "0%";

    paintCanvas.style.clipPath = "inset(0 100% 0 0)";

});

// ==========================
// After Button
// ==========================

afterBtn.addEventListener("click", () => {

    if (!originalImage) return;

    slider.style.left = "100%";

    paintCanvas.style.clipPath = "inset(0 0% 0 0)";

});

// ==========================
// Slider Drag
// ==========================

slider.addEventListener("mousedown", () => {

    isDragging = true;

});

window.addEventListener("mouseup", () => {

    isDragging = false;

});

window.addEventListener("mousemove", (e) => {

    if (!isDragging) return;

    moveSlider(e.clientX);

});

// ==========================
// Mobile Touch Support
// ==========================

slider.addEventListener("touchstart", () => {

    isDragging = true;

});

window.addEventListener("touchend", () => {

    isDragging = false;

});

window.addEventListener("touchmove", (e) => {

    if (!isDragging) return;

    moveSlider(e.touches[0].clientX);

});

// ==========================
// Move Slider Function
// ==========================

function moveSlider(clientX) {

    const rect = comparisonContainer.getBoundingClientRect();

    let x = clientX - rect.left;

    if (x < 0) x = 0;

    if (x > rect.width) x = rect.width;

    const percentage = (x / rect.width) * 100;

    slider.style.left = percentage + "%";

    paintCanvas.style.clipPath =
        `inset(0 ${100 - percentage}% 0 0)`;

}
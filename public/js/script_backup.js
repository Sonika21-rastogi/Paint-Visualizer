const colors = document.querySelectorAll(".color");
const selectedColor = document.getElementById("selectedColor");
const resetBtn = document.getElementById("resetBtn");
const opacitySlider = document.getElementById("opacitySlider");
const opacityValue = document.getElementById("opacityValue");
const imageUpload = document.getElementById("imageUpload");
const beforeBtn = document.getElementById("beforeBtn");
const afterBtn = document.getElementById("afterBtn");
const canvas = document.getElementById("paintCanvas");
const ctx = canvas.getContext("2d");
const originalCanvas = document.getElementById("originalCanvas");
const originalCtx = originalCanvas.getContext("2d");
const paintCanvas = document.getElementById("paintCanvas");
const colorPicker = document.getElementById("colorPicker");

const comparisonContainer = document.getElementById("comparisonContainer");
const slider = document.getElementById("slider");

let uploadedImage = new Image();
let currentColor = null;
let originalImage = null;

// =====================
// Download Image
// =====================
const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {

    if (!uploadedImage.src) {
        alert("Please upload an image first.");
        return;
    }

    const link = document.createElement("a");

    link.download = "painted-room.png";

    link.href = canvas.toDataURL("image/png");

    link.click();

});

// =====================
// Color Change
// =====================
colors.forEach(color => {

    color.addEventListener("click", () => {

        currentColor = color.dataset.color;

        selectedColor.textContent = currentColor;

        drawCanvas();

    });

});

// =====================
// Reset Button
// =====================
resetBtn.addEventListener("click", () => {

    currentColor = null;

    selectedColor.textContent = "None";

    drawCanvas();

});

// =====================
// Opacity Slider
// =====================
opacitySlider.addEventListener("input", () => {

    opacityValue.textContent = opacitySlider.value;

    drawCanvas();

});

// =====================
// Image Upload
// =====================
imageUpload.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        uploadedImage.src = e.target.result;

    };

    reader.readAsDataURL(file);

});

// =====================
// Image Loaded
// =====================
uploadedImage.onload = function () {

     originalImage = uploadedImage;
    drawCanvas();

};

// =====================
// Draw Canvas
// =====================
function drawCanvas() {

    if (!uploadedImage.src) return;

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Original Image

  ctx.drawImage(
    originalImage,
    0,
    0,
    canvas.width,
    canvas.height
);

// =====================
// Before Button
// =====================
beforeBtn.addEventListener("click", () => {

    if (!originalImage) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(
        originalImage,
        0,
        0,
        canvas.width,
        canvas.height
    );

});

let isDragging = false;

// Mouse Down
slider.addEventListener("mousedown", () => {
    isDragging = true;
});

// Mouse Up
window.addEventListener("mouseup", () => {
    isDragging = false;
});

// Mouse Move
window.addEventListener("mousemove", (e) => {

    if (!isDragging) return;

    const rect = comparisonContainer.getBoundingClientRect();

    let x = e.clientX - rect.left;

    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    const percentage = (x / rect.width) * 100;

    slider.style.left = percentage + "%";

    paintCanvas.style.clipPath =
        `inset(0 ${100 - percentage}% 0 0)`;

});

// =====================
// After Button
// =====================
afterBtn.addEventListener("click", () => {

    drawCanvas();

});


    // Apply Paint Overlay
    if (currentColor) {

        ctx.globalAlpha = opacitySlider.value / 100;

        ctx.fillStyle = currentColor;

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        ctx.globalAlpha = 1;

    }

}

// ======================
// Custom Color Picker
// ======================

colorPicker.addEventListener("input", () => {

    currentColor = colorPicker.value;

    selectedColor.textContent = currentColor;

    drawCanvas();

});
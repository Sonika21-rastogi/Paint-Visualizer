// ==========================
// Image Upload
// ==========================

imageUpload.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        uploadedImage.src = e.target.result;

    };

    reader.readAsDataURL(file);

});

// ==========================
// Image Loaded
// ==========================

uploadedImage.onload = function () {

    originalImage = uploadedImage;

    drawCanvas();

};

// ==========================
// Draw Canvas
// ==========================

function drawCanvas() {

    if (!originalImage) return;

    // Draw Original Canvas
    originalCtx.clearRect(
        0,
        0,
        originalCanvas.width,
        originalCanvas.height
    );

    originalCtx.drawImage(
        originalImage,
        0,
        0,
        originalCanvas.width,
        originalCanvas.height
    );

    // Draw Paint Canvas
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.drawImage(
        originalImage,
        0,
        0,
        canvas.width,
        canvas.height
    );

    // Paint Overlay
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
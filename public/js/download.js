// ==========================
// Download Image
// ==========================

downloadBtn.addEventListener("click", () => {

    if (!originalImage) {

        alert("Please upload an image first!");

        return;

    }

    drawCanvas();

    const link = document.createElement("a");

    link.download = "paint-visualizer.png";

    link.href = canvas.toDataURL("image/png");

    link.click();

});
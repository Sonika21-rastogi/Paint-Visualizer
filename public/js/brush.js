// ======================
// Brush Tool
// ======================

brushBtn.addEventListener("click", () => {

    brushMode = !brushMode;

    if (brushMode) {

        brushBtn.textContent = "✅ Brush Enabled";

    } else {

        brushBtn.textContent = "🖌 Brush Tool";

    }

});

// ======================
// Mouse Down
// ======================

canvas.addEventListener("mousedown", (e) => {

    if (!brushMode) return;

    isDrawing = true;

    lastX = e.offsetX;
    lastY = e.offsetY;

});

// ======================
// Mouse Move
// ======================

canvas.addEventListener("mousemove", (e) => {

    if (!brushMode || !isDrawing) return;

   maskCtx.beginPath();

maskCtx.moveTo(lastX,lastY);

maskCtx.lineTo(e.offsetX,e.offsetY);

maskCtx.lineWidth=20;

maskCtx.lineCap="round";

maskCtx.strokeStyle="white";

maskCtx.stroke();

drawCanvas();

    lastX = e.offsetX;
    lastY = e.offsetY;

});

// ======================
// Mouse Up
// ======================

canvas.addEventListener("mouseup", () => {

    isDrawing = false;

});

canvas.addEventListener("mouseleave", () => {

    isDrawing = false;

});
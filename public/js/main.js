const colors = document.querySelectorAll(".color");
const selectedColor = document.getElementById("selectedColor");
const resetBtn = document.getElementById("resetBtn");
const opacitySlider = document.getElementById("opacitySlider");
const opacityValue = document.getElementById("opacityValue");
const imageUpload = document.getElementById("imageUpload");
const downloadBtn = document.getElementById("downloadBtn");

const colorPicker = document.getElementById("colorPicker");

const beforeBtn = document.getElementById("beforeBtn");
const afterBtn = document.getElementById("afterBtn");

const canvas = document.getElementById("paintCanvas");
const ctx = canvas.getContext("2d");

const originalCanvas = document.getElementById("originalCanvas");
const originalCtx = originalCanvas.getContext("2d");

const comparisonContainer = document.getElementById("comparisonContainer");
const slider = document.getElementById("slider");

const companyName = document.getElementById("companyName");
const colorName = document.getElementById("colorName");
const colorCode = document.getElementById("colorCode");

let uploadedImage = new Image();
let originalImage = null;
let currentColor = null;
let isDragging = false;
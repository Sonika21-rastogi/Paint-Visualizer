const companySelect = document.getElementById("companySelect");
const colorContainer = document.getElementById("colorContainer");
const searchColor = document.getElementById("searchColor");

// ==========================
// Load Companies
// ==========================



companySelect.innerHTML = "";

paintCompanies.forEach((company) => {

    const option = document.createElement("option");

    option.value = company.name;
    option.textContent = company.name;

    companySelect.appendChild(option);

});

// Default Company
companySelect.value = paintCompanies[0].name;
loadColors(paintCompanies[0].colors);

// ==========================
// Company Change
// ==========================

companySelect.addEventListener("change", () => {

    const company = paintCompanies.find(
        c => c.name === companySelect.value
    );

    searchColor.value = "";

    loadColors(company.colors);

});

// ==========================
// Search Color
// ==========================

searchColor.addEventListener("input", () => {

    const company = paintCompanies.find(
        c => c.name === companySelect.value
    );

    const keyword = searchColor.value.toLowerCase();

    const filteredColors = company.colors.filter(color =>
        color.name.toLowerCase().includes(keyword)
    );

    loadColors(filteredColors);

});

// ==========================
// Load Colors
// ==========================

function loadColors(colors) {

    colorContainer.innerHTML = "";

    colors.forEach((color) => {

        const colorCard = document.createElement("div");

        colorCard.className = "color-card";

        colorCard.innerHTML = `
            <div class="color-preview" style="background:${color.code}"></div>
            <h4>${color.name}</h4>
            <p>${color.code}</p>
        `;

        colorCard.addEventListener("click", () => {

            currentColor = color.code;

            companyName.textContent = companySelect.value;
            colorName.textContent = color.name;
            colorCode.textContent = color.code;

            if (colorPicker) {
                colorPicker.value = color.code;
            }

            drawCanvas();

        });

        colorContainer.appendChild(colorCard);

    });

}
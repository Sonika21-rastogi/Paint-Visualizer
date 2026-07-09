let paintCompanies = [];

// ==========================
// Load Colors JSON
// ==========================

async function loadPaintData() {

    try {

        const response = await fetch("/data/colors.json");

        const data = await response.json();

        paintCompanies = data;

        initializeCompanies();

    } catch (error) {

        console.error("Error loading colors:", error);

    }

}

loadPaintData();
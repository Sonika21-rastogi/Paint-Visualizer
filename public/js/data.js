let paintCompanies = [];

async function loadPaintData() {

    try {

        const response = await fetch("/data/color.json");

        paintCompanies = await response.json();

        initializeCompanies();

    } catch (error) {

        console.error(error);

    }

}

loadPaintData();
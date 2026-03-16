// Main page elements
const container = document.getElementById("remote-data-container");
const summary = document.getElementById("summary");
const errorMessage = document.getElementById("error-message");

// Show error on screen
function showError(message) {
    errorMessage.style.display = "block";
    errorMessage.textContent = message;
    container.innerHTML = "";
    summary.innerHTML = "";
}

// Hide error
function clearError() {
    errorMessage.style.display = "none";
    errorMessage.textContent = "";
}

// =========================
// COUNTRIES API
// =========================
async function fetchCountriesData(region = "europe") {
    try {
        clearError();

        const response = await fetch(`https://restcountries.com/v3.1/region/${region}`);

        if (!response.ok) {
            throw new Error(`Countries API failed. Status: ${response.status}`);
        }

        const data = await response.json();
        displayCountriesData(data, region);
    } catch (error) {
        showError("Could not load countries data.");
        console.error(error);
    }
}

function displayCountriesData(countriesArray, region) {
    let htmlOutput = "";

    summary.innerHTML = `Showing ${countriesArray.length} countries in ${region}.`;

    countriesArray.forEach(country => {
        htmlOutput += `
            <div class="card">
                <img src="${country.flags.png}" alt="Flag of ${country.name.common}">
                <p><b>${country.name.common}</b></p>
                <p>Capital: ${country.capital ? country.capital[0] : "N/A"}</p>
                <p>Population: ${country.population.toLocaleString()}</p>
                <p>Region: ${country.region}</p>
            </div>
        `;
    });

    container.innerHTML = htmlOutput;
}

// =========================
// USERS API
// =========================
async function fetchUsersData() {
    try {
        clearError();

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error(`Users API failed. Status: ${response.status}`);
        }

        const data = await response.json();
        displayUsersData(data);
    } catch (error) {
        showError("Could not load users data.");
        console.error(error);
    }
}

function displayUsersData(usersArray) {
    let htmlOutput = "";

    summary.innerHTML = `Showing ${usersArray.length} users.`;

    usersArray.forEach(user => {
        htmlOutput += `
            <div class="card">
                <p><b>${user.name}</b></p>
                <p>Email: ${user.email}</p>
                <p>Phone: ${user.phone}</p>
                <p>Company: ${user.company.name}</p>
                <p>City: ${user.address.city}</p>
            </div>
        `;
    });

    container.innerHTML = htmlOutput;
}

// =========================
// RICK & MORTY API
// =========================
async function fetchRickMortyData(name = "") {
    try {
        clearError();

        let apiUrl = "https://rickandmortyapi.com/api/character";

        if (name !== "") {
            apiUrl += `/?name=${encodeURIComponent(name)}`;
        }

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`Rick & Morty API failed. Status: ${response.status}`);
        }

        const data = await response.json();
        displayRickMortyData(data.results, name);
    } catch (error) {
        showError("No Rick & Morty characters found.");
        console.error(error);
    }
}

function displayRickMortyData(rmArray, name = "") {
    let htmlOutput = "";

    if (name === "") {
        summary.innerHTML = `Showing ${rmArray.length} Rick & Morty characters.`;
    } else {
        summary.innerHTML = `Showing ${rmArray.length} result(s) for "${name}".`;
    }

    rmArray.forEach(character => {
        htmlOutput += `
            <div class="card">
                <img src="${character.image}" alt="${character.name}">
                <p><b>${character.name}</b></p>
                <p>Status: ${character.status}</p>
                <p>Species: ${character.species}</p>
                <p>Origin: ${character.origin.name}</p>
            </div>
        `;
    });

    container.innerHTML = htmlOutput;
}

// =========================
// BUTTON EVENTS
// =========================
document.getElementById("button-container").addEventListener("click", function(e) {
    if (e.target.id === "btn-countries") {
        const selectedRegion = document.getElementById("regionSelect").value;
        fetchCountriesData(selectedRegion);
    }

    if (e.target.id === "btn-users") {
        fetchUsersData();
    }

    if (e.target.id === "btn-rickmorty") {
        fetchRickMortyData();
    }
});

// =========================
// DROPDOWN EVENT
// =========================
document.getElementById("regionSelect").addEventListener("change", function() {
    fetchCountriesData(this.value);
});

// =========================
// SEARCH EVENT
// =========================
document.getElementById("rmSearch").addEventListener("input", function() {
    const searchValue = this.value.trim();

    if (searchValue === "") {
        return;
    }

    fetchRickMortyData(searchValue);
});
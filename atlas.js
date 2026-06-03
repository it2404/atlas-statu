const countriesList = document.getElementById("countries-list");
const continent = document.getElementById("continent");
const modalBody = document.getElementById("modal-body-content");
const modal = new bootstrap.Modal(document.getElementById("one-country"));
const countryNameElement = document.getElementById("country-name");
const countryCapitalElement = document.getElementById("country-capital");
const countryPopulationElement = document.getElementById("country-population");
const countryFlagElement = document.getElementById("country-flag");
const countryAreaElement = document.getElementById("country-area");
const countryRegionElement = document.getElementById("country-region");
const countryCurrencyElement = document.getElementById("country-currency");
const countryLanguageElement = document.getElementById("country-language");
const countryTimezoneElement = document.getElementById("country-timezone");



function loadCountries(region) {
    countriesList.innerHTML = "";

    fetch(`https://restcountries.com/v3.1/region/${region}`)
        .then(res => res.json())
        .then(data => {

            data.forEach((country) => {

                const countryName =
                    country.translations?.ces?.common ||
                    country.name.common;

                const capital =
                    country.capital?.[0] ||
                    "Neuvedeno";

                let blockCountry = `
                    <div class="col-xl-2 col-lg-3 col-md-4 col-sm-6 mb-4">
                        <div class="card h-100 shadow-sm">

                            <img
                                class="card-img-top"
                                src="${country.flags.png}"
                                alt="Vlajka ${country.name.common}"
                            >

                            <div class="card-body d-flex flex-column">

                                <h5 class="card-title">
                                    <a href="#" class="text-decoration-none">
                                        ${countryName}
                                    </a>
                                </h5>

                                <p class="card-text">
                                    Hlavní město: <b>${capital}</b>
                                </p>

                                <button
                                    class="btn btn-primary mt-auto"
                                    data-name="${country.name.common}"
                                >
                                    Informace
                                </button>

                            </div>
                        </div>
                    </div>
                `;

                countriesList.innerHTML += blockCountry;
            });

            document
                .querySelectorAll("button[data-name]")
                .forEach(button => {

                    button.addEventListener("click", () => {

                        const countryName = button.dataset.name;

                        fetch(
                            `https://restcountries.com/v3.1/name/${countryName}?fullText=true`
                        )
                            .then(res => res.json())
                            .then(data => {

                                const country = data[0];

                                countryNameElement.textContent =
                                    country.translations?.ces?.common ||
                                    country.name.common;

                                countryCapitalElement.textContent =
                                    country.capital?.[0] ||
                                    "Neuvedeno";

                                countryPopulationElement.textContent =
                                    country.population.toLocaleString("cs-CZ");

                                countryFlagElement.src =
                                    country.flags.png;

                                countryFlagElement.alt =
                                    `Vlajka ${country.name.common}`;

                                countryAreaElement.textContent =
                                    country.area.toLocaleString("cs-CZ") + " km²";

                                countryRegionElement.textContent =
                                    country.region;

                                countryCurrencyElement.textContent =
                                    Object.values(country.currencies || {})[0]?.name || "Neuvedeno";

                                countryLanguageElement.textContent =
                                    Object.values(country.languages || {}).join(", ");

                                countryTimezoneElement.textContent =
                                    country.timezones.join(", ");
                                    
                                modal.show();
                            })
                            .catch(error => {
                                console.error(error);
                            });
                    });

                });

        })
        .catch(error => {
            console.error(error);
        });
}

loadCountries("europe");

continent.addEventListener("change", (event) => {
    loadCountries(event.target.value);
});
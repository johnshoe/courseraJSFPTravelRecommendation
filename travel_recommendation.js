const searchData = async () => {
  const searchInput = document.getElementById("search-input");
  const resultWrapper = document.getElementById("home-page-data");
  const query = searchInput.value.toLowerCase().trim();

  if (!query) {
    resultWrapper.innerHTML = "";
    return;
  }

  try {
    const response = await fetch("./travel_recommendation_api.json");

    if (!response.ok) throw new Error("Could not find the file.");

    const data = await response.json();
    let results = [];

    if ("beach".includes(query) || "beaches".includes(query)) {
      results = data.beaches;
    } else if ("temple".includes(query) || "temples".includes(query)) {
      results = data.temples;
    } else if ("country".includes(query) || "countries".includes(query)) {
      data.countries.forEach((country) => {
        results.push(...country.cities);
      });
    } else {
      const searchDescription = query.length >= 3;

      data.countries.forEach((country) => {
        if (country.name.toLowerCase().includes(query)) {
          results.push(...country.cities);
        } else {
          country.cities.forEach((city) => {
            if (
              city.name.toLowerCase().includes(query) ||
              (searchDescription && city.description.toLowerCase().includes(query))
            ) {
              results.push(city);
            }
          });
        }
      });

      data.temples.forEach((temple) => {
        if (
          temple.name.toLowerCase().includes(query) ||
          (searchDescription && temple.description.toLowerCase().includes(query))
        ) {
          results.push(temple);
        }
      });

      data.beaches.forEach((beach) => {
        if (
          beach.name.toLowerCase().includes(query) ||
          (searchDescription && beach.description.toLowerCase().includes(query))
        ) {
          results.push(beach);
        }
      });
    }

    if (results.length > 0) {
      resultWrapper.innerHTML = results
        .map(
          (item) => `
        <div class="result-card">
          <img src="${item.imageUrl}" alt="${item.name}" />
          <div class="result-info">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <button type="button">Visit</button>
          </div>
        </div>
      `,
        )
        .join("");
    } else {
      resultWrapper.innerHTML = `
        <div class="no-results-card">
          <span class="no-results-icon">🔍</span>
          <h3>No results found</h3>
          <p>Try searching for "countries", "beach", "temple", or a keyword"</p>
        </div>
      `;
    }
  } catch (error) {
    console.error("Error:", error);
    resultWrapper.innerHTML =
      "<p class='no-results'>Failed to load destinations.</p>";
  }
};

const clearData = () => {
  const searchInput = document.getElementById("search-input");
  const resultWrapper = document.getElementById("home-page-data");
  searchInput.value = "";
  resultWrapper.innerHTML = "";
};

document.getElementById("search-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchData();
  }
});

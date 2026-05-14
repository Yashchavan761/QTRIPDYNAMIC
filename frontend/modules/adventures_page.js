
import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  const params = new URLSearchParams(search);

  const city = params.get("city");

  return city;
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data

  try {
    const response = await fetch(
      `${config.backendEndpoint}/adventures?city=${city}`
    );

    const data = await response.json();

    return data;
  } catch (error) {
    return null;
  }
}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
  const data = document.getElementById("data");

  adventures.forEach((adventure) => {
    const card = document.createElement("div");

    card.className = "col-6 col-lg-3 mb-4";

    card.innerHTML = `
      <a id="${adventure.id}" href="detail/?adventure=${adventure.id}">
        <div class="activity-card">
          <img src="${adventure.image}" alt="${adventure.name}" />

          <div class="category-banner">
            ${adventure.category}
          </div>

          <div class="p-3">
            <div class="d-flex justify-content-between">
              <h5>${adventure.name}</h5>
              <p>₹${adventure.costPerHead}</p>
            </div>

            <div class="d-flex justify-content-between">
              <p>${adventure.duration} Hours</p>
            </div>
          </div>
        </div>
      </a>
    `;

    data.appendChild(card);
  });
}

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  return list.filter((adventure) => {
    return (
      adventure.duration >= low &&
      adventure.duration <= high
    );
  });
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  return list.filter((adventure) => {
    return categoryList.includes(adventure.category);
  });
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods

  let filteredList = list;

  // Category filter
  if (filters.category.length) {
    filteredList = filterByCategory(
      filteredList,
      filters.category
    );
  }

  // Duration filter
  if (filters.duration !== "") {

    let duration = filters.duration.split("-");

    let low = parseInt(duration[0]);
    let high = parseInt(duration[1]);

    filteredList = filterByDuration(
      filteredList,
      low,
      high
    );
  }

  return filteredList;
}

//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage

  localStorage.setItem(
    "filters",
    JSON.stringify(filters)
  );

  return true;}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object

  const filters = localStorage.getItem("filters");

  return JSON.parse(filters);
  // Place holder for functionality to work in the Stubs
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills

  // Update duration dropdown
  if (filters.duration !== "") {
    document.getElementById(
      "duration-select"
    ).value = filters.duration;
  }

  // Update category pills
  filters.category.forEach((category) => {

    const categoryHTML = `
      <span class="category-filter">
        ${category}
      </span>
    `;

    document
      .getElementById("category-list")
      .insertAdjacentHTML("beforeend", categoryHTML);
  });
}
export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};

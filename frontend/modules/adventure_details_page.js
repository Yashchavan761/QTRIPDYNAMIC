import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  const params = new URLSearchParams(search);
  return params.get("adventure");

  // Place holder for functionality to work in the Stubs
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try {
    const response = await fetch(
      `${config.backendEndpoint}/adventures/detail/?adventure=${adventureId}`
    );

    const data = await response.json();

    return data;
  } catch (e) {
    return null;
  }

  // Place holder for functionality to work in the Stubs
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  document.getElementById("adventure-name").textContent =
    adventure.name;

  document.getElementById("adventure-subtitle").textContent =
    adventure.subtitle;

  document.getElementById("adventure-content").textContent =
    adventure.content;

  const photoGallery = document.getElementById("photo-gallery");

  adventure.images.forEach((image) => {
    const img = document.createElement("img");

    img.src = image;

    img.classList.add("activity-card-image");

    photoGallery.appendChild(img);
  });
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  const photoGallery = document.getElementById("photo-gallery");

  photoGallery.innerHTML = "";

  const carousel = document.createElement("div");

  carousel.id = "adventure-carousel";

  carousel.classList.add("carousel", "slide");

  carousel.setAttribute("data-bs-ride", "carousel");

  const inner = document.createElement("div");

  inner.classList.add("carousel-inner");

  images.forEach((image, index) => {
    const item = document.createElement("div");

    if (index === 0) {
      item.classList.add("carousel-item", "active");
    } else {
      item.classList.add("carousel-item");
    }

    const img = document.createElement("img");

    img.src = image;

    img.classList.add("d-block", "w-100");

    item.appendChild(img);

    inner.appendChild(item);
  });

  carousel.appendChild(inner);

  photoGallery.appendChild(carousel);
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  const reservationPanel =
  document.getElementById("reservation-panel-available");

const soldOutPanel =
  document.getElementById("reservation-panel-sold-out");

if (adventure.available) {
  reservationPanel.style.display = "block";

  soldOutPanel.style.display = "none";

  document.getElementById("reservation-person-cost").textContent =
    adventure.costPerHead;
} else {
  reservationPanel.style.display = "none";

  soldOutPanel.style.display = "block";
}
}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  const totalCost = adventure.costPerHead * persons;

  document.getElementById("reservation-cost").textContent =
    totalCost;
}

//Implementation of reservation form submission
async function captureFormSubmit(adventure) {
  const form = document.getElementById("myForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: form.elements["name"]
        ? form.elements["name"].value
        : "",
      date: form.elements["date"]
        ? form.elements["date"].value
        : "",
      person: form.elements["person"]
        ? form.elements["person"].value
        : "",
      adventure: adventure.id,
    };

    try {
      const response = await fetch(
        `${config.backendEndpoint}/reservations/new`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      await response.json();

      alert("Success!");

      window.location.reload();
    } catch (e) {
      alert("Failed!");
    }
  });
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(reserved) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  const banner = document.getElementById(
    "reserved-banner"
  );

  if (reserved.reserved) {
    banner.style.display = "block";
  } else {
    banner.style.display = "none";
  }
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};

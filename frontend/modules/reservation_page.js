import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them

  try {
    const response = await fetch(
      `${config.backendEndpoint}/reservations/`
    );

    const data = await response.json();

    return data;
  } catch (e) {
    return null;
  }
}
function addReservationToTable(reservations) {
  const table = document.getElementById(
    "reservation-table"
  );

  const banner = document.getElementById(
    "no-reservation-banner"
  );

  const tableParent = document.getElementById(
    "reservation-table-parent"
  );

  if (!reservations || reservations.length === 0) {
    banner.style.display = "block";
    tableParent.style.display = "none";
    return;
  }

  banner.style.display = "none";
  tableParent.style.display = "block";

  reservations.forEach((reservation) => {
    const row = document.createElement("tr");

    row.id = reservation.id;

    const bookingTime = new Date(reservation.time);

    const formattedBookingTime =
      bookingTime.getDate() +
      " " +
      bookingTime.toLocaleString("en-US", {
        month: "long",
      }) +
      " " +
      bookingTime.getFullYear() +
      ", " +
      bookingTime
        .toLocaleString("en-US", {
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          hour12: true,
        })
        .toLowerCase();

    const link = document.createElement("a");

    link.href = `../detail/?adventure=${reservation.adventure}`;
    link.innerText = "Visit Adventure";

    row.appendChild(link);

    row.innerHTML += `
      <td>${reservation.name}</td>
      <td>${reservation.adventureName}</td>
      <td>${reservation.person}</td>
      <td>${new Date(reservation.date).toLocaleDateString("en-IN")}</td>
      <td>${reservation.price}</td>
      <td>${formattedBookingTime}</td>
    `;

    table.appendChild(row);
  });
}

export { fetchReservations, addReservationToTable };

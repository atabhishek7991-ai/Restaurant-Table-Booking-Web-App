function saveBooking() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let people = document.getElementById("people").value;
  let date = document.getElementById("date").value;
  let time = document.getElementById("time").value;

  if (!name || !phone || !people || !date || !time) {
    alert("All fields required");
    return false;
  }

  if (phone.length !== 10) {
    alert("Enter valid mobile number");
    return false;
  }

  let booking = { name, phone, people, date, time };

  let data = JSON.parse(localStorage.getItem("bookings")) || [];
  data.push(booking);
  localStorage.setItem("bookings", JSON.stringify(data));

  document.getElementById("msg").innerText = "✅ Booking Saved Successfully!";
  return false;
}

function loadBookings() {
  let data = JSON.parse(localStorage.getItem("bookings")) || [];
  let table = document.getElementById("bookingData");

  table.innerHTML = "";

  data.forEach(b => {
    table.innerHTML += `
      <tr>
        <td>${b.name}</td>
        <td>${b.phone}</td>
        <td>${b.people}</td>
        <td>${b.date}</td>
        <td>${b.time}</td>
      </tr>
    `;
  });
}

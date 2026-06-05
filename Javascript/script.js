// time and date count

function updateTime() {
  const now = new Date();
  document.getElementById("datetime").innerHTML =
    now.toLocaleString();
}

setInterval(updateTime, 1000);
updateTime();

// newsletter sub

document.getElementById("newsletterForm")
  .addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Thank you for subscribing!");

    this.reset();
  });

// reservation

document.getElementById("reservationForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Reservation Successful!");
  });

  
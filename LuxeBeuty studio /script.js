
// Add the actual salon WhatsApp number here.
// Format: country code + 10 digit number, no spaces.
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function() {
  nav.classList.toggle("active");
  menuBtn.textContent = nav.classList.contains("active") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    nav.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// Set minimum date using local calendar date.
const dateInput = document.getElementById("date");

const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;

// Validate the WhatsApp number before opening chat.
function openSalonWhatsApp(message) {
  if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
    alert("Demo mode: Add the real salon WhatsApp number in script.js first.");
    return;
  }

  const url = "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}

// Appointment form
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const extra = document.getElementById("message").value.trim();

  if (!name || !phone || !service || !date) {
    alert("Please complete all required fields.");
    return;
  }

  if (!/^[0-9+\-\s()]{7,18}$/.test(phone)) {
    alert("Please enter a valid phone number.");
    return;
  }

  if (date < localToday) {
    alert("Please select today or a future date.");
    return;
  }

  const message =
    "Hello Luxe Beauty Studio! I would like to request an appointment.\n\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Service: " + service + "\n" +
    "Preferred Date: " + date + "\n" +
    "Message: " + (extra || "None") + "\n\n" +
    "Please confirm availability.";

  openSalonWhatsApp(message);
});

// Floating WhatsApp button
document.getElementById("whatsappLink").addEventListener("click", function(e) {
  e.preventDefault();
  openSalonWhatsApp("Hello Luxe Beauty Studio! I would like to know more about your services.");
});

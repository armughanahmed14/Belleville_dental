// Visitor Counter - Ek banda = Ek count
let count = localStorage.getItem("visitorCount");

if (!count) {
  count = 1250; // Yahan se counting start hogi, jo number chaho likh do
}

// Agar is banday ne pehle count nahi hua, tabhi +1 karo
if (!sessionStorage.getItem("alreadyCounted")) {
  count = parseInt(count) + 1;
  localStorage.setItem("visitorCount", count);
  sessionStorage.setItem("alreadyCounted", "yes");
}

// Page par show karo
document.getElementById("visitorCount").innerText = count;

// Date, Time and Location Ticker

var locationText = "Checking location...";

function updateTicker() {

    var currentDate = new Date();

    var date = currentDate.toLocaleDateString();
    var time = currentDate.toLocaleTimeString();

    document.getElementById("tickerContent").innerHTML =
        "Current Date: " + date +
        " | Current Time: " + time +
        " | Location: " + locationText;
}

// Update date and time every second
updateTicker();
setInterval(updateTicker, 1000);


/* =====================================
   PHASE 11 - DARK / LIGHT THEME
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Theme button
    var themeButton = document.getElementById("themeToggle");

    // Previously selected theme
    var savedTheme = localStorage.getItem("bellevilleTheme");

    // Apply saved theme
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    // Update button text
    function updateThemeButton() {

        if (!themeButton) {
            return;
        }

        if (document.body.classList.contains("dark-theme")) {
            themeButton.innerHTML = "☀️ Light Mode";
        } else {
            themeButton.innerHTML = "🌙 Dark Mode";
        }
    }

    updateThemeButton();

    // Change theme when button is clicked
    if (themeButton) {

        themeButton.addEventListener("click", function () {

            document.body.classList.toggle("dark-theme");

            // Save selected theme
            if (document.body.classList.contains("dark-theme")) {
                localStorage.setItem("bellevilleTheme", "dark");
            } else {
                localStorage.setItem("bellevilleTheme", "light");
            }

            updateThemeButton();

        });

    }

});

/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("active");

}


/* ================= SCROLL TO EVENTS ================= */

function scrollToEvents() {

    document.getElementById("events").scrollIntoView({
        behavior: "smooth"
    });

}


/* ================= COUNTDOWN ================= */

// Change this date according to your actual fest date

const festDate = new Date("December 15, 2026 10:00:00").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = festDate - now;


    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;

    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );


    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

}


setInterval(updateCountdown, 1000);

updateCountdown();


/* ================= REGISTRATION MODAL ================= */

function openRegistration() {

    document.getElementById(
        "registrationModal"
    ).style.display = "flex";

}


function closeRegistration() {

    document.getElementById(
        "registrationModal"
    ).style.display = "none";

}


/* ================= REGISTRATION ================= */

function registerUser(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value;

    const selectedEvent =
        document.getElementById("event").value;


    alert(
        `Thank you ${name}! You have registered for ${selectedEvent}.`
    );


    closeRegistration();

}


/* ================= EVENT DETAILS ================= */

function showEvent(eventName) {

    alert(
        `${eventName}\n\nRegistration is open!\nGet ready to compete and showcase your skills.`
    );

}
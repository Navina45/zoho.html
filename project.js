let currentDate = new Date(2025, 0); // Start calendar in Jan 2025

function loadCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthYearText = document.getElementById("month-year");
    monthYearText.innerHTML = `${currentDate.toLocaleString("default", { month: "long" })} ${year}`;

    const daysContainer = document.getElementById("days");
    daysContainer.innerHTML = "";

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        daysContainer.innerHTML += `<div></div>`;
    }

    for (let date = 1; date <= lastDate; date++) {
        const today = new Date();
        let className = "";

        if (
            date === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            className = "today";
        }

        daysContainer.innerHTML += `<div class="${className}">${date}</div>`;
    }

    document.getElementById("today-info").innerHTML =
        `Today: ${new Date().toLocaleDateString()}`;
}

document.getElementById("prev").onclick = () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    loadCalendar();
};

document.getElementById("next").onclick = () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    loadCalendar();
};

// Load calendar on start
loadCalendar();
function createSnow() {
    const snow = document.getElementById("snow");

    for (let i = 0; i < 50; i++) { // number of snowflakes
        const flake = document.createElement("div");
        flake.classList.add("snowflake");

        // random size
        const size = Math.random() * 8 + 2;
        flake.style.width = `${size}px`;
        flake.style.height = `${size}px`;

        // random position
        flake.style.left = Math.random() * window.innerWidth + "px";

        // random speed
        flake.style.animationDuration = (Math.random() * 5 + 4) + "s";

        snow.appendChild(flake);
    }
}

createSnow();

import Navbar from "./components/navbar.js";
import Earth from "./components/earth.js";
import Weather from "./components/weather.js";
import missionCard from "./components/missionCard.js";
import netWatchCard from "./components/pizzatracker.js";
import getWinner from "./render/getWinner.js";
import getWeather from "./render/getWeather.js";
import initMissionTodo from "./functions/missionTodo.js";
import initNavbarControls from "./functions/navbarControls.js";
import { fetchMissions } from "./services/missions.js";


function getTodayData() {
  const now = new Date();
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(now);
  const fullDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);
  const dayOfYear = Math.ceil(
    (now - new Date(now.getFullYear(), 0, 1)) / 86400000
  ) + 1;
  const weekNumber = Math.ceil(
    ((now - new Date(now.getFullYear(), 0, 1)) / 86400000 + new Date(now.getFullYear(), 0, 1).getDay() + 1) / 7
  );

  return { weekday, fullDate, time, dayOfYear, weekNumber };
}

function todayCard() {
  const { weekday, fullDate, time, dayOfYear, weekNumber } = getTodayData();

  return `
    <div class="card lower-card stats-card">
      <h3>Today Pulse</h3>
      <div class="card-scroll">
        <div class="data-row"><span>Day:</span> <span id="today-weekday">${weekday}</span></div>
        <div class="data-row"><span>Date:</span> <span id="today-date">${fullDate}</span></div>
        <div class="data-row"><span>Time:</span> <span id="today-time">${time}</span></div>
        <div class="data-row"><span>Week:</span> <span id="today-week">${weekNumber}</span></div>
        <div class="data-row"><span>Day of Year:</span> <span id="today-day-of-year">${dayOfYear}</span></div>
      </div>
    </div>
  `;
}

function startTodayClock() {
  function updateTodayCard() {
    const { weekday, fullDate, time, dayOfYear, weekNumber } = getTodayData();

    const weekdayNode = document.getElementById("today-weekday");
    const dateNode = document.getElementById("today-date");
    const timeNode = document.getElementById("today-time");
    const weekNode = document.getElementById("today-week");
    const dayOfYearNode = document.getElementById("today-day-of-year");

    if (!weekdayNode || !dateNode || !timeNode || !weekNode || !dayOfYearNode) {
      return;
    }

    weekdayNode.textContent = weekday;
    dateNode.textContent = fullDate;
    timeNode.textContent = time;
    weekNode.textContent = String(weekNumber);
    dayOfYearNode.textContent = String(dayOfYear);
  }

  updateTodayCard();
  window.setInterval(updateTodayCard, 1000);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) {
    return;
  }

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}

const initialMissions = [
  { id: "mission-1", title: "Math Analysis IV.", due: "Today", priority: "Priority", done: false },
  { id: "mission-2", title: "History Research", due: "12:00", priority: "Normal", done: false },
  { id: "mission-3", title: "Physics Lab", due: "Done", priority: "Done", done: true },
  { id: "mission-4", title: "AI Ethics Essay", due: "Tomorrow", priority: "Priority", done: false },
];


async function init() {
  const winnerData = await getWinner();
  const WeatherData = await getWeather();
  let missionsData = initialMissions;

  try {
    missionsData = await fetchMissions();
  } catch (error) {
    console.error("Failed to fetch missions from Supabase:", error);
  }

  document.body.innerHTML = `
    ${Navbar()}
    <div class="dashboard">
      ${missionCard(missionsData)}
      ${Weather(WeatherData)}
      ${netWatchCard(winnerData)}
      ${Earth()}
      ${todayCard()}
    </div>
  `;

  initMissionTodo(missionsData);
  initNavbarControls({
    tasks: missionsData,
    weatherLocation: WeatherData.location,
    winnerName: winnerData.winner,
    lastRenderTime: getTodayData().time,
  });
  startTodayClock();

  // Load globe / satellites logic after we rendered the DOM so the container exists
  import("./functions/satellites.js");
}

init();
registerServiceWorker();

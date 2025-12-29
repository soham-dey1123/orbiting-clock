const secondSatellite = document.getElementById("secondSatellite");
const minuteSatellite = document.getElementById("minuteSatellite");
const hourMoon = document.getElementById("hourMoon");
const earthGroup = document.getElementById("continents");

// Orbit radii
const orbitRadius = {
  seconds: 7,
  minutes: 20,
  hours: 22,
};

// Animation function
function updateSatellitePositions() {
  const now = new Date();

  // Time-based angles
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000; // Smooth second
  const minutes = now.getMinutes() + seconds / 60; // Smooth minute
  const hours = (now.getHours() % 12) + minutes / 60; // Smooth hour

  const secondAngle = (seconds / 60) * 360;
  const minuteAngle = (minutes / 60) * 360;
  const hourAngle = (hours / 12) * 360;

  // Calculate percentage of rotation based on time
  const rotationPercentage = (hours / 24) * 100;

  // Update transformations for satellites
  secondSatellite.style.transform = `rotate(${secondAngle}deg) translateY(-${orbitRadius.seconds}px)`;
  minuteSatellite.style.transform = `rotate(${minuteAngle}deg) translateY(-${orbitRadius.minutes}px)`;
  hourMoon.style.transform = `rotate(${hourAngle}deg) translateY(-${orbitRadius.hours}px)`;

  // Keep the loop running
  requestAnimationFrame(updateSatellitePositions);
}

// Start animation
setInterval(updateSatellitePositions, 100);
updateSatellitePositions();

//=======================================================twinkling stars bg
const starryBg = document.getElementById("starry-bg");
const starCount = 100; // Set the number of stars

// Create stars
function createStars() {
  // Clear existing stars to avoid duplication
  starryBg.innerHTML = "";

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    // Random position
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    // Random twinkle duration and delay
    const duration = Math.random() * 3 + 2; // 2 to 5 seconds
    const delay = Math.random() * 5; // 0 to 5 seconds

    // Apply styles
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.animationDuration = `${duration}s`;
    star.style.animationDelay = `${delay}s`;

    starryBg.appendChild(star);
  }
}

createStars();
window.addEventListener("resize", createStars);

//===============================================rotating earth animation and calc
// function rotateMercator() {
//   const image1 = document.getElementById("mercatorImage1");
//   const image2 = document.getElementById("mercatorImage2");

//   const msInDay = 24 * 60 * 60 * 1000; // Milliseconds in a day
//   const now = new Date();
//   const elapsedMs =
//     now.getHours() * 3600 * 1000 +
//     now.getMinutes() * 60 * 1000 +
//     now.getSeconds() * 1000 +
//     now.getMilliseconds();

//   // Calculate position based on time elapsed
//   const percentage = elapsedMs / msInDay;
//   const offset = percentage * 240; // Total width of Mercator image

//   // Update positions of the images
//   const x1 = -120 + offset % 240; // Keep within one cycle
//   const x2 = x1 + 240; // Second image follows the first

//   image1.setAttribute("x", x1);
//   image2.setAttribute("x", x2);

//   requestAnimationFrame(rotateMercator);
// }

// rotateMercator();


const scrollContainer = document.querySelector(".scroll-container");
const orbitSecond = document.getElementById("orbit-second");
const orbitMinute = document.getElementById("orbit-minute");
const orbitHour = document.getElementById("orbit-hour");

// Base speeds for each orbit
const baseSpeeds = {
  second: 0.5, // Rotation speed multiplier for the second orbit
  minute: 0.3, // Rotation speed multiplier for the minute orbit
  hour: 0.1, // Rotation speed multiplier for the hour orbit
};

let rotationAngles = {
  second: 0,
  minute: 0,
  hour: 0,
};

// Handle scroll events
scrollContainer.addEventListener("scroll", () => {
  const scrollY = scrollContainer.scrollTop;

  // Calculate rotation angles based on scroll position
  rotationAngles.second = scrollY * baseSpeeds.second;
  rotationAngles.minute = scrollY * baseSpeeds.minute;
  rotationAngles.hour = scrollY * baseSpeeds.hour;

  // Apply rotation to the orbits
  orbitSecond.style.transform = `rotate(${rotationAngles.second}deg)`;
  orbitMinute.style.transform = `rotate(${rotationAngles.minute}deg)`;
  orbitHour.style.transform = `rotate(${rotationAngles.hour}deg)`;
});

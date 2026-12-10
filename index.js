// ============ 1. RANDOM SNOW ============
// Pick a random number between min and max
function random(min, max) {
    return Math.random() * (max - min) + min;
}

const snow = document.querySelector(".snow");
const FLAKES = 60;   // try 30, 100, 150

for (let n = 0; n < FLAKES; n++) {
    const flake = document.createElement("i");                       // make a new <i>
    flake.style.setProperty("--x", random(0, 100) + "%");            // where it starts
    flake.style.setProperty("--size", random(2, 7) + "px");          // how big
    flake.style.setProperty("--opacity", random(0.4, 0.9));          // how faint
    flake.style.setProperty("--duration", random(3, 7) + "s");       // how fast it falls
    flake.style.setProperty("--delay", random(-7, 0) + "s");         // negative = already falling
    flake.style.setProperty("--drift", random(-80, 80) + "px");      // how far it blows sideways
    snow.appendChild(flake);                                         // put it on the page
}

// ============ 2. COUNTDOWN TO CHRISTMAS ============
// Date objects, subtracting dates, and changing text on the page
const countdown = document.getElementById("countdown");
const now = new Date();
let christmas = new Date(now.getFullYear(), 11, 25);   // month 11 = December (months start at 0!)
if (now > christmas) christmas = new Date(now.getFullYear() + 1, 11, 25);
const days = Math.ceil((christmas - now) / (1000 * 60 * 60 * 24));
countdown.textContent = days === 0 ? "It’s Christmas Day! 🎄" : days + " days to Christmas 🎄";

// ============ 3. NIGHT / DAY TOGGLE ============
// Click events + changing an attribute (our CSS reads data-theme)
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goingDay = root.dataset.theme === "night";
    root.dataset.theme = goingDay ? "day" : "night";
    themeBtn.textContent = goingDay ? "🌙 Night" : "☀️ Day";
});

// ============ 4. MUSIC BUTTON ============
// play() can fail (no file, or the browser blocks it), so we use try/catch
const musicBtn = document.getElementById("musicBtn");
const song = document.getElementById("song");
musicBtn.addEventListener("click", async () => {
    const playing = musicBtn.getAttribute("aria-pressed") === "true";
    try {
        if (playing) {
            song.pause();
        } else {
            await song.play();
        }
        musicBtn.setAttribute("aria-pressed", String(!playing));
        musicBtn.textContent = playing ? "🎵 Music" : "⏸ Pause";
    } catch (err) {
        musicBtn.textContent = "🎵 No song yet";
    }
});

// ============ 5. ADVENT CALENDAR ============
// Arrays, loops (forEach), creating elements with JavaScript
// TODO (her): replace every message with her own (jokes, thank-yous, wishes, a favourite verse).
// Keep them short so they fit on the door.
const messages = [
    "Merry Christmas! Day 1 is just the start.",
    "Thank you for always making me laugh.",
    "What do snowmen eat for breakfast? Frosted flakes!",
    "I hope you get lots of rest this season.",
    "Today, tell someone you are grateful for them.",
    "You make our family special.",
    "Why did the elf go to school? To improve his elf-esteem!",
    "Wishing you a plate full of jollof and good company.",
    "Peace on earth starts with a kind word.",
    "You are one of my favourite people.",
    "Dance to your favourite song today.",
    "What do you call a snowman in summer? A puddle!",
    "Thank you for your prayers and your love.",
    "Share something good with a neighbour today.",
    "May your home be full of joy.",
    "I am proud of you.",
    "Call someone you have not spoken to in a while.",
    "Why was the Christmas tree bad at sewing? It kept dropping its needles!",
    "May your year end better than it began.",
    "Take a photo with the people you love.",
    "Good food, good music, good people.",
    "Only three more days to go!",
    "Tomorrow is Christmas Eve. Get ready!",
    "Christmas Eve: Merry Christmas in advance!"
];

// Set to true to make it a real advent calendar: a door only opens on or after its date in December.
// Keep it false while testing, then switch it to true before you share the link.
const LOCK_FUTURE_DOORS = false;

const advent = document.getElementById("advent");
messages.forEach((text, index) => {
    const day = index + 1;
    const door = document.createElement("button");
    door.type = "button";
    door.className = "door";
    door.setAttribute("aria-expanded", "false");
    door.innerHTML =
        `<span class="door-inner">
       <span class="face front">${day}</span>
       <span class="face back">${text}</span>
     </span>`;

    const unlocked = now.getMonth() === 11 && now.getDate() >= day;
    if (LOCK_FUTURE_DOORS && !unlocked) {
        door.disabled = true;
        door.classList.add("locked");
        door.title = "Opens on December " + day;
    }

    door.addEventListener("click", () => {
        const isOpen = door.classList.toggle("open");
        door.setAttribute("aria-expanded", String(isOpen));
    });

    advent.appendChild(door);
});
const naats = [
{
    title: "Tajdar-e-Haram",
    artist: "Atif Aslam",
    src: "./Audio/tajdar-e-haram.mp3"
},
{
    title: "Ishq Ke Rang Main Rang",
    artist: "Owais Raza Qadri",
    src: "./Audio/Ishq Ke Rang Main Rang- Owais Raza Qadri - Album Ishq Ke Rang.mp3"
},
{
    title: "Ilahi Teri Chaukhat Per",
    artist: "Junaid Jamshed",
    src: "./Audio/Junaid Jamshed Heart Touching Naat - Ilahi Teri Chaukhat Per - Official Video - Tauheed Islamic.mp3"
}
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const currentTimeEl =
document.getElementById("currentTime");

const durationEl =
document.getElementById("duration");

const playlist =
document.getElementById("playlist");

let currentIndex = 0;

// Load Naat
function loadNaat(index){

    const naat = naats[index];

    audio.src = naat.src;

    title.textContent = naat.title;
    artist.textContent = naat.artist;

    document
    .querySelectorAll("#playlist li")
    .forEach(li => li.classList.remove("active"));

    document
    .querySelectorAll("#playlist li")
    [index]
    .classList.add("active");
}

// Playlist UI
naats.forEach((naat,index)=>{

    const li = document.createElement("li");

    li.textContent =
    `${naat.title} - ${naat.artist}`;

    li.addEventListener("click",()=>{

        currentIndex = index;

        loadNaat(currentIndex);

        audio.play();

        playBtn.textContent = "⏸";
    });

    playlist.appendChild(li);
});

// Play/Pause
playBtn.addEventListener("click",()=>{

    if(audio.paused){

        audio.play();

        playBtn.textContent = "⏸";

    }else{

        audio.pause();

        playBtn.textContent = "▶";
    }
});

// Next
nextBtn.addEventListener("click",()=>{

    currentIndex++;

    if(currentIndex >= naats.length){

        currentIndex = 0;
    }

    loadNaat(currentIndex);

    audio.play();

    playBtn.textContent = "⏸";
});

// Previous
prevBtn.addEventListener("click",()=>{

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = naats.length - 1;
    }

    loadNaat(currentIndex);

    audio.play();

    playBtn.textContent = "⏸";
});

// Progress Update
audio.addEventListener("timeupdate",()=>{

    const progressPercent =
    (audio.currentTime /
    audio.duration) * 100;

    progress.value = progressPercent || 0;

    currentTimeEl.textContent =
    formatTime(audio.currentTime);
});

// Duration
audio.addEventListener("loadedmetadata",()=>{

    durationEl.textContent =
    formatTime(audio.duration);
});

// Seek
progress.addEventListener("input",()=>{

    audio.currentTime =
    (progress.value / 100) *
    audio.duration;
});

// Volume
volume.addEventListener("input",()=>{

    audio.volume = volume.value;
});

// Autoplay Next
audio.addEventListener("ended",()=>{

    currentIndex++;

    if(currentIndex >= naats.length){

        currentIndex = 0;
    }

    loadNaat(currentIndex);

    audio.play();
});

// Time Format
function formatTime(time){

    const minutes =
    Math.floor(time / 60);

    const seconds =
    Math.floor(time % 60);

    return `${minutes}:${
        seconds < 10
        ? "0"+seconds
        : seconds
    }`;
}

loadNaat(currentIndex);
const songs = [
    {
        title: "Tum Hi Ho",
        artist: "Arijit Singh",
        src: "songs/tumhiho.mp3",
        cover: "images/tumhiho.png"
    },
    {
        title: "Believer",
        artist: "Imagine Dragons",
        src: "songs/believer.mp3",
        cover: "images/believer.png"
    },
    {
        title: "Faded",
        artist: "Alan Walker",
        src: "songs/faded.mp3",
        cover: "images/faded.png"
    }
];

let currentSong = 0;
let audio = new Audio();

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");
const playBtn = document.getElementById("playBtn");
audio.volume = 0.5;
volume.value = 0.5;


function loadSong(index) {
    let song = songs[index];
    audio.src = song.src;
    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
}

loadSong(currentSong);


function playPause() {
    if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
    } else {
        audio.pause();
        playBtn.textContent = "▶";
    }
}


function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
}


function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
}


audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
});


progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});


volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

audio.addEventListener("ended", nextSong);


songs.forEach((song, index) => {
    let li = document.createElement("li");
    li.textContent = song.title + " - " + song.artist;
    li.onclick = () => {
        currentSong = index;
        loadSong(currentSong);
        audio.play();
        playBtn.textContent = "⏸";
    };
    playlist.appendChild(li);
});
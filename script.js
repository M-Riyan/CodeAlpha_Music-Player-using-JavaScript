const mediaElement = document.getElementById('media-element'); 
const audioPlaceholder = document.getElementById('audio-placeholder');
const placeholderText = document.getElementById('placeholder-text');
const fileUploadInput = document.getElementById('file-upload');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const progressContainer = document.getElementById('progress-container');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume-slider');

let playlist = [];
let currentFileIndex = 0;
let isPlaying = false;
let filesLoaded = false;

fileUploadInput.addEventListener('change', (e) => {
    playlist = Array.from(e.target.files);
    currentFileIndex = 0;
    filesLoaded = playlist.length > 0;
    
    if (filesLoaded) {
        loadMedia(playlist[currentFileIndex]);
        playMedia();
    }
});

function loadMedia(file) {
    const fileName = file.name.split('.').slice(0, -1).join('.');
    title.textContent = fileName;

    mediaElement.src = URL.createObjectURL(file);
    mediaElement.volume = volumeSlider.value;

    if (file.type.startsWith('video/')) {
        mediaElement.style.display = 'block';
        mediaElement.setAttribute('controls', true);
        audioPlaceholder.classList.add('hide-placeholder');
    } else {
        mediaElement.style.display = 'none';
        mediaElement.removeAttribute('controls');
        audioPlaceholder.classList.remove('hide-placeholder');
    }
}

function playMedia() {
    if (!filesLoaded) return fileUploadInput.click();
    isPlaying = true;
    playBtn.querySelector('i').classList.replace('fa-play', 'fa-pause');
    mediaElement.play();
}

function pauseMedia() {
    isPlaying = false;
    playBtn.querySelector('i').classList.replace('fa-pause', 'fa-play');
    mediaElement.pause();
}

function changeMedia(direction) {
    currentFileIndex = (currentFileIndex + direction + playlist.length) % playlist.length;
    loadMedia(playlist[currentFileIndex]);
    playMedia();
}

mediaElement.addEventListener('ended', () => {
    if (playlist.length > 1) changeMedia(1);
});

function updateProgress() {
    const { duration, currentTime } = mediaElement;
    progress.style.width = `${(currentTime / duration) * 100}%`;
    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
}

function formatTime(t) {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

progressContainer.addEventListener('click', (e) => {
    mediaElement.currentTime = (e.offsetX / progressContainer.clientWidth) * mediaElement.duration;
});

volumeSlider.addEventListener('input', (e) => mediaElement.volume = e.target.value);
playBtn.addEventListener('click', () => isPlaying ? pauseMedia() : playMedia());
prevBtn.addEventListener('click', () => changeMedia(-1));
nextBtn.addEventListener('click', () => changeMedia(1));
mediaElement.addEventListener('timeupdate', updateProgress);

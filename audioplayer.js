const playButton = document.getElementById('playButton');
const timeSlider = document.getElementById('timeSlider');
const timeDisplay = document.getElementById('time');

playButton.addEventListener('click', () => {
if (audio.paused) {
    audio.play();
} else {
    audio.pause();
}
});

audio.addEventListener('timeupdate', () => {
if (audio.duration) {
    timeSlider.value = (audio.currentTime / audio.duration) * 100;
    const mins = Math.floor(audio.currentTime / 60);
    const secs = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
    timeDisplay.textContent = `${mins}:${secs}`;
}
});

timeSlider.addEventListener('input', () => {
if (audio.duration) {
    audio.currentTime = (timeSlider.value / 100) * audio.duration;
}
});

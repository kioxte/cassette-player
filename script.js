const music = new Audio();
const playBtn = document.getElementById('button-play');
const nextBtn = document.getElementById('button-next');
const wheels = document.getElementById('wheels-img');

async function RandomMusic() {
    try {
        const response = await fetch('https://api.deezer.com/search?q=lofi&limit=20');
        const data = await response.json();

        if (data.data && data.data.length > 0) {
            const randomIndex = Math.floor(Math.random() * data.data.length);
            const track = data.data[randomIndex];

            music.src = track.preview; // Берем превью (30 сек)
            music.play();
            
            wheels.classList.add('spinning');
            console.log("Играет: " + track.title);
        }
    } catch (error) {
        console.error("Ошибка API:", error);
    }
}

playBtn.addEventListener('click', () => {
    if (!music.src) {
        RandomMusic();
    } else {
        if (music.paused) {
            music.play();
            wheels.classList.add('spinning');
        } else {
            music.pause();
            wheels.classList.remove('spinning');
        }
    }
});

nextBtn.addEventListener('click', () => {
    RandomMusic();
});

music.addEventListener('ended', () => {
    wheels.classList.remove('spinning');
});
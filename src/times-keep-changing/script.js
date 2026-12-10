// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Hamburger menu functionality
    let hamburger = document.querySelector('.hamburger');
    let navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    });
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
        }
    });

 
    const container = document.querySelector('.episodes-container');
  
 const episodes = window.EPISODES || [];

if (container) episodes.forEach(episode => {
    const card = document.createElement('div');
    card.className = 'episode-card';
    card.innerHTML = `
        <img src="${episode.thumbnail}" class="episode-thumbnail" alt="Thumbnail">
        <div class="episode-info">
            <h3>${episode.title}</h3>
            <p>${episode.description}</p>
            ${episode.spotify ? `
                <div class="spotify-embed">
                    ${episode.spotify}
                </div>
            ` : ''}
            <div class="episode-meta">
                <small>${episode.date}</small>
                <small> | ${episode.duration}</small>
            </div>
            <a href="episode.html?id=${episode.id}" class="play-button">View Episode</a>
        </div>
    `;
    container.appendChild(card);
});
    // Video player from that website -don't forget to link-
    const video = document.getElementById('mainVideo');
    const playBtn = document.querySelector('.play-btn');
    const progressBar2 = document.querySelector('.progress-bar');
    const progressContainer = document.querySelector('.progress-container');
    const currentTimeElement = document.querySelector('.current-time');
    if (!video || !playBtn) return;

    // Play/Pause controls
    playBtn.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);

    function togglePlay() {
        if (video.paused) {
            video.play();
            playBtn.textContent = '❚❚';
        } else {
            video.pause();
            playBtn.textContent = '▶';
        }
    }

    // Progress, Do not touch!
    video.addEventListener('timeupdate', updateProgress);
    progressContainer.addEventListener('click', setProgress);

    function updateProgress() {
        const progress = (video.currentTime / video.duration) * 100; 
        progressBar2.style.width = `${progress}%`;
        currentTimeElement.textContent = formatTime(video.currentTime);
    }

    function setProgress(e) {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        video.currentTime = (clickX / width) * video.duration;
    }

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        seconds = Math.floor(seconds % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
});

    

document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const flowerHandle = document.getElementById('flower-handle');
    const audioPlayer = document.getElementById('audio-player');
    const audio = document.getElementById('bg-audio');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const diskCover = document.querySelector('.disk-cover');
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');

    // Disable body scroll when intro is active
    document.body.style.overflow = 'hidden';

    // Drag Logic
    let isDragging = false;
    let startY = 0;
    let currentY = 0;

    flowerHandle.addEventListener('pointerdown', (e) => {
        isDragging = true;
        startY = e.clientY;
        flowerHandle.style.transition = 'none';
        flowerHandle.setPointerCapture(e.pointerId);
    });

    flowerHandle.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        currentY = e.clientY - startY;

        // Only allow pulling down, add dampening factor
        if (currentY > 0 && currentY < 350) {
            flowerHandle.style.transform = `translateY(${currentY - 15}px)`;
        }
    });

    flowerHandle.addEventListener('pointerup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        flowerHandle.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';

        if (currentY > 120) {
            // Trigger transition
            flowerHandle.style.transform = `translateY(100vh)`;
            triggerMainReveal();
        } else {
            // Snap back
            flowerHandle.style.transform = `translateY(-15px)`;
        }
        currentY = 0;
        flowerHandle.releasePointerCapture(e.pointerId);
    });

    function triggerMainReveal() {
        introScreen.classList.add('pulled-away');
        setTimeout(() => {
            introScreen.style.display = 'none';
            document.body.style.overflow = ''; // Remove inline override to fallback to CSS defaults
            document.documentElement.style.overflow = ''; // Remove inline override

            // Unhide content
            mainContent.style.display = 'block';
            // Force reflow to ensure display:block applies before opacity transition
            void mainContent.offsetWidth;

            mainContent.classList.add('active');
            audioPlayer.classList.add('visible');

            playAudio();

            // Stagger animation for polaroids
            const items = document.querySelectorAll('.polaroid-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = `translateY(0) rotate(${item.dataset.rot}deg)`;
                }, 500 + (index * 80));
            });
        }, 800);
    }

    // Audio Player Logic
    audio.src = "assets/music/Happy birthday to you - Pamungkas.m4a";

    function playAudio() {
        audio.play().then(() => {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
            diskCover.classList.add('playing');
        }).catch(err => {
            console.log("Autoplay blocked, waiting for user click.");
            pauseIcon.style.display = 'none';
            playIcon.style.display = 'block';
        });
    }

    function pauseAudio() {
        audio.pause();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        diskCover.classList.remove('playing');
    }

    playPauseBtn.addEventListener('click', () => {
        if (audio.paused) {
            playAudio();
        } else {
            pauseAudio();
        }
    });

    // Polaroid Logic
    const messages = [
        "Semoga panjang umur dan sehat selalu ya ikaa!",
        "May all your wildest dreams come true!",
        "Tetap menjadi orang yang ceria dan penuh semangat yaa.",
        "Wishing you a day filled with happiness.",
        "Semoga dilancarkan segala urusannya tahun ini dan tahun2 berikutnya.",
        "Stay stunning and keep shining!.",
        "Lakuin apa yang ika inginkan, aku bakal selalu support ikaa.",
        "Halo penulis berpengaruh masa depan, aku bakal baca karyamu nanti hehe.",
        "Semoga makin sukses dan bahagia selalu.",
        "Keep being the amazing person you are.",
        "Cheers to more fun, more memories, and more cake!",
        "Semoga tahun ini membawa banyak kejutan manis.",
        "Selalu dikelilingi orang-orang yang tulus dan sayang sama ikaa.",
        "Have the happiest of birthdays!",
        "Cita-cita dan harapanmu semoga segera terwujud.",
        "Semoga hari-harimu penuh dengan tawa dan cinta.",
        "Teruslah menebar kebahagiaan di sekitarmu.",
        "Semoga ikaa selalu diberi perlindungan oleh Allah SWT.",
        "Wishing you a year ahead full of blessings.",
        "Lancar kuliahnyaa yaa ikaa."
    ];

    const flowerPool = [
        "https://api.iconify.design/twemoji/hibiscus.svg",
        "https://api.iconify.design/twemoji/cherry-blossom.svg",
        "https://api.iconify.design/twemoji/blossom.svg",
        "https://api.iconify.design/twemoji/rose.svg",
        "https://api.iconify.design/twemoji/sunflower.svg",
        "https://api.iconify.design/twemoji/tulip.svg",
        "https://api.iconify.design/noto/rose.svg",
        "https://api.iconify.design/noto/cherry-blossom.svg",
        "https://api.iconify.design/noto/hibiscus.svg",
        "https://api.iconify.design/noto/tulip.svg",
        "https://api.iconify.design/noto/sunflower.svg",
        "https://api.iconify.design/noto/blossom.svg",
        "https://api.iconify.design/fluent-emoji-flat/hibiscus.svg",
        "https://api.iconify.design/fluent-emoji-flat/cherry-blossom.svg",
        "https://api.iconify.design/fluent-emoji-flat/rose.svg",
        "https://api.iconify.design/fxemoji/cherryblossom.svg"
    ];

    const grid = document.getElementById('polaroid-grid');

    function getCatSVG(furColor) {
        const strokeColor = furColor === '#000000' ? '#555' : '#222';
        return `
        <svg viewBox="0 0 100 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M 15 60 L 10 25 Q 10 15 20 20 L 45 40 Z" fill="${furColor}" stroke="${strokeColor}" stroke-width="4" stroke-linejoin="round"/>
            <path d="M 85 60 L 90 25 Q 90 15 80 20 L 55 40 Z" fill="${furColor}" stroke="${strokeColor}" stroke-width="4" stroke-linejoin="round"/>
            <path d="M 15 100 C 15 30, 85 30, 85 100 Z" fill="${furColor}" stroke="${strokeColor}" stroke-width="4"/>
            <path d="M 24 50 L 15 30 Q 13 25 19 28 L 36 43 Z" fill="#FFB6C1" />
            <path d="M 76 50 L 85 30 Q 87 25 81 28 L 64 43 Z" fill="#FFB6C1" />
            <circle cx="35" cy="65" r="6" fill="#fff"/>
            <circle cx="65" cy="65" r="6" fill="#fff"/>
            <circle cx="35" cy="65" r="2" fill="#000"/>
            <circle cx="65" cy="65" r="2" fill="#000"/>
            <polygon points="46,75 54,75 50,80" fill="#FFB6C1"/>
            <path d="M 40 78 Q 45 85 50 80 Q 55 85 60 78" fill="none" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round"/>
            <circle cx="28" cy="100" r="14" fill="${furColor}" stroke="${strokeColor}" stroke-width="4"/>
            <circle cx="72" cy="100" r="14" fill="${furColor}" stroke="${strokeColor}" stroke-width="4"/>
        </svg>`;
    }

    const photoArray = [
        "assets/pictures/tianii (1).jpg",
        "assets/pictures/tianii (1).png",
        "assets/pictures/tianii (2).jpg",
        "assets/pictures/tianii (3).jpg",
        "assets/pictures/tianii (4).jpg",
        "assets/pictures/tianii (5).jpg",
        "assets/pictures/tianii (6).jpg",
        "assets/pictures/tianii (7).jpg",
        "assets/pictures/tianii (8).jpg",
        "assets/pictures/tianii (9).jpg",
        "assets/pictures/tianii (10).jpg",
        "assets/pictures/tianii (11).jpg",
        "assets/pictures/tianii (12).jpg",
        "assets/pictures/tianii (13).jpg",
        "assets/pictures/tianii (14).jpg",
        "assets/pictures/tianii (15).jpg",
        "assets/pictures/tianii (16).jpg",
        "assets/pictures/tianii (17).jpg",
        "assets/pictures/tianii (18).jpg",
        "assets/pictures/tianii (19).jpg"
    ];

    for (let i = 0; i < 20; i++) {
        const rot = Math.random() * 8 - 4; // -4 to 4 random rotation

        const item = document.createElement('div');
        item.className = 'polaroid-item';
        item.dataset.rot = rot;
        item.style.opacity = '0';
        item.style.transform = `translateY(50px) rotate(${rot}deg)`;
        item.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';

        const imgUrl = photoArray[i];

        // Pick 4 random distinct flowers for the corners of this card
        let shuffled = [...flowerPool].sort(() => 0.5 - Math.random());
        let c1 = shuffled[0];
        let c2 = shuffled[1];
        let c3 = shuffled[2];
        let c4 = shuffled[3];

        const catColors = ['#ffffff', '#000000', '#FFA500', '#D3D3D3', '#F5DEB3', '#8B4513', '#FFD700', '#FFE4C4', '#A9A9A9'];
        const randomCatColor = catColors[Math.floor(Math.random() * catColors.length)];
        const catSVG = getCatSVG(randomCatColor);

        item.innerHTML = `
            <div class="polaroid-cat">
                ${catSVG}
            </div>
            <img src="${c1}" class="polaroid-corner top-left" alt="">
            <img src="${c2}" class="polaroid-corner top-right" alt="">
            <img src="${c3}" class="polaroid-corner bottom-left" alt="">
            <img src="${c4}" class="polaroid-corner bottom-right" alt="">
            <div class="polaroid-inner">
                <div class="polaroid-front">
                    <img src="${imgUrl}" alt="Memory ${i + 1}" loading="lazy">
                </div>
                <div class="polaroid-back">
                    <p>"${messages[i]}"</p>
                </div>
            </div>
        `;

        let isFlipping = false;
        item.addEventListener('click', () => {
            if (isFlipping) return;
            isFlipping = true;
            item.classList.toggle('flipped');
            const inner = item.querySelector('.polaroid-inner');
            inner.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.6s ease';
            const isFlipped = item.classList.contains('flipped');
            inner.style.transform = `scale(1.08) rotateY(${isFlipped ? 180 : 0}deg)`;

            setTimeout(() => {
                isFlipping = false;
            }, 600);
        });

        item.addEventListener('mousemove', (e) => {
            if (isFlipping) return;
            const rect = item.getBoundingClientRect();
            // Calculate cursor position percentage relative to card center (-0.5 to 0.5)
            const xPct = (e.clientX - rect.left) / rect.width - 0.5;
            const yPct = (e.clientY - rect.top) / rect.height - 0.5;
            const maxRot = 25; // max tilt degrees

            const isFlipped = item.classList.contains('flipped');
            const rotateX = -yPct * maxRot;
            const rotateY = xPct * maxRot;

            const finalRotateY = isFlipped ? 180 - rotateY : rotateY;
            const finalRotateX = isFlipped ? -rotateX : rotateX;

            const inner = item.querySelector('.polaroid-inner');
            inner.style.transition = 'none'; // Turn off transition for instant follow
            inner.style.transform = `scale(1.15) rotateX(${finalRotateX}deg) rotateY(${finalRotateY}deg)`;
            item.style.zIndex = "50";
        });

        item.addEventListener('mouseleave', () => {
            if (isFlipping) return;
            const isFlipped = item.classList.contains('flipped');
            const inner = item.querySelector('.polaroid-inner');
            inner.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
            inner.style.transform = isFlipped ? `rotateY(180deg)` : `rotateY(0deg)`;

            // Wait slightly before resetting z-index so it doesn't clip siblings while returning
            setTimeout(() => {
                item.style.zIndex = "1";
            }, 500);
        });

        grid.appendChild(item);
    }
});

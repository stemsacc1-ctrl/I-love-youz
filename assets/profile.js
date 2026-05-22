// Helper for query string overrides (e.g. profile.html?u=Shx1&avatar=...)
const params = new URLSearchParams(window.location.search);
const getParam = (key, fallback = '') => params.get(key) || fallback;

// Branding (browser tab title)
// Default is set to Shx1; can be overridden via ?u=<name>
const siteBranding = getParam('u', 'Shx1');
document.title = siteBranding;

// Profile defaults (can be overridden via query params)
const defaultAvatar = getParam('avatar', '');
const defaultBio = getParam('bio', 'pvp nalang naka cheat pa.');
const defaultBgVideo = getParam('bg', 'assets/background.mp4');
const defaultMusicSrc = getParam('music', 'assets/music.mp3');
const defaultMusicTitle = getParam('musicTitle', 'Photograph');
const defaultMusicArtist = getParam('musicArtist', 'Ed Sheeran');
const defaultMusicCover = getParam('musicCover', 'assets/cover.jpg');
const defaultLogo = getParam('logo', 'assets/logo.png');

// Discord Lanyard integration (used to sync avatar + title)
const discordId = '702780101661687840';

let audioInitialized = false;
let bgAudio = null;

const loveLetterText = `Hi, gusto ko lang sabihin lahat ng bagay na matagal ko nang gustong ilabas pero minsan hindi ko masabi nang maayos. Alam mo naman siguro na sobrang importante mo sakin, pero feeling ko hindi sapat yung simpleng “I like you” para ma explain kung gaano ka kalaki yung epekto mo sa buhay ko.

Ever since dumating ka, ang daming nagbago sakin. You became one of the reasons why my days feel lighter and happier. Kahit simpleng usap lang natin, random updates, kulitan, or kahit simpleng presence mo lang, it already means so much to me. Hindi mo siguro namamalayan, pero ang dali mong magbigay ng comfort at peace sakin.

And honestly, hindi ko inexpect na aabot ako sa point na magiging ganito ka-importante yung isang tao sakin. Kasi sa dami ng nakilala ko, ikaw yung naging iba. Ikaw yung taong gusto kong makausap kapag masaya ako, kapag pagod ako, kapag magulo isip ko, at kahit wala lang akong dahilan. Ikaw yung naging pahinga ko without even trying.

Pero alam ko rin naman na hindi tayo laging okay. May mga times na nagkakaroon tayo ng misunderstanding, tampuhan, pagiging distant, or moments na parang hindi natin maintindihan isa’t isa. And I won’t lie, nasasaktan din ako sa mga pagkakataong ganon. Sometimes I overthink, sometimes I feel like I’m losing the connection we have, and sometimes natatakot ako na baka mapagod ka sakin.

Pero kahit ganon, one thing I realized is… my feelings for you never changed.

Kahit may arguments tayo minsan, kahit hindi tayo nagkakasundo palagi, ikaw pa rin yung taong gusto kong balikan at ayusin lahat kasama. Kasi for me, love isn’t always about being perfect or always being happy. Sometimes, it’s about choosing someone even on hard days. Choosing to stay kahit may misunderstandings. Choosing to understand each other instead of giving up agad.

At ikaw yung taong gusto kong piliin araw-araw.

Hindi kita gusto dahil perfect ka. I like you because of who you are  yung ugali mo, yung way mo magsalita, yung pagiging totoo mo, pati yung flaws mo. Lahat ng yon, naging dahilan kung bakit mas lalo akong nahulog sayo.

I know I may not always be the best person. Minsan nagkakamali rin ako, minsan hindi ko napaparamdam nang tama yung care ko, pero please know na sincere lahat ng nararamdaman ko para sayo. Walang halong laro, walang panloloko, at lalong hindi pansamantala lang.

I really appreciate you more than you know. Thank you for staying, for listening to me, for understanding me kahit minsan ang hirap kong intindihin. Thank you for being part of my life and for making me feel things I never thought I’d feel this deeply.

And if ever dumating yung araw na bigyan mo ako ng totoong chance sa puso mo, I promise I’ll do my best to make you feel loved, appreciated, and valued every single day. Hindi man ako perfect, pero magiging totoo ako sayo sa lahat ng oras.

Because no matter how many misunderstandings we go through, no matter how hard things get sometimes, ikaw pa rin yung taong gusto kong kausap, kasama, at mahalin.

Ikaw pa rin.
`;

// Audio meta (displayed in UI)
const musicSrc = defaultMusicSrc;
const musicTitle = defaultMusicTitle;
const musicArtist = defaultMusicArtist;
const musicCover = defaultMusicCover;

function showAudioPlayer() {
    const audioPlayer = document.getElementById('audio-player');
    if (audioPlayer) {
        audioPlayer.classList.remove('hidden');
    }
}

function initLocalAudio() {
    if (audioInitialized) return;
    audioInitialized = true;

    // Create audio element
    const audio = document.createElement('audio');
    audio.id = 'bg-audio';
    audio.src = musicSrc;
    audio.loop = true;
    audio.volume = 0.3;
    audio.autoplay = false;
    document.body.appendChild(audio);

    bgAudio = audio;

    // Update UI labels
    const audioTitle = document.getElementById('audio-title');
    const audioArtist = document.getElementById('audio-artist');
    const audioCover = document.getElementById('audio-cover');

    if (audioTitle) audioTitle.textContent = musicTitle;
    if (audioArtist) audioArtist.textContent = musicArtist;
    if (audioCover) {
        audioCover.style.backgroundImage = `url(${musicCover})`;
        audioCover.style.backgroundSize = 'cover';
    }

    // Wire up controls
    const audioPrevBtn = document.getElementById('audio-prev');
    const audioPlayBtn = document.getElementById('audio-play');
    const audioNextBtn = document.getElementById('audio-next');
    const audioVolume = document.getElementById('audio-volume');

    if (audioPrevBtn) {
        audioPrevBtn.addEventListener('click', () => {
            audio.currentTime = Math.max(0, audio.currentTime - 10);
        });
    }

    if (audioPlayBtn) {
        audioPlayBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                audioPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            } else {
                audio.pause();
                audioPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            }
        });
    }

    if (audioNextBtn) {
        audioNextBtn.addEventListener('click', () => {
            audio.currentTime = Math.min(audio.duration || Infinity, audio.currentTime + 10);
        });
    }

    if (audioVolume) {
        audioVolume.addEventListener('input', (e) => {
            audio.volume = parseFloat(e.target.value);
        });
    }
}

// Set background video
const bgVideo = document.getElementById('bg-video');
bgVideo.src = defaultBgVideo;
bgVideo.style.display = 'block';
document.getElementById('profile-bg').style.backgroundImage = 'none';

// Fetch and display user profile
function setFavicon(url) {
    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.href = url;
}

function loadUserProfile() {
    // View counter (stored locally in browser)
    const viewKey = 'profile_view_count';
    const currentViews = parseInt(localStorage.getItem(viewKey) || '0', 10) + 1;
    localStorage.setItem(viewKey, currentViews);
    const viewCountEl = document.getElementById('view-count');
    if (viewCountEl) {
        viewCountEl.textContent = currentViews;
    }

    const avatarEl = document.getElementById('avatar');
    const usernameEl = document.getElementById('username');
    const bioEl = document.getElementById('bio');

    // Apply overrides (query params) first
    if (defaultAvatar && avatarEl) {
        avatarEl.src = defaultAvatar;
        setFavicon(defaultAvatar);
    } else if (avatarEl) {
        avatarEl.src = 'https://cdn.discordapp.com/embed/avatars/0.png';
        setFavicon('https://cdn.discordapp.com/embed/avatars/0.png');
    } else if (defaultAvatar) {
        setFavicon(defaultAvatar);
    }

    if (usernameEl) {
        usernameEl.textContent = siteBranding;
    }
    if (bioEl) {
        bioEl.textContent = '';
    }

    // Logo override (allows passing ?logo=assets/my-logo.png)
    const logoEl = document.querySelector('.site-logo');
    if (logoEl) {
        logoEl.src = defaultLogo;
    }

    // Animate the default bio as a looping typewriter (slow) effect with cursor
    function loopTypeWriter(el, text, delay = 200, pause = 0) {
        let i = 0;

        function step() {
            if (i < text.length) {
                el.textContent = text.substring(0, i + 1) + '|';
                i += 1;
                setTimeout(step, delay);
            } else {
                // Now delete the text
                let j = text.length;
                function deleteStep() {
                    if (j > 0) {
                        el.textContent = text.substring(0, j - 1) + '|';
                        j -= 1;
                        setTimeout(deleteStep, delay);
                    } else {
                        // Reset and start typing again
                        i = 0;
                        setTimeout(step, pause);
                    }
                }
                deleteStep();
            }
        }

        el.textContent = '';
        step();
    }

    if (bioEl) {
        if (!params.get('bio')) {
            loopTypeWriter(bioEl, defaultBio);
        } else {
            // If the bio is provided via URL, just show it without looping.
            bioEl.textContent = defaultBio;
        }
    }

    // If we have a Discord ID, fetch real data and only overwrite if no overrides are provided.
    if (!discordId) return;

    const lanyardUrl = `https://api.lanyard.rest/v1/users/${discordId}`;
    const fetchUrl = window.location.protocol === 'file:'
        ? `https://api.allorigins.win/raw?url=${encodeURIComponent(lanyardUrl)}`
        : lanyardUrl;

    fetch(fetchUrl)
        .then(r => r.json())
        .then(data => {
            const user = data.data.discord_user;
            const status = data.data.discord_status;

            if (!defaultAvatar) {
                const url = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`;
                avatarEl.src = url;
                setFavicon(url);
            }

            // Keep the username fixed to the site branding (Shx1) while syncing avatar.
            // Update the browser tab to show both name and handle like Discord.
            document.title = `${siteBranding} (@${user.username})`;

            // Keep the bio fixed to the default looping text (ignore Discord bio)

            // Sync status dot color
            const statusDot = document.getElementById('status-dot');
            if (statusDot) {
                const statusMap = {
                    online: '#3ba55d',
                    idle: '#faa61a',
                    dnd: '#f04747',
                    offline: 'rgba(255,255,255,0.35)',
                };
                statusDot.style.background = statusMap[status] || 'rgba(255,255,255,0.35)';
            }
        })
        .catch(() => {
            if (!defaultAvatar && avatarEl) {
                avatarEl.src = 'https://cdn.discordapp.com/embed/avatars/0.png';
            }
            if (usernameEl) {
                usernameEl.textContent = 'Unknown';
            }
            if (bioEl && !params.get('bio')) {
                bioEl.textContent = 'Unable to load profile';
            }
        });
}


function enterSite() {
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }

    const snow = document.getElementById('snow-video');
    if (snow) {
        snow.pause();
        snow.style.display = 'none';
    }

    showAudioPlayer();
    initLocalAudio();
    startFlowerFall();
    showLetterScreen();
    typeLoveLetter();

    // Auto-play audio when user enters (this is permitted because it is a direct interaction)
    if (bgAudio) {
        bgAudio.play().catch(() => {
            // autoplay blocked: user can press play manually
        });
        const playBtn = document.getElementById('audio-play');
        if (playBtn) {
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        }
    }

    loadUserProfile();
}

function showLetterScreen() {
    const screen = document.getElementById('letter-screen');
    const envelope = document.getElementById('letter-envelope');
    if (screen) {
        screen.classList.remove('hidden');
    }
    if (envelope) {
        envelope.classList.remove('open');
        setTimeout(() => envelope.classList.add('open'), 250);
    }
}

function typeLoveLetter() {
    const textEl = document.getElementById('letter-text');
    if (!textEl) return;
    let index = 0;
    textEl.innerHTML = '';

    function step() {
        const currentText = loveLetterText.slice(0, index);
        textEl.innerHTML = currentText
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\n/g, '<br>');

        if (index < loveLetterText.length) {
            index += 1;
            const delay = currentText.endsWith('.') || currentText.endsWith('?') || currentText.endsWith('!') ? 90 : 30;
            setTimeout(step, delay);
        }
    }

    setTimeout(step, 900);
}

let flowerFallInterval = null;
function startFlowerFall() {
    if (flowerFallInterval) return;
    const container = document.getElementById('flower-fall');
    if (!container) return;

    flowerFallInterval = setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'flower-petal';
        const size = 14 + Math.random() * 18;
        petal.style.width = `${size}px`;
        petal.style.height = `${size * 0.75}px`;
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.opacity = `${0.75 + Math.random() * 0.2}`;
        petal.style.animationDuration = `${5 + Math.random() * 4}s`;

        petal.addEventListener('animationend', () => petal.remove());
        container.appendChild(petal);
    }, 220);
}

// Start the page when the user confirms (click/tap)
const enterOverlay = document.getElementById('overlay');
if (enterOverlay) {
    enterOverlay.addEventListener('click', enterSite);
} else {
    // Fallback if overlay is missing
    enterSite();
}

// FontAwesome for icons
const fa = document.createElement('link');
fa.rel = 'stylesheet';
fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
document.head.appendChild(fa);

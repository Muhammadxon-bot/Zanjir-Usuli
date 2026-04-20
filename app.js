// ================= TELEGRAM BOT SOZLAMALARI =================
const BOT_TOKEN = "8703497197:AAF28zFVrXbe7ivc3hwFLFpEWotDMGOVotg";
const CHAT_ID = "5287395057";
// ==========================================================

const wordsArray = [
    "ZiZi", "ZayTun", "ZaNjir", "ZoMbi", "ZoRro", "ZuLuk", "ZeBra", "ZiraK", "ZeFir", "ZaGar",
    "TuZ", "To'Ti", "TaNka", "ToM", "TaRvuz", "TiLla", "TaBuretka", "TiKan", "TuFli", "TiGr",
    "NayZa", "NouTbuk", "NoN", "NeMo", "NaRvon", "NiLufar", "NoBel", "NoK", "NeFt", "NeGr",
    "MuZ", "MoTor", "MaNti", "MayMun", "MaRker", "MoL", "MoBil", "MaKaron", "MikroFon", "MaGnit",
    "RoZetka", "RaTsiya", "RoNaldo", "Ro'Mol", "aRRa", "RuL", "RoBot", "RaKeta", "RaFaello", "RoGatka",
    "LaZer", "LaTta", "LeNta", "LiMon", "LoR", "LaLaku", "LaB", "LaK", "LiFt", "LaGan",
    "BiZon", "BuTilka", "BaNan", "BoMba", "BaRaban", "BoLta", "BoBo", "BoKal", "BuFer", "BeGemot",
    "Ko'Z", "KiTob", "KoNfet", "KaMon", "KaRtoshka", "KoLa", "KuBik", "KaKtus", "KoFe", "KenGuru",
    "FiZik", "FuTbolka", "FeN", "FM radio", "FaRtuk", "FiL", "FBr", "FoKus shlyapasi", "FiFa kubogi", "FurGon",
    "GaZ", "GiTara", "GNom", "GuMma", "GaRRi Potter", "GaLstuk", "GoBlin", "GulKaram", "GraFin", "GuGurt"
];

let user = "";
let fullSequence = []; // 100 ta aralashtirilgan so'zlar uchun
let visibleCount = 20; // Boshlanishda nechta so'z ko'rinishi
let timerInterval;

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// Barcha 100 ta so'zni tasodifiy aralashtirib beruvchi funksiya
function shuffleArray(array) {
    let shuffled = array.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function startGame() {
    const inputName = document.getElementById('userName').value.trim();
    if (!inputName) {
        alert("Iltimos, ismingizni kiriting!");
        return;
    }
    user = inputName;
    document.getElementById('displayName').innerText = user;
    generateSequence();
    switchScreen('screen-memorize');
    startTimer(5 * 60); // 5 daqiqa
}

function generateSequence() {
    fullSequence = shuffleArray(wordsArray); // So'zlarni aralashtiramiz
    visibleCount = 20; // O'yin boshida 20 taga qaytaramiz
    renderMemorizeGrid();
}

function renderMemorizeGrid() {
    const grid = document.getElementById('memorizeGrid');
    grid.innerHTML = "";

    // Faqat ruxsat etilgan miqdordagi so'zlarni ekranga chiqaramiz
    for (let i = 0; i < visibleCount; i++) {
        grid.innerHTML += `
            <div class="chain-item">
                <span>${i + 1} - obraz</span>
                ${fullSequence[i]}
            </div>`;
    }

    // "+ Keyingi 20 ta" tugmasini yashirish yoki ko'rsatish
    const btnNext = document.getElementById('btnNextWords');
    if (btnNext) {
        if (visibleCount >= 100) {
            btnNext.style.display = 'none';
        } else {
            btnNext.style.display = 'inline-block';
        }
    }
}

// Qo'shimcha so'zlarni ochish funksiyasi
function loadNextWords() {
    if (visibleCount < 100) {
        visibleCount += 20;
        renderMemorizeGrid();
        // Ekranni avtomatik pastga surib qo'yish
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
}

function startTimer(seconds) {
    const display = document.getElementById('timerDisplay');
    display.style.display = 'block';

    timerInterval = setInterval(() => {
        let min = Math.floor(seconds / 60);
        let sec = seconds % 60;
        display.innerText = `${min < 10 ? '0' : ''}${min}:${sec < 10 ? '0' : ''}${sec}`;

        // Qizil miltillash effekti (Vaqt 1 daqiqadan kam qolganda)
        if (seconds <= 60) {
            display.classList.add('danger');
        } else {
            display.classList.remove('danger');
        }

        if (seconds <= 0) {
            clearInterval(timerInterval);
            startTest();
        }
        seconds--;
    }, 1000);
}

function startTest() {
    clearInterval(timerInterval);

    const display = document.getElementById('timerDisplay');
    display.style.display = 'none';
    display.classList.remove('danger');

    switchScreen('screen-test');

    const testGrid = document.getElementById('testGrid');
    testGrid.innerHTML = "";

    // Test inputlarini faqat ochilgan so'zlar soniga (visibleCount) moslab yaratamiz
    for (let i = 0; i < visibleCount; i++) {
        testGrid.innerHTML += `
            <input type="text" class="test-input" id="ans-${i}" placeholder="${i + 1}-so'z" autocomplete="new-password" spellcheck="false" autocorrect="off">
        `;
    }
}

function submitTest() {
    let correct = 0;
    let wrong = 0;

    for (let i = 0; i < visibleCount; i++) {
        let userAnswer = document.getElementById(`ans-${i}`).value.trim().toLowerCase();
        let correctAnswer = fullSequence[i].trim().toLowerCase();

        if (userAnswer === correctAnswer) {
            correct++;
        } else {
            wrong++;
        }
    }

    const scoreText = `Jami: ${visibleCount} ta | To'g'ri: ${correct} ta | Noto'g'ri: ${wrong} ta`;
    document.getElementById('scoreDisplay').innerText = scoreText;
    switchScreen('screen-result');

    // Natija bilan birga nechta so'zga uringanini ham botga jo'natamiz
    sendToTelegram(correct, wrong, visibleCount);
}

function sendToTelegram(correct, wrong, totalAttempted) {
    // 1. Token va CHAT_ID ni to'g'ri ulanganini aniqlash. 
    // Hech qanday qo'shimcha tekshiruvsiz to'g'ridan-to'g'ri ishlatamiz.
    if (!BOT_TOKEN || !CHAT_ID) {
        console.error("Token yoki Chat ID topilmadi!");
        document.getElementById('tgStatus').innerText = "Bot Token yoki Chat ID yozilmagan!";
        return;
    }

    const message = `🧠 *Sof Zanjir Usuli (So'zlar)*\n\n👤 *Ism:* ${user}\n🎯 *Uringan obrazlar:* ${totalAttempted} ta\n✅ *To'g'ri:* ${correct}\n❌ *Noto'g'ri:* ${wrong}\n📊 *Aniqlik:* ${Math.round((correct / totalAttempted) * 100)}%`;

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    // 2. Fetch orqali yuborish.
    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: "Markdown"
        })
    })
        .then(response => {
            // HTTP statusini konsolda tekshirish (Masalan, 400 Bad Request, 401 Unauthorized, 200 OK)
            console.log("Telegram API javobi HTTP Statusi:", response.status);
            return response.json();
        })
        .then(data => {
            console.log("Telegram API dan kelgan to'liq javob:", data); // Xatoni qidirish uchun

            if (data.ok) {
                document.getElementById('tgStatus').innerText = "✅ Natija botga muvaffaqiyatli yuborildi!";
                document.getElementById('tgStatus').style.color = "#10b981"; // Yashil
            } else {
                // Agar Telegram API 'ok: false' qaytarsa, nima xato ekanligini ko'rsatamiz
                document.getElementById('tgStatus').innerText = `❌ Xatolik yuz berdi: ${data.description}`;
                document.getElementById('tgStatus').style.color = "#ef4444"; // Qizil
            }
        })
        .catch(error => {
            console.error("Ulanish xatosi:", error);
            document.getElementById('tgStatus').innerText = "❌ Internet yo'q yoki CORS xatolik yuz berdi!";
            document.getElementById('tgStatus').style.color = "#ef4444";
        });
}
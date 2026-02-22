let pScore = 0, aScore = 0, dScore = 0;
let currentLang = 'fr';

const translations = {
    fr: { title: "Rock Paper Scissors", ia: "IA", nul: "NUL", player: "JOUEUR", vs: "VS", win: "VOUS AVEZ GAGNÉ !", lose: "GAME OVER", champion: "CHAMPION 🏆", aiWon: "L'IA A GAGNÉ !", retry: "REJOUER ⚔️" },
    en: { title: "Rock Paper Scissors", ia: "AI", nul: "DRAW", player: "PLAYER", vs: "VS", win: "YOU WON!", lose: "GAME OVER", champion: "CHAMPION 🏆", aiWon: "AI HAS WON!", retry: "PLAY AGAIN ⚔️" },
    ar: { title: "حجرة ورقة مقص", ia: "الذكاء", nul: "تعادل", player: "أنت", vs: "ضد", win: "لقد فزت!", lose: "انتهت اللعبة", champion: "البطل 🏆", aiWon: "الذكاء فاز!", retry: "إعادة اللعب ⚔️" }
};

function toggleLangMenu() {
    const menu = document.getElementById('lang-options');
    menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
}

function changeLang(lang) {
    currentLang = lang;
    const t = translations[lang];
    document.getElementById('label-vs').innerText = t.vs;
    document.getElementById('main-title').innerText = t.title;
    document.getElementById('label-ia').innerText = t.ia;
    document.getElementById('label-draw').innerText = t.nul;
    document.getElementById('label-player').innerText = t.player;
    document.getElementById('win-text').innerText = t.win;
    document.getElementById('champion-text').innerText = t.champion;
    document.getElementById('lose-text').innerText = t.lose;
    document.getElementById('ai-won-text').innerText = t.aiWon;
    document.getElementById('retry-btn').innerText = t.retry;
    toggleLangMenu();
}

function play(p) {
    if (pScore >= 3 || aScore >= 3) return;
    const clickSnd = document.getElementById('click-sound');
    if(clickSnd) { clickSnd.currentTime = 0; clickSnd.play().catch(()=>{}); }
    const choices = ['rock', 'paper', 'scissors'];
    const icons = { rock: '✊', paper: '✋', scissors: '✌️' };
    const a = choices[Math.floor(Math.random() * 3)];
    document.getElementById('p-hand').innerText = icons[p];
    document.getElementById('ai-hand').innerText = icons[a];
    if (p === a) {
        dScore++;
    } else {
        const rules = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
        if (rules[p] === a) pScore++; else aScore++;
    }
    updateUI();
}

function updateUI() {
    document.getElementById('player-score').innerText = pScore;
    document.getElementById('ai-score').innerText = aScore;
    document.getElementById('draw-score').innerText = dScore;
    if (pScore >= 3) {
        const winSnd = document.getElementById('win-sound');
        if(winSnd) { winSnd.load(); winSnd.play(); }
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        document.getElementById('win-msg').style.display = 'block';
        document.getElementById('retry-btn').style.display = 'block';
    } else if (aScore >= 3) {
        const loseSnd = document.getElementById('lose-sound');
        if(loseSnd) { loseSnd.load(); loseSnd.play(); }
        document.getElementById('lose-msg').style.display = 'block';
        document.getElementById('retry-btn').style.display = 'block';
    }
}

function resetScores() {
    pScore = 0; aScore = 0; dScore = 0;
    updateUI();
    document.getElementById('win-msg').style.display = 'none';
    document.getElementById('lose-msg').style.display = 'none';
    document.getElementById('retry-btn').style.display = 'none';
    document.getElementById('p-hand').innerText = '✊';
    document.getElementById('ai-hand').innerText = '✊';
}
// Words database with difficulty levels
const wordsDatabase = {
    easy: ['Aco', 'Dirwan', 'Ibnu', 'Isran', 'Mawaddah', 
          'Affandi', 'Fuad', 'Naya', 'Aeni', 'Cahyati',
          'Yasmin', 'Sultan', 'Wahid', 'Fahri', 'Qanita',
          'Rahmat', 'Alfirah'],
    
    medium: ['Aco Furqan', 'Ibnu Rajab', 'Mawaddah Thulfaylah', 'Muh. Affandi Rahmat', 
            'Muh. Fuad', 'Naya Qibtiah', 'Nur Aeni', 'Nurul Cahyati', 'Nurul Yasmin',
            'Sultan Atilla Yaksan', 'Qanita Nuhun Jamal', 'Rahmatullah', 'Nur Alfirah Nur'],
    
    hard: ['Ac0_M.Furq4n', 'D1rw4n&<', '1bnU_R4j4b!', '15r@n',
          'M4w4dd4h-Thulfayl4h', '4ff4nd!R4hm4t', 'Fu4d_Muh.',
          'N4y4_Q1bt14h>', 'NuR_A3n1', 'Nurul_C4hyat1*',
          'Nuru1_Yasm1n%', 'Sult4n_4till4', 'W4h1d#',
          'F4hr1+', 'Q4n1t4!Nuhun', 'R4hm4tull4h$', 'Nur_4lf1r4h']
};

let currentWord;
let score = 0;
let timeLeft;
let countdownInterval;
let isPlaying = false;
let startTime;
let typedCharacters = 0;
let correctCharacters = 0;
let currentLevel = 'easy';

// Default players for each level
const defaultPlayers = {
    easy: { player: "M GUNTUR PRIADE UTAMA", score: 382, wpm: 38, time: 10 },
    medium: { player: "M GUNTUR PRIADE UTAMA", score: 255, wpm: 25, time: 10 },
    hard: { player: "M GUNTUR PRIADE UTAMA", score: 168, wpm: 17, time: 10 }
};

// Admin unlock code
const adminCode = "  ";

// Initialize particles
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 40;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 12 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        particle.style.animation = `float ${Math.random() * 15 + 10}s infinite ease-in-out`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particle.style.opacity = Math.random() * 0.6 + 0.1;
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize stars for dark theme
function initStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        star.style.animationDelay = `${Math.random() * 5}s`;
        star.style.opacity = Math.random() * 0.7 + 0.3;
        
        starsContainer.appendChild(star);
    }
}

// Initialize floating elements
function initFloatingElements() {
    const floatingContainer = document.getElementById('floatingElements');
    const elementCount = 8;
    
    for (let i = 0; i < elementCount; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-element');
        
        const size = Math.random() * 100 + 50;
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;
        
        element.style.animationDelay = `${Math.random() * 10}s`;
        element.style.opacity = Math.random() * 0.1 + 0.05;
        
        floatingContainer.appendChild(element);
    }
}

// Initialize background animation
function initBackgroundAnimation() {
    const bgContainer = document.getElementById('bgAnimation');
    const shapeCount = 5;
    
    for (let i = 0; i < shapeCount; i++) {
        const shape = document.createElement('div');
        shape.classList.add('bg-shape');
        
        const size = Math.random() * 300 + 100;
        shape.style.width = `${size}px`;
        shape.style.height = `${size}px`;
        
        shape.style.left = `${Math.random() * 100}%`;
        shape.style.top = `${Math.random() * 100}%`;
        
        shape.style.animationDelay = `${Math.random() * 5}s`;
        
        bgContainer.appendChild(shape);
    }
}

// Show notification
function showNotification(text, duration = 3000) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notificationText.textContent = text;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, duration);
}

// Show name modal
function showNameModal() {
    const wpm = calculateWPM();
    const accuracy = calculateAccuracy();
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalWpm').textContent = wpm;
    document.getElementById('finalAccuracy').textContent = `${accuracy}%`;
    document.getElementById('playerNameInput').value = '';
    
    document.getElementById('nameModal').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
    
    // Set focus to player name input
    setTimeout(() => {
        document.getElementById('playerNameInput').focus();
    }, 100);
    
    // Play end sound
    playSound(score > 20 ? 'win' : 'lose');
}

// Show confirm modal
function showConfirmModal() {
    document.getElementById('confirmModal').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

// Close all modals
function closeModals() {
    document.getElementById('nameModal').style.display = 'none';
    document.getElementById('confirmModal').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('wordManager').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'none';
}

// Disable level buttons during game
function disableLevelButtons() {
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.classList.add('disabled');
    });
}

// Enable level buttons after game
function enableLevelButtons() {
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.classList.remove('disabled');
    });
}

// Start game
function startGame() {
    if (isPlaying) {
        // Restart the game
        clearInterval(countdownInterval);
        isPlaying = false;
        document.getElementById('startBtn').innerHTML = '<i class="fas fa-play"></i> MULAI';
        document.getElementById('game').style.display = 'none';
        document.getElementById('wordDisplay').innerText = 'Atur Waktu dan Klik Mulai!';
        enableLevelButtons();
        return;
    }
    
    let customMinutes = parseInt(document.getElementById('customTime').value);
    
    if (customMinutes < 1 || customMinutes > 60) {
        showNotification('Masukkan waktu antara 1-60 menit');
        return;
    }
    
    timeLeft = customMinutes * 60;
    score = 0;
    typedCharacters = 0;
    correctCharacters = 0;
    isPlaying = true;
    startTime = Date.now();
    
    document.getElementById('timer').innerText = timeLeft;
    document.getElementById('wordInput').value = '';
    document.getElementById('score').innerText = score;
    document.getElementById('wpm').innerText = '0';
    document.getElementById('accuracy').innerText = '100%';
    document.getElementById('game').style.display = 'block';
    document.getElementById('startBtn').innerHTML = '<i class="fas fa-redo"></i> RESTART';

    // Disable level buttons during game
    disableLevelButtons();
    
    // Set focus ke input field setelah game dimulai
    document.getElementById('wordInput').focus();
    
    startCountdown();
    showNewWord();
    
    // Play start sound
    playSound('start');
}

// Generate new word
function showNewWord() {
    const words = wordsDatabase[currentLevel];
    currentWord = words[Math.floor(Math.random() * words.length)];
    document.getElementById('wordDisplay').innerText = currentWord;
}

// Countdown function
function startCountdown() {
    clearInterval(countdownInterval);
    
    countdownInterval = setInterval(function() {
        if (timeLeft > 0) {
            timeLeft--;
            document.getElementById('timer').innerText = timeLeft;
            
            // Update progress bar
            const totalTime = parseInt(document.getElementById('customTime').value) * 60;
            const progress = ((totalTime - timeLeft) / totalTime) * 100;
            document.getElementById('progressBar').style.width = `${progress}%`;
            
            // Change color when time is running out
            if (timeLeft <= 10) {
                document.getElementById('timer').style.color = '#ff4757';
                document.getElementById('progressBar').style.background = 'linear-gradient(90deg, #ff4757, #ff3838)';
            }
        } else {
            clearInterval(countdownInterval);
            isPlaying = false;
            enableLevelButtons();
            endGame();
        }
    }, 1000);
}

// Calculate WPM (Words Per Minute)
function calculateWPM() {
    const elapsedTime = (Date.now() - startTime) / 1000 / 60; // in minutes
    return Math.round(score / elapsedTime);
}

// Calculate accuracy
function calculateAccuracy() {
    if (typedCharacters === 0) return 100;
    return Math.round((correctCharacters / typedCharacters) * 100);
}

// Play sound
function playSound(type) {
    // In a real implementation, you would play actual audio files
    console.log(`Playing ${type} sound`);
}

// Handle input typing
document.getElementById('wordInput').addEventListener('input', function() {
    if (!isPlaying) return;
    
    let typedWord = this.value;
    typedCharacters += 1;
    
    if (typedWord === currentWord) {
        correctCharacters += currentWord.length;
        score++;
        
        document.getElementById('score').innerText = score;
        document.getElementById('wpm').innerText = calculateWPM();
        document.getElementById('accuracy').innerText = `${calculateAccuracy()}%`;
        
        this.value = '';
        
        // Visual feedback
        document.getElementById('wordDisplay').classList.add('correct');
        setTimeout(() => {
            document.getElementById('wordDisplay').classList.remove('correct');
        }, 300);
        
        // Play correct sound
        playSound('correct');
        
        showNewWord();
    }
});

// End game
function endGame() {
    document.getElementById('wordDisplay').innerText = 'Atur Waktu dan Klik Mulai!';
    document.getElementById('startBtn').innerHTML = '<i class="fas fa-play"></i> MULAI';
    document.getElementById('timer').style.color = '#ffffff';
    document.getElementById('progressBar').style.width = '0%';
    document.getElementById('progressBar').style.background = 'linear-gradient(90deg, var(--accent-light), var(--success-light))';
    
    showNameModal();
}

// Save score to leaderboard
function saveScore(player, playerScore, wpm, playTime) {
    let leaderboard = JSON.parse(localStorage.getItem(`leaderboard_${currentLevel}`)) || [];
    leaderboard.push({ player: player, score: playerScore, wpm: wpm, time: playTime });
    leaderboard.sort((a, b) => b.score - a.score || b.wpm - a.wpm);
    leaderboard = [defaultPlayers[currentLevel], ...leaderboard.filter(entry => entry.player !== defaultPlayers[currentLevel].player)];
    localStorage.setItem(`leaderboard_${currentLevel}`, JSON.stringify(leaderboard));
    loadLeaderboard(currentLevel);
    
    showNotification('Skor disimpan!');
}

// Load leaderboard from localStorage
function loadLeaderboard(level) {
    let leaderboard = JSON.parse(localStorage.getItem(`leaderboard_${level}`)) || [defaultPlayers[level]];
    const leaderboardBody = document.getElementById(`leaderboardBody${level.charAt(0).toUpperCase() + level.slice(1)}`);
    leaderboardBody.innerHTML = '';
    
    leaderboard.forEach((entry, index) => {
        let row = `<tr>
                        <td>${index + 1}</td>
                        <td>${entry.player}</td>
                        <td>${entry.score}</td>
                        <td>${entry.wpm || Math.round(entry.score / entry.time * 60)}</td>
                        <td>${entry.time.toFixed(1)} Menit</td>
                    </tr>`;
        leaderboardBody.innerHTML += row;
    });
}

// Clear leaderboard for a specific level
function clearLeaderboard(level) {
    localStorage.removeItem(`leaderboard_${level}`);
    loadLeaderboard(level);
    showNotification(`Papan skor ${level} dihapus!`);
}

// Clear all leaderboards
function clearAllLeaderboards() {
    localStorage.removeItem('leaderboard_easy');
    localStorage.removeItem('leaderboard_medium');
    localStorage.removeItem('leaderboard_hard');
    loadLeaderboard('easy');
    loadLeaderboard('medium');
    loadLeaderboard('hard');
    showNotification('Semua papan skor dihapus!');
}

// Toggle theme
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
        showNotification('Mode Terang');
    } else {
        body.classList.add('dark-theme');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
        showNotification('Mode Gelap');
    }
}

// Word manager functions
function openWordManager(level) {
    document.getElementById('wordManager').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
    
    // Set the level in the word manager
    document.getElementById('wordManagerLevel').textContent = level.toUpperCase();
    renderWordList(level);
}

function closeWordManager() {
    document.getElementById('wordManager').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}

function renderWordList(level) {
    const wordList = document.getElementById('wordList');
    wordList.innerHTML = '';
    
    wordsDatabase[level].forEach((word, index) => {
        const wordItem = document.createElement('div');
        wordItem.classList.add('word-item');
        wordItem.innerHTML = `
            <span>${word}</span>
            <button onclick="removeWord(${index}, '${level}')">Hapus</button>
        `;
        wordList.appendChild(wordItem);
    });
}

function addWord(level) {
    const newWordInput = document.getElementById('newWordInput');
    const newWord = newWordInput.value.trim();
    
    if (newWord && !wordsDatabase[level].includes(newWord)) {
        wordsDatabase[level].push(newWord);
        localStorage.setItem('wordsDatabase', JSON.stringify(wordsDatabase));
        renderWordList(level);
        newWordInput.value = '';
        showNotification('Kata berhasil ditambahkan!');
    } else if (wordsDatabase[level].includes(newWord)) {
        showNotification('Kata sudah ada dalam daftar!');
    }
}

function removeWord(index, level) {
    wordsDatabase[level].splice(index, 1);
    localStorage.setItem('wordsDatabase', JSON.stringify(wordsDatabase));
    renderWordList(level);
    showNotification('Kata berhasil dihapus!');
}

// Change level
function changeLevel(level) {
    if (isPlaying) {
        showNotification('Tidak dapat mengganti level saat permainan berlangsung!');
        return;
    }
    
    currentLevel = level;
    
    // Update active level button
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`.level-btn[data-level="${level}"]`).classList.add('active');
    
    // Update active leaderboard tab
    document.querySelectorAll('.leaderboard-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`.leaderboard-tab[data-level="${level}"]`).classList.add('active');
    
    // Update active leaderboard container
    document.querySelectorAll('.leaderboard-container').forEach(container => {
        container.classList.remove('active');
    });
    document.getElementById(`leaderboard${level.charAt(0).toUpperCase() + level.slice(1)}`).classList.add('active');
    
    // Show notification
    showNotification(`Level ${level.toUpperCase()} dipilih`);
}

// Admin unlock function
function unlockAdmin() {
    const code = prompt("Masukkan kode akses admin:");
    if (code === adminCode) {
        document.getElementById('lockedSettingBtn').innerHTML = '<i class="fas fa-cog"></i>';
        document.getElementById('lockedSettingBtn').style.cursor = 'pointer';
        document.getElementById('lockedSettingBtn').style.color = 'white';
        document.getElementById('lockedSettingBtn').title = "Panel Admin";
        
        // Remove old event listener and add new one
        const lockedBtn = document.getElementById('lockedSettingBtn');
        const newLockedBtn = lockedBtn.cloneNode(true);
        lockedBtn.parentNode.replaceChild(newLockedBtn, lockedBtn);
        
        newLockedBtn.addEventListener('click', openAdminPanel);
        
        showNotification('Akses admin diberikan!');
    } else {
        showNotification('Kode akses salah!');
    }
}

// Open admin panel
function openAdminPanel() {
    document.getElementById('adminPanel').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

// Reset all data
function resetAllData() {
    localStorage.clear();
    location.reload();
}

// Initialize on page load
window.onload = function() {
    initParticles();
    initStars();
    initFloatingElements();
    initBackgroundAnimation();
    loadLeaderboard('easy');
    loadLeaderboard('medium');
    loadLeaderboard('hard');
    
    // Load saved words if available
    const savedWords = localStorage.getItem('wordsDatabase');
    if (savedWords) {
        const parsedWords = JSON.parse(savedWords);
        Object.keys(parsedWords).forEach(level => {
            wordsDatabase[level] = parsedWords[level];
        });
    }
    
    // Load saved theme if available
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        document.getElementById('themeIcon').classList.remove('fa-moon');
        document.getElementById('themeIcon').classList.add('fa-sun');
    }
    
    // Add event listeners
    document.getElementById('startBtn').addEventListener('click', startGame);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('lockedSettingBtn').addEventListener('click', unlockAdmin);
    document.getElementById('closeManager').addEventListener('click', closeWordManager);
    document.getElementById('addWordBtn').addEventListener('click', function() {
        const level = document.getElementById('wordManagerLevel').textContent.toLowerCase();
        addWord(level);
    });
    document.getElementById('overlay').addEventListener('click', function(e) {
        // Prevent closing modals when clicking outside
        if (e.target === this && !document.getElementById('confirmModal').style.display === 'block') {
            closeModals();
        }
    });
    
    // Level selector event listeners
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            changeLevel(this.getAttribute('data-level'));
        });
    });
    
    // Leaderboard tab event listeners
    document.querySelectorAll('.leaderboard-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const level = this.getAttribute('data-level');
            
            // Update active tab
            document.querySelectorAll('.leaderboard-tab').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
            
            // Update active leaderboard container
            document.querySelectorAll('.leaderboard-container').forEach(container => {
                container.classList.remove('active');
            });
            document.getElementById(`leaderboard${level.charAt(0).toUpperCase() + level.slice(1)}`).classList.add('active');
        });
    });
    
    // Admin panel event listeners
    document.getElementById('closeAdmin').addEventListener('click', closeModals);
    document.getElementById('openWordManagerBtn').addEventListener('click', function() {
        closeModals();
        openWordManager('easy');
    });
    document.getElementById('openWordManagerMediumBtn').addEventListener('click', function() {
        closeModals();
        openWordManager('medium');
    });
    document.getElementById('openWordManagerHardBtn').addEventListener('click', function() {
        closeModals();
        openWordManager('hard');
    });
    document.getElementById('deleteEasyLeaderboardBtn').addEventListener('click', function() {
        closeModals();
        if (confirm('Apakah Anda yakin ingin menghapus papan skor level MUDAH?')) {
            clearLeaderboard('easy');
        }
    });
    document.getElementById('deleteMediumLeaderboardBtn').addEventListener('click', function() {
        closeModals();
        if (confirm('Apakah Anda yakin ingin menghapus papan skor level SEDANG?')) {
            clearLeaderboard('medium');
        }
    });
    document.getElementById('deleteHardLeaderboardBtn').addEventListener('click', function() {
        closeModals();
        if (confirm('Apakah Anda yakin ingin menghapus papan skor level SUSAH?')) {
            clearLeaderboard('hard');
        }
    });
    document.getElementById('deleteAllLeaderboardsBtn').addEventListener('click', function() {
        closeModals();
        if (confirm('Apakah Anda yakin ingin menghapus SEMUA papan skor?')) {
            clearAllLeaderboards();
        }
    });
    document.getElementById('resetAllDataBtn').addEventListener('click', function() {
        if (confirm('Apakah Anda yakin ingin mereset semua data? Tindakan ini tidak dapat dibatalkan.')) {
            resetAllData();
        }
    });
    
    // Modal event listeners
    document.getElementById('closeNameModal').addEventListener('click', closeModals);
    document.getElementById('closeConfirmModal').addEventListener('click', closeModals);
    
    // Save score button
    document.getElementById('saveScoreBtn').addEventListener('click', function() {
        const playerName = document.getElementById('playerNameInput').value.trim();
        if (playerName) {
            const wpm = calculateWPM();
            const playTime = (parseInt(document.getElementById('customTime').value) * 60 - timeLeft) / 60;
            saveScore(playerName, score, wpm, playTime);
            closeModals();
        } else {
            showNotification('Silakan masukkan nama Anda!');
        }
    });
    
    // Delete leaderboard buttons
    document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
        clearAllLeaderboards();
        closeModals();
    });
    document.getElementById('cancelDeleteBtn').addEventListener('click', closeModals);
    
    // Add event listener for Enter key to start game
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !isPlaying) {
            startGame();
            document.getElementById('wordInput').focus();
        }

        // Add event listener for Escape key to close modals
        if (e.key === 'Escape') {
            closeModals();
        }
        
        // Allow saving score with Enter key in name modal
        if (e.key === 'Enter' && document.getElementById('nameModal').style.display === 'block') {
            document.getElementById('saveScoreBtn').click();
        }
    });
    
    // Allow adding word with Enter key
    document.getElementById('newWordInput').addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const level = document.getElementById('wordManagerLevel').textContent.toLowerCase();
            addWord(level);
        }
    });
    
    // Allow submitting player name with Enter key
    document.getElementById('playerNameInput').addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('saveScoreBtn').click();
        }
    });
};
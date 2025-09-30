// Import Capacitor plugins if available
let Haptics, LocalNotifications, App;

if (window.Capacitor) {
    Haptics = Capacitor.Plugins.Haptics;
    LocalNotifications = Capacitor.Plugins.LocalNotifications;
    App = Capacitor.Plugins.App;
}

// Timer state
let timer = {
    minutes: 25,
    seconds: 0,
    isRunning: false,
    isPaused: false,
    mode: 'work', // 'work', 'shortBreak', 'longBreak'
    pomodoroCount: 0,
    interval: null
};

// Cute motivational quotes
const quotes = [
    "💝 You're doing amazing, sweetie! 💝",
    "✨ Keep going, you beautiful soul! ✨",
    "🌸 You've got this, cutie! 🌸",
    "💖 Proud of you, superstar! 💖",
    "🌈 You're crushing it! 🌈",
    "🦄 Believe in your magic! 🦄",
    "💕 You're absolutely incredible! 💕",
    "🌺 Stay focused, lovely! 🌺",
    "⭐ You're a shining star! ⭐",
    "🎀 Keep being awesome! 🎀"
];

// Cute faces for different states
const faces = {
    ready: "^_^",
    working: "(◕‿◕)",
    paused: "(´･_･`)",
    break: "\\(^o^)/",
    completed: "(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧"
};

// DOM elements
const timerText = document.getElementById('timerText');
const timerFace = document.getElementById('timerFace');
const timerPhase = document.getElementById('timerPhase');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const pomodoroCountEl = document.getElementById('pomodoroCount');
const currentSessionEl = document.getElementById('currentSession');
const workTimeInput = document.getElementById('workTime');
const shortBreakInput = document.getElementById('shortBreak');
const longBreakInput = document.getElementById('longBreak');
const soundToggle = document.getElementById('soundToggle');
const quoteEl = document.getElementById('quote');
const progressCircle = document.querySelector('.progress-ring__circle');

// Calculate circumference for progress ring
const radius = progressCircle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;
progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
progressCircle.style.strokeDashoffset = 0;

// Haptic feedback for mobile
async function triggerHaptic(style = 'light') {
    if (Haptics) {
        try {
            await Haptics.impact({ style });
        } catch (e) {
            console.log('Haptic feedback not available');
        }
    }
}

// Sound effects using Web Audio API
function playSound(frequency, duration) {
    if (!soundToggle.checked) return;
    
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Play completion sound
function playCompletionSound() {
    if (!soundToggle.checked) return;
    
    // Play a cute melody
    setTimeout(() => playSound(523, 0.1), 0);    // C
    setTimeout(() => playSound(659, 0.1), 100);  // E
    setTimeout(() => playSound(784, 0.1), 200);  // G
    setTimeout(() => playSound(1047, 0.2), 300); // High C
    
    // Trigger haptic feedback on mobile
    triggerHaptic('heavy');
}

// Mobile notification
async function sendMobileNotification(title, body) {
    if (LocalNotifications) {
        try {
            // Request permission first
            const permission = await LocalNotifications.requestPermissions();
            
            if (permission.display === 'granted') {
                await LocalNotifications.schedule({
                    notifications: [
                        {
                            title: title,
                            body: body,
                            id: Date.now(),
                            schedule: { at: new Date(Date.now() + 1000) },
                            sound: 'beep.wav',
                            smallIcon: 'ic_stat_icon',
                            iconColor: '#ff6b9d'
                        }
                    ]
                });
            }
        } catch (e) {
            console.log('Notification error:', e);
        }
    } else if ('Notification' in window && Notification.permission === 'granted') {
        // Fallback to web notifications
        new Notification(title, {
            body: body,
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🍅</text></svg>'
        });
    }
}

// Update display
function updateDisplay() {
    const minutes = String(timer.minutes).padStart(2, '0');
    const seconds = String(timer.seconds).padStart(2, '0');
    timerText.textContent = `${minutes}:${seconds}`;
    
    // Update progress ring
    const totalSeconds = getTotalSeconds();
    const currentSeconds = timer.minutes * 60 + timer.seconds;
    const progress = 1 - (currentSeconds / totalSeconds);
    const offset = circumference * progress;
    progressCircle.style.strokeDashoffset = offset;
    
    // Update progress ring color based on mode
    if (timer.mode === 'work') {
        progressCircle.style.stroke = '#ffc3e1';
    } else if (timer.mode === 'shortBreak') {
        progressCircle.style.stroke = '#b3e5fc';
    } else {
        progressCircle.style.stroke = '#c8e6c9';
    }
}

// Get total seconds for current mode
function getTotalSeconds() {
    if (timer.mode === 'work') {
        return parseInt(workTimeInput.value) * 60;
    } else if (timer.mode === 'shortBreak') {
        return parseInt(shortBreakInput.value) * 60;
    } else {
        return parseInt(longBreakInput.value) * 60;
    }
}

// Start timer
function startTimer() {
    if (!timer.isRunning) {
        timer.isRunning = true;
        timer.isPaused = false;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-flex';
        timerFace.textContent = faces.working;
        
        if (timer.mode === 'work') {
            timerPhase.textContent = 'Focus time! You got this! 💪';
        }
        
        timer.interval = setInterval(() => {
            if (timer.seconds === 0) {
                if (timer.minutes === 0) {
                    // Timer completed
                    completeTimer();
                    return;
                }
                timer.minutes--;
                timer.seconds = 59;
            } else {
                timer.seconds--;
            }
            updateDisplay();
        }, 1000);
        
        // Play start sound and haptic
        playSound(440, 0.1);
        triggerHaptic('light');
    }
}

// Pause timer
function pauseTimer() {
    if (timer.isRunning && !timer.isPaused) {
        timer.isPaused = true;
        timer.isRunning = false;
        clearInterval(timer.interval);
        pauseBtn.style.display = 'none';
        startBtn.style.display = 'inline-flex';
        startBtn.innerHTML = '<span class="btn-icon">▶️</span> Resume';
        timerFace.textContent = faces.paused;
        timerPhase.textContent = 'Paused - Take a breath 🌸';
        
        // Play pause sound and haptic
        playSound(330, 0.1);
        triggerHaptic('light');
    }
}

// Reset timer
function resetTimer() {
    clearInterval(timer.interval);
    timer.isRunning = false;
    timer.isPaused = false;
    
    // Reset to work mode values
    timer.mode = 'work';
    timer.minutes = parseInt(workTimeInput.value);
    timer.seconds = 0;
    
    updateDisplay();
    
    startBtn.style.display = 'inline-flex';
    pauseBtn.style.display = 'none';
    startBtn.innerHTML = '<span class="btn-icon">▶️</span> Start';
    
    timerFace.textContent = faces.ready;
    timerPhase.textContent = 'Ready to focus! 💪';
    currentSessionEl.textContent = 'Work Time';
    
    // Reset progress ring
    progressCircle.style.strokeDashoffset = 0;
    
    // Play reset sound and haptic
    playSound(262, 0.1);
    triggerHaptic('medium');
}

// Complete timer
async function completeTimer() {
    clearInterval(timer.interval);
    timer.isRunning = false;
    
    // Play completion sound
    playCompletionSound();
    
    // Show completion animation
    timerFace.textContent = faces.completed;
    document.querySelector('.timer-card').style.animation = 'none';
    setTimeout(() => {
        document.querySelector('.timer-card').style.animation = 'slideIn 0.5s ease-out';
    }, 10);
    
    let notificationTitle, notificationBody;
    
    if (timer.mode === 'work') {
        timer.pomodoroCount++;
        pomodoroCountEl.textContent = timer.pomodoroCount;
        
        // Decide next break type
        if (timer.pomodoroCount % 4 === 0) {
            timer.mode = 'longBreak';
            timer.minutes = parseInt(longBreakInput.value);
            timerPhase.textContent = 'Time for a long break! 🎉';
            currentSessionEl.textContent = 'Long Break';
        } else {
            timer.mode = 'shortBreak';
            timer.minutes = parseInt(shortBreakInput.value);
            timerPhase.textContent = 'Quick break time! ☕';
            currentSessionEl.textContent = 'Short Break';
        }
        notificationTitle = 'Pomodoro Complete! 🎉';
        notificationBody = 'Time for a break! You did great!';
    } else {
        // After break, go back to work
        timer.mode = 'work';
        timer.minutes = parseInt(workTimeInput.value);
        timerPhase.textContent = 'Ready for another round! 💪';
        currentSessionEl.textContent = 'Work Time';
        notificationTitle = 'Break Complete! 💪';
        notificationBody = 'Ready to focus again!';
    }
    
    timer.seconds = 0;
    updateDisplay();
    
    startBtn.style.display = 'inline-flex';
    pauseBtn.style.display = 'none';
    startBtn.innerHTML = '<span class="btn-icon">▶️</span> Start';
    
    // Update motivational quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteEl.textContent = randomQuote;
    quoteEl.style.animation = 'none';
    setTimeout(() => {
        quoteEl.style.animation = 'fadeIn 1s ease-out';
    }, 10);
    
    // Send notification
    await sendMobileNotification(notificationTitle, notificationBody);
}

// Event listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Settings change listeners
workTimeInput.addEventListener('change', () => {
    if (timer.mode === 'work' && !timer.isRunning) {
        timer.minutes = parseInt(workTimeInput.value);
        updateDisplay();
    }
});

shortBreakInput.addEventListener('change', () => {
    if (timer.mode === 'shortBreak' && !timer.isRunning) {
        timer.minutes = parseInt(shortBreakInput.value);
        updateDisplay();
    }
});

longBreakInput.addEventListener('change', () => {
    if (timer.mode === 'longBreak' && !timer.isRunning) {
        timer.minutes = parseInt(longBreakInput.value);
        updateDisplay();
    }
});

// Request notification permission
async function requestNotificationPermission() {
    if (LocalNotifications) {
        try {
            await LocalNotifications.requestPermissions();
        } catch (e) {
            console.log('Could not request permissions');
        }
    } else if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// Initialize on app ready
document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
    requestNotificationPermission();
});

// Add some cute interactions
document.querySelector('.timer-face').addEventListener('click', () => {
    if (!timer.isRunning) {
        const cuteMessages = ['(◕‿◕)', '♥‿♥', '(｡♥‿♥｡)', '(✿◠‿◠)', '(◍•ᴗ•◍)'];
        timerFace.textContent = cuteMessages[Math.floor(Math.random() * cuteMessages.length)];
        triggerHaptic('light');
        setTimeout(() => {
            timerFace.textContent = faces.ready;
        }, 2000);
    }
});

// Handle app background/foreground for mobile
if (App) {
    App.addListener('appStateChange', ({ isActive }) => {
        if (!isActive && timer.isRunning) {
            // App went to background, could schedule a notification for when timer ends
            const remainingSeconds = timer.minutes * 60 + timer.seconds;
            // Schedule notification logic here if needed
        }
    });
}

// Prevent accidental back button exit on Android
if (App) {
    App.addListener('backButton', () => {
        if (timer.isRunning) {
            // Don't exit if timer is running
            return;
        }
    });
}

// Make functions globally accessible for Electron
window.startTimer = startTimer;
window.pauseTimer = pauseTimer;
window.resetTimer = resetTimer;
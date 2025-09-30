class CutePomodoroTimer {
    constructor() {
        this.workTime = 25;
        this.breakTime = 5;
        this.currentTime = this.workTime * 60;
        this.isRunning = false;
        this.isWorkTime = true;
        this.sessionsCompleted = 0;
        this.totalTime = 0;
        this.timer = null;
        
        this.initializeElements();
        this.setupEventListeners();
        this.updateDisplay();
        this.updateMotivationalMessage();
    }
    
    initializeElements() {
        this.timeElement = document.getElementById('time');
        this.modeElement = document.getElementById('mode');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.workTimeInput = document.getElementById('workTime');
        this.breakTimeInput = document.getElementById('breakTime');
        this.sessionsElement = document.getElementById('sessionsCompleted');
        this.totalTimeElement = document.getElementById('totalTime');
        this.messagesElement = document.getElementById('messages');
        this.progressCircle = document.querySelector('.progress-ring-circle');
    }
    
    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startTimer());
        this.pauseBtn.addEventListener('click', () => this.pauseTimer());
        this.resetBtn.addEventListener('click', () => this.resetTimer());
        
        this.workTimeInput.addEventListener('change', (e) => {
            this.workTime = parseInt(e.target.value);
            if (!this.isRunning && this.isWorkTime) {
                this.currentTime = this.workTime * 60;
                this.updateDisplay();
            }
        });
        
        this.breakTimeInput.addEventListener('change', (e) => {
            this.breakTime = parseInt(e.target.value);
            if (!this.isRunning && !this.isWorkTime) {
                this.currentTime = this.breakTime * 60;
                this.updateDisplay();
            }
        });
    }
    
    startTimer() {
        this.isRunning = true;
        this.startBtn.disabled = true;
        this.pauseBtn.disabled = false;
        
        this.timer = setInterval(() => {
            this.currentTime--;
            this.updateDisplay();
            
            if (this.currentTime <= 0) {
                this.completeSession();
            }
        }, 1000);
        
        this.updateMotivationalMessage();
    }
    
    pauseTimer() {
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        
        clearInterval(this.timer);
        this.updateMotivationalMessage();
    }
    
    resetTimer() {
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        
        clearInterval(this.timer);
        this.currentTime = this.isWorkTime ? this.workTime * 60 : this.breakTime * 60;
        this.updateDisplay();
        this.updateMotivationalMessage();
    }
    
    completeSession() {
        clearInterval(this.timer);
        this.isRunning = false;
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        
        if (this.isWorkTime) {
            this.sessionsCompleted++;
            this.totalTime += this.workTime;
            this.showNotification('Work session complete! Time for a break! 🎉', 'success');
            this.playSound('workComplete');
        } else {
            this.showNotification('Break time is over! Ready to work? 💪', 'info');
            this.playSound('breakComplete');
        }
        
        this.isWorkTime = !this.isWorkTime;
        this.currentTime = this.isWorkTime ? this.workTime * 60 : this.breakTime * 60;
        
        this.updateDisplay();
        this.updateStats();
        this.updateMotivationalMessage();
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.currentTime / 60);
        const seconds = this.currentTime % 60;
        const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        this.timeElement.textContent = timeString;
        this.modeElement.textContent = this.isWorkTime ? 'Work Time! 💪' : 'Break Time! ☕';
        
        // Update progress circle
        const totalTime = this.isWorkTime ? this.workTime * 60 : this.breakTime * 60;
        const progress = ((totalTime - this.currentTime) / totalTime) * 879.6;
        this.progressCircle.style.strokeDashoffset = 879.6 - progress;
        
        // Change colors based on mode
        const timerCircle = document.querySelector('.timer-circle');
        if (this.isWorkTime) {
            timerCircle.style.background = 'linear-gradient(135deg, #ffeaa7, #fab1a0)';
        } else {
            timerCircle.style.background = 'linear-gradient(135deg, #a8e6cf, #88d8a3)';
        }
    }
    
    updateStats() {
        this.sessionsElement.textContent = this.sessionsCompleted;
        this.totalTimeElement.textContent = `${this.totalTime} min`;
    }
    
    updateMotivationalMessage() {
        const messages = {
            work: [
                "You've got this! Stay focused! 🌟",
                "One session at a time! 💪",
                "Your future self will thank you! ✨",
                "Focus mode activated! 🚀",
                "Let's make today count! 💖"
            ],
            break: [
                "Great job! Time to recharge! ☕",
                "You deserve this break! 🌸",
                "Relax and breathe! 💕",
                "Take care of yourself! 💗",
                "You're doing amazing! 🌺"
            ],
            paused: [
                "Ready to continue? 💪",
                "You can do this! ✨",
                "Let's get back to it! 🚀",
                "Stay motivated! 💖",
                "One step at a time! 🌟"
            ]
        };
        
        let messageType = 'paused';
        if (this.isRunning) {
            messageType = this.isWorkTime ? 'work' : 'break';
        }
        
        const randomMessage = messages[messageType][Math.floor(Math.random() * messages[messageType].length)];
        this.messagesElement.innerHTML = `<p>${randomMessage}</p>`;
    }
    
    showNotification(message, type = 'info') {
        // Create a cute notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-emoji">${type === 'success' ? '🎉' : '💪'}</span>
                <span class="notification-text">${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #00b894, #00cec9)' : 'linear-gradient(135deg, #74b9ff, #0984e3)'};
            color: white;
            padding: 15px 20px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 1000;
            font-family: 'Comfortaa', cursive;
            font-weight: 600;
            animation: slideIn 0.5s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease-in';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 4000);
    }
    
    playSound(type) {
        // Create audio context for cute sounds
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        if (type === 'workComplete') {
            // Play a cheerful melody
            this.playMelody(audioContext, [523, 659, 784, 1047]); // C-E-G-C
        } else if (type === 'breakComplete') {
            // Play a gentle melody
            this.playMelody(audioContext, [392, 523, 659, 523]); // G-C-E-C
        }
    }
    
    playMelody(audioContext, frequencies) {
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
            }, index * 150);
        });
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification-emoji {
        font-size: 1.2rem;
    }
    
    .notification-text {
        font-size: 0.9rem;
    }
`;
document.head.appendChild(style);

// Initialize the timer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new CutePomodoroTimer();
});

// Add some extra cute interactions
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        // Create a cute ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = e.target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        
        e.target.style.position = 'relative';
        e.target.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
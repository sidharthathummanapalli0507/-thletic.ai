// Main Application Logic
class AthleteApp {
    constructor() {
        this.currentUser = null;
        this.currentUserType = null;
        this.isOffline = !navigator.onLine;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupOfflineDetection();
        this.loadUserData();
        this.showLoadingScreen();
        
        // Simulate loading time
        setTimeout(() => {
            this.hideLoadingScreen();
            this.showAuthScreen();
        }, 2000);
    }

    setupEventListeners() {
        // Authentication
        document.getElementById('login-btn').addEventListener('click', () => this.handleLogin());
        document.getElementById('face-recognition-btn').addEventListener('click', () => this.handleFaceRecognition());
        
        // User type selection
        document.querySelectorAll('.user-type-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectUserType(e.target.dataset.type));
        });
        
        // Navigation
        document.getElementById('logout-btn').addEventListener('click', () => this.logout());
        
        // Dashboard actions
        document.getElementById('log-training-btn').addEventListener('click', () => this.showTrainingLog());
        document.getElementById('nutrition-plan-btn').addEventListener('click', () => this.showNutritionPlan());
        document.getElementById('recovery-stats-btn').addEventListener('click', () => this.showRecoveryStats());
        document.getElementById('message-coach-btn').addEventListener('click', () => this.showMessaging());
        
        // Training options
        document.getElementById('manual-entry-btn').addEventListener('click', () => this.showManualEntry());
        document.getElementById('wearable-sync-btn').addEventListener('click', () => this.showWearableSync());
        document.getElementById('ai-strength-test-btn').addEventListener('click', () => this.showAITesting());
        
        // Back buttons
        document.getElementById('back-to-dashboard').addEventListener('click', () => this.showDashboard());
        document.getElementById('back-to-dashboard-nutrition').addEventListener('click', () => this.showDashboard());
        document.getElementById('back-to-dashboard-recovery').addEventListener('click', () => this.showDashboard());
        document.getElementById('back-to-dashboard-messaging').addEventListener('click', () => this.showDashboard());
        
        // Training form
        document.getElementById('training-form').addEventListener('submit', (e) => this.handleTrainingSubmit(e));
        
        // Messaging
        document.getElementById('send-message-btn').addEventListener('click', () => this.sendMessage());
        document.getElementById('attach-media-btn').addEventListener('click', () => this.attachMedia());
        
        // AI Testing
        document.getElementById('start-ai-test').addEventListener('click', () => this.startAITest());
        document.getElementById('stop-ai-test').addEventListener('click', () => this.stopAITest());
    }

    setupOfflineDetection() {
        window.addEventListener('online', () => {
            this.isOffline = false;
            this.hideOfflineIndicator();
        });
        
        window.addEventListener('offline', () => {
            this.isOffline = true;
            this.showOfflineIndicator();
        });
        
        if (this.isOffline) {
            this.showOfflineIndicator();
        }
    }

    showLoadingScreen() {
        document.getElementById('loading-screen').classList.remove('hidden');
    }

    hideLoadingScreen() {
        document.getElementById('loading-screen').classList.add('hidden');
    }

    showAuthScreen() {
        this.hideAllScreens();
        document.getElementById('auth-screen').classList.remove('hidden');
    }

    showUserTypeScreen() {
        this.hideAllScreens();
        document.getElementById('user-type-screen').classList.remove('hidden');
    }

    showMainApp() {
        this.hideAllScreens();
        document.getElementById('main-app').classList.remove('hidden');
        this.updateUserDisplay();
    }

    showDashboard() {
        this.hideAllScreens();
        document.getElementById('main-app').classList.remove('hidden');
        document.getElementById('athlete-dashboard').classList.remove('hidden');
        this.updateDashboardStats();
    }

    showTrainingLog() {
        this.hideAllScreens();
        document.getElementById('main-app').classList.remove('hidden');
        document.getElementById('training-log-screen').classList.remove('hidden');
    }

    showNutritionPlan() {
        this.hideAllScreens();
        document.getElementById('main-app').classList.remove('hidden');
        document.getElementById('nutrition-screen').classList.remove('hidden');
    }

    showRecoveryStats() {
        this.hideAllScreens();
        document.getElementById('main-app').classList.remove('hidden');
        document.getElementById('recovery-screen').classList.remove('hidden');
    }

    showMessaging() {
        this.hideAllScreens();
        document.getElementById('main-app').classList.remove('hidden');
        document.getElementById('messaging-screen').classList.remove('hidden');
    }

    showManualEntry() {
        document.getElementById('ai-testing-interface').classList.add('hidden');
        document.getElementById('manual-entry-form').classList.remove('hidden');
    }

    showWearableSync() {
        document.getElementById('ai-testing-interface').classList.add('hidden');
        document.getElementById('manual-entry-form').classList.add('hidden');
        this.simulateWearableSync();
    }

    showAITesting() {
        document.getElementById('manual-entry-form').classList.add('hidden');
        document.getElementById('ai-testing-interface').classList.remove('hidden');
    }

    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.add('hidden');
        });
    }

    showOfflineIndicator() {
        document.getElementById('offline-indicator').classList.remove('hidden');
    }

    hideOfflineIndicator() {
        document.getElementById('offline-indicator').classList.add('hidden');
    }

    async handleLogin() {
        const loginId = document.getElementById('login-id').value;
        const password = document.getElementById('password').value;
        
        if (!loginId || !password) {
            alert('Please enter both login ID and password');
            return;
        }
        
        // Simulate authentication
        const isValid = await this.authenticateUser(loginId, password);
        
        if (isValid) {
            this.currentUser = loginId;
            this.saveUserData();
            this.showUserTypeScreen();
        } else {
            alert('Invalid credentials. Please try again.');
        }
    }

    async authenticateUser(loginId, password) {
        // Simulate authentication delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Simple validation - in real app, this would check against stored credentials
        const validUsers = ['athlete1', 'coach1', 'admin1'];
        return validUsers.includes(loginId) && password.length >= 6;
    }

    async handleFaceRecognition() {
        const statusDiv = document.getElementById('face-recognition-status');
        const btn = document.getElementById('face-recognition-btn');
        
        btn.disabled = true;
        btn.innerHTML = '<span class="camera-icon">📷</span> Scanning...';
        
        try {
            // Simulate face recognition process
            await new Promise(resolve => setTimeout(resolve, 3000));
            
            // Simulate successful recognition
            statusDiv.classList.remove('hidden');
            statusDiv.classList.add('success');
            statusDiv.textContent = '✅ Face recognized successfully!';
            
            // Auto-fill login form
            document.getElementById('login-id').value = 'athlete1';
            document.getElementById('password').value = 'password123';
            
        } catch (error) {
            statusDiv.classList.remove('hidden');
            statusDiv.classList.add('error');
            statusDiv.textContent = '❌ Face recognition failed. Please try again.';
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<span class="camera-icon">📷</span> Face Recognition';
        }
    }

    selectUserType(userType) {
        this.currentUserType = userType;
        this.saveUserData();
        this.showMainApp();
        
        if (userType === 'athlete') {
            this.showDashboard();
        } else {
            // For coach and admin, show appropriate interfaces
            this.showMainApp();
        }
    }

    updateUserDisplay() {
        const userDisplay = document.getElementById('current-user');
        if (userDisplay) {
            userDisplay.textContent = this.currentUserType ? 
                this.currentUserType.charAt(0).toUpperCase() + this.currentUserType.slice(1) : 'User';
        }
    }

    updateDashboardStats() {
        // Simulate dynamic stats
        const stats = this.getRandomStats();
        document.getElementById('strength-score').textContent = stats.strength;
        document.getElementById('training-count').textContent = stats.training;
        document.getElementById('recovery-level').textContent = stats.recovery;
    }

    getRandomStats() {
        return {
            strength: Math.floor(Math.random() * 20) + 80,
            training: Math.floor(Math.random() * 10) + 8,
            recovery: ['Excellent', 'Good', 'Fair'][Math.floor(Math.random() * 3)]
        };
    }

    handleTrainingSubmit(e) {
        e.preventDefault();
        
        const formData = {
            exercise: document.getElementById('exercise-type').value,
            weight: document.getElementById('weight').value,
            reps: document.getElementById('reps').value,
            sets: document.getElementById('sets').value,
            timestamp: new Date().toISOString()
        };
        
        this.saveTrainingData(formData);
        alert('Training data saved successfully!');
        this.showDashboard();
    }

    saveTrainingData(data) {
        const trainingData = this.getStoredData('trainingData') || [];
        trainingData.push(data);
        this.setStoredData('trainingData', trainingData);
    }

    simulateWearableSync() {
        const btn = document.getElementById('wearable-sync-btn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<span class="option-icon">⌚</span> Syncing...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = '<span class="option-icon">✅</span> Sync Complete';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
                alert('Wearable data synced successfully!');
                this.showDashboard();
            }, 2000);
        }, 3000);
    }

    startAITest() {
        const startBtn = document.getElementById('start-ai-test');
        const stopBtn = document.getElementById('stop-ai-test');
        const instructionText = document.getElementById('ai-instruction-text');
        
        startBtn.disabled = true;
        stopBtn.disabled = false;
        
        // Simulate AI testing process
        let step = 0;
        const instructions = [
            'Stand in the center of the frame',
            'Raise your arms to shoulder height',
            'Hold the position for 3 seconds',
            'Lower your arms slowly',
            'Analysis complete!'
        ];
        
        const instructionInterval = setInterval(() => {
            if (step < instructions.length) {
                instructionText.textContent = instructions[step];
                step++;
            } else {
                clearInterval(instructionInterval);
                this.completeAITest();
            }
        }, 2000);
        
        this.currentTestInterval = instructionInterval;
    }

    stopAITest() {
        if (this.currentTestInterval) {
            clearInterval(this.currentTestInterval);
        }
        
        document.getElementById('start-ai-test').disabled = false;
        document.getElementById('stop-ai-test').disabled = true;
        document.getElementById('ai-instruction-text').textContent = 'Test stopped. Ready for new test.';
    }

    completeAITest() {
        document.getElementById('start-ai-test').disabled = false;
        document.getElementById('stop-ai-test').disabled = true;
        document.getElementById('ai-results').classList.remove('hidden');
        
        // Simulate AI analysis results
        const results = this.generateAIResults();
        document.getElementById('form-score').textContent = results.formScore + '%';
        document.getElementById('power-output').textContent = results.powerOutput;
        document.getElementById('recommendations').textContent = results.recommendations;
        
        // Save AI test results
        this.saveAITestResults(results);
    }

    generateAIResults() {
        const formScores = [85, 92, 88, 95, 90];
        const powerLevels = ['High', 'Medium', 'Low'];
        const recommendations = [
            'Excellent form! Maintain current technique.',
            'Good technique with room for improvement in core stability.',
            'Focus on proper breathing during the exercise.',
            'Consider reducing weight to improve form.',
            'Outstanding performance! Ready for increased intensity.'
        ];
        
        return {
            formScore: formScores[Math.floor(Math.random() * formScores.length)],
            powerOutput: powerLevels[Math.floor(Math.random() * powerLevels.length)],
            recommendations: recommendations[Math.floor(Math.random() * recommendations.length)]
        };
    }

    saveAITestResults(results) {
        const aiResults = this.getStoredData('aiResults') || [];
        aiResults.push({
            ...results,
            timestamp: new Date().toISOString()
        });
        this.setStoredData('aiResults', aiResults);
    }

    sendMessage() {
        const messageInput = document.getElementById('message-input');
        const message = messageInput.value.trim();
        
        if (!message) {
            alert('Please enter a message');
            return;
        }
        
        // Add message to history
        this.addMessageToHistory(message, 'sent');
        messageInput.value = '';
        
        // Simulate coach response
        setTimeout(() => {
            const responses = [
                'Great work on your training today!',
                'Your form is improving significantly.',
                'Keep up the excellent progress!',
                'Consider focusing on recovery this week.',
                'Your dedication is paying off!'
            ];
            const response = responses[Math.floor(Math.random() * responses.length)];
            this.addMessageToHistory(response, 'received');
        }, 2000);
    }

    addMessageToHistory(message, type) {
        const messageHistory = document.querySelector('.message-history');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${message}</p>
                <span class="message-time">${timeString}</span>
            </div>
        `;
        
        messageHistory.appendChild(messageDiv);
        messageHistory.scrollTop = messageHistory.scrollHeight;
    }

    attachMedia() {
        // Simulate media attachment
        alert('Media attachment feature would open file picker in a real implementation');
    }

    logout() {
        this.currentUser = null;
        this.currentUserType = null;
        this.clearUserData();
        this.showAuthScreen();
    }

    // Data persistence methods
    saveUserData() {
        const userData = {
            user: this.currentUser,
            userType: this.currentUserType,
            timestamp: new Date().toISOString()
        };
        this.setStoredData('userData', userData);
    }

    loadUserData() {
        const userData = this.getStoredData('userData');
        if (userData && userData.user) {
            this.currentUser = userData.user;
            this.currentUserType = userData.userType;
        }
    }

    clearUserData() {
        localStorage.removeItem('athleteApp_userData');
    }

    getStoredData(key) {
        try {
            const data = localStorage.getItem(`athleteApp_${key}`);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading data:', error);
            return null;
        }
    }

    setStoredData(key, data) {
        try {
            localStorage.setItem(`athleteApp_${key}`, JSON.stringify(data));
        } catch (error) {
            console.error('Error saving data:', error);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.athleteApp = new AthleteApp();
});

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

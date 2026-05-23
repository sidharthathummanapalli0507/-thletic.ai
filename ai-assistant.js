// AI Assistant for Strength Testing
class AIStrengthAssistant {
    constructor() {
        this.isActive = false;
        this.video = null;
        this.canvas = null;
        this.ctx = null;
        this.stream = null;
        this.poseDetector = null;
        this.analysisResults = null;
        this.init();
    }

    init() {
        this.video = document.getElementById('camera-feed');
        this.canvas = document.getElementById('analysis-canvas');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
        }
        this.setupPoseDetection();
    }

    async setupPoseDetection() {
        // Simulate pose detection setup
        // In a real implementation, this would use TensorFlow.js or similar
        console.log('AI Assistant initialized for pose detection');
    }

    async startCamera() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 640 },
                    height: { ideal: 480 },
                    facingMode: 'user'
                }
            });
            
            this.video.srcObject = this.stream;
            this.video.play();
            
            // Set canvas size to match video
            this.canvas.width = this.video.videoWidth;
            this.canvas.height = this.video.videoHeight;
            
            return true;
        } catch (error) {
            console.error('Error accessing camera:', error);
            this.showCameraError();
            return false;
        }
    }

    stopCamera() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        if (this.video) {
            this.video.srcObject = null;
        }
    }

    showCameraError() {
        const instructionText = document.getElementById('ai-instruction-text');
        if (instructionText) {
            instructionText.textContent = 'Camera access denied. Please allow camera access to use AI testing.';
        }
    }

    async startAnalysis() {
        if (!this.video || !this.canvas) return;
        
        this.isActive = true;
        this.analyzeFrame();
    }

    stopAnalysis() {
        this.isActive = false;
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    analyzeFrame() {
        if (!this.isActive || !this.video || !this.canvas) return;
        
        // Clear previous drawings
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Simulate pose detection and analysis
        this.simulatePoseDetection();
        
        // Continue analysis loop
        requestAnimationFrame(() => this.analyzeFrame());
    }

    simulatePoseDetection() {
        // Simulate pose keypoints detection
        const keypoints = this.generateSimulatedKeypoints();
        this.drawPoseSkeleton(keypoints);
        this.analyzePose(keypoints);
    }

    generateSimulatedKeypoints() {
        // Simulate 17 keypoints for pose detection
        const keypoints = [];
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        // Add some random variation to simulate real movement
        const variation = 20;
        
        keypoints.push(
            { x: centerX + (Math.random() - 0.5) * variation, y: centerY - 100, confidence: 0.9 }, // nose
            { x: centerX - 20 + (Math.random() - 0.5) * variation, y: centerY - 80, confidence: 0.8 }, // left eye
            { x: centerX + 20 + (Math.random() - 0.5) * variation, y: centerY - 80, confidence: 0.8 }, // right eye
            { x: centerX - 40 + (Math.random() - 0.5) * variation, y: centerY - 60, confidence: 0.7 }, // left ear
            { x: centerX + 40 + (Math.random() - 0.5) * variation, y: centerY - 60, confidence: 0.7 }, // right ear
            { x: centerX - 30 + (Math.random() - 0.5) * variation, y: centerY - 20, confidence: 0.9 }, // left shoulder
            { x: centerX + 30 + (Math.random() - 0.5) * variation, y: centerY - 20, confidence: 0.9 }, // right shoulder
            { x: centerX - 40 + (Math.random() - 0.5) * variation, y: centerY + 20, confidence: 0.8 }, // left elbow
            { x: centerX + 40 + (Math.random() - 0.5) * variation, y: centerY + 20, confidence: 0.8 }, // right elbow
            { x: centerX - 50 + (Math.random() - 0.5) * variation, y: centerY + 60, confidence: 0.7 }, // left wrist
            { x: centerX + 50 + (Math.random() - 0.5) * variation, y: centerY + 60, confidence: 0.7 }, // right wrist
            { x: centerX - 20 + (Math.random() - 0.5) * variation, y: centerY + 40, confidence: 0.9 }, // left hip
            { x: centerX + 20 + (Math.random() - 0.5) * variation, y: centerY + 40, confidence: 0.9 }, // right hip
            { x: centerX - 30 + (Math.random() - 0.5) * variation, y: centerY + 80, confidence: 0.8 }, // left knee
            { x: centerX + 30 + (Math.random() - 0.5) * variation, y: centerY + 80, confidence: 0.8 }, // right knee
            { x: centerX - 40 + (Math.random() - 0.5) * variation, y: centerY + 120, confidence: 0.7 }, // left ankle
            { x: centerX + 40 + (Math.random() - 0.5) * variation, y: centerY + 120, confidence: 0.7 }  // right ankle
        );
        
        return keypoints;
    }

    drawPoseSkeleton(keypoints) {
        if (!this.ctx) return;
        
        // Draw keypoints
        this.ctx.fillStyle = '#00ff00';
        keypoints.forEach(point => {
            if (point.confidence > 0.5) {
                this.ctx.beginPath();
                this.ctx.arc(point.x, point.y, 4, 0, 2 * Math.PI);
                this.ctx.fill();
            }
        });
        
        // Draw skeleton connections
        this.ctx.strokeStyle = '#00ff00';
        this.ctx.lineWidth = 2;
        
        const connections = [
            [0, 1], [0, 2], [1, 3], [2, 4], // head
            [5, 6], [5, 7], [6, 8], [7, 9], [8, 10], // arms
            [5, 11], [6, 12], [11, 12], // torso
            [11, 13], [12, 14], [13, 15], [14, 16] // legs
        ];
        
        connections.forEach(([start, end]) => {
            if (keypoints[start] && keypoints[end] && 
                keypoints[start].confidence > 0.5 && keypoints[end].confidence > 0.5) {
                this.ctx.beginPath();
                this.ctx.moveTo(keypoints[start].x, keypoints[start].y);
                this.ctx.lineTo(keypoints[end].x, keypoints[end].y);
                this.ctx.stroke();
            }
        });
    }

    analyzePose(keypoints) {
        // Analyze pose for strength testing
        const analysis = {
            posture: this.analyzePosture(keypoints),
            symmetry: this.analyzeSymmetry(keypoints),
            stability: this.analyzeStability(keypoints),
            rangeOfMotion: this.analyzeRangeOfMotion(keypoints)
        };
        
        this.analysisResults = analysis;
        this.updateInstructions(analysis);
    }

    analyzePosture(keypoints) {
        // Analyze overall posture
        const nose = keypoints[0];
        const leftShoulder = keypoints[5];
        const rightShoulder = keypoints[6];
        const leftHip = keypoints[11];
        const rightHip = keypoints[12];
        
        if (!nose || !leftShoulder || !rightShoulder || !leftHip || !rightHip) {
            return { score: 0, feedback: 'Insufficient pose data' };
        }
        
        // Check shoulder alignment
        const shoulderAlignment = Math.abs(leftShoulder.y - rightShoulder.y);
        const hipAlignment = Math.abs(leftHip.y - rightHip.y);
        
        let score = 100;
        let feedback = 'Good posture';
        
        if (shoulderAlignment > 20) {
            score -= 20;
            feedback = 'Shoulders not level';
        }
        
        if (hipAlignment > 20) {
            score -= 20;
            feedback = 'Hips not level';
        }
        
        return { score: Math.max(0, score), feedback };
    }

    analyzeSymmetry(keypoints) {
        // Analyze left-right symmetry
        const leftShoulder = keypoints[5];
        const rightShoulder = keypoints[6];
        const leftHip = keypoints[11];
        const rightHip = keypoints[12];
        
        if (!leftShoulder || !rightShoulder || !leftHip || !rightHip) {
            return { score: 0, feedback: 'Insufficient data for symmetry analysis' };
        }
        
        const shoulderDistance = Math.abs(leftShoulder.x - rightShoulder.x);
        const hipDistance = Math.abs(leftHip.x - rightHip.x);
        
        const symmetry = Math.abs(shoulderDistance - hipDistance);
        const score = Math.max(0, 100 - symmetry);
        
        return {
            score,
            feedback: score > 80 ? 'Good symmetry' : 'Asymmetry detected'
        };
    }

    analyzeStability(keypoints) {
        // Analyze stability based on keypoint movement
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        
        const nose = keypoints[0];
        if (!nose) return { score: 0, feedback: 'No stability data' };
        
        const distanceFromCenter = Math.sqrt(
            Math.pow(nose.x - centerX, 2) + Math.pow(nose.y - centerY, 2)
        );
        
        const stability = Math.max(0, 100 - distanceFromCenter / 2);
        
        return {
            score: stability,
            feedback: stability > 70 ? 'Stable position' : 'Movement detected'
        };
    }

    analyzeRangeOfMotion(keypoints) {
        // Analyze range of motion for arms
        const leftShoulder = keypoints[5];
        const leftElbow = keypoints[7];
        const leftWrist = keypoints[9];
        const rightShoulder = keypoints[6];
        const rightElbow = keypoints[8];
        const rightWrist = keypoints[10];
        
        if (!leftShoulder || !leftElbow || !leftWrist || 
            !rightShoulder || !rightElbow || !rightWrist) {
            return { score: 0, feedback: 'Insufficient arm data' };
        }
        
        // Calculate arm angles
        const leftAngle = this.calculateAngle(leftShoulder, leftElbow, leftWrist);
        const rightAngle = this.calculateAngle(rightShoulder, rightElbow, rightWrist);
        
        const avgAngle = (leftAngle + rightAngle) / 2;
        const score = Math.min(100, avgAngle * 2); // Convert angle to score
        
        return {
            score,
            feedback: `Average arm angle: ${avgAngle.toFixed(1)}°`
        };
    }

    calculateAngle(p1, p2, p3) {
        const a = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
        const b = Math.sqrt(Math.pow(p3.x - p2.x, 2) + Math.pow(p3.y - p2.y, 2));
        const c = Math.sqrt(Math.pow(p3.x - p1.x, 2) + Math.pow(p3.y - p1.y, 2));
        
        const angle = Math.acos((a * a + b * b - c * c) / (2 * a * b));
        return (angle * 180) / Math.PI;
    }

    updateInstructions(analysis) {
        const instructionText = document.getElementById('ai-instruction-text');
        if (!instructionText) return;
        
        // Provide real-time feedback based on analysis
        if (analysis.posture.score < 70) {
            instructionText.textContent = analysis.posture.feedback;
        } else if (analysis.symmetry.score < 70) {
            instructionText.textContent = analysis.symmetry.feedback;
        } else if (analysis.stability.score < 70) {
            instructionText.textContent = analysis.stability.feedback;
        } else {
            instructionText.textContent = 'Excellent form! Hold position.';
        }
    }

    getAnalysisResults() {
        return this.analysisResults;
    }

    generateStrengthReport() {
        if (!this.analysisResults) {
            return {
                overallScore: 0,
                recommendations: ['No analysis data available'],
                areas: {
                    posture: 0,
                    symmetry: 0,
                    stability: 0,
                    rangeOfMotion: 0
                }
            };
        }
        
        const { posture, symmetry, stability, rangeOfMotion } = this.analysisResults;
        
        const overallScore = Math.round(
            (posture.score + symmetry.score + stability.score + rangeOfMotion.score) / 4
        );
        
        const recommendations = this.generateRecommendations(this.analysisResults);
        
        return {
            overallScore,
            recommendations,
            areas: {
                posture: posture.score,
                symmetry: symmetry.score,
                stability: stability.score,
                rangeOfMotion: rangeOfMotion.score
            },
            details: this.analysisResults
        };
    }

    generateRecommendations(analysis) {
        const recommendations = [];
        
        if (analysis.posture.score < 80) {
            recommendations.push('Focus on maintaining proper posture during exercises');
        }
        
        if (analysis.symmetry.score < 80) {
            recommendations.push('Work on improving left-right symmetry in your movements');
        }
        
        if (analysis.stability.score < 80) {
            recommendations.push('Practice stability exercises to improve balance');
        }
        
        if (analysis.rangeOfMotion.score < 80) {
            recommendations.push('Incorporate flexibility training to improve range of motion');
        }
        
        if (recommendations.length === 0) {
            recommendations.push('Excellent form! Continue with your current training approach.');
        }
        
        return recommendations;
    }
}

// Audio Assistant for Voice Guidance
class AudioAssistant {
    constructor() {
        this.synthesis = window.speechSynthesis;
        this.isEnabled = true;
        this.voice = null;
        this.init();
    }

    init() {
        // Get available voices
        this.loadVoices();
        
        // Some browsers load voices asynchronously
        if (this.synthesis.onvoiceschanged !== undefined) {
            this.synthesis.onvoiceschanged = () => this.loadVoices();
        }
    }

    loadVoices() {
        const voices = this.synthesis.getVoices();
        // Prefer English voices
        this.voice = voices.find(voice => 
            voice.lang.startsWith('en') && voice.name.includes('Female')
        ) || voices.find(voice => voice.lang.startsWith('en')) || voices[0];
    }

    speak(text, priority = 'normal') {
        if (!this.isEnabled || !this.synthesis) return;
        
        // Cancel any ongoing speech
        this.synthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = this.voice;
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 0.8;
        
        this.synthesis.speak(utterance);
    }

    speakInstruction(instruction) {
        this.speak(instruction, 'high');
    }

    speakFeedback(feedback) {
        this.speak(feedback, 'normal');
    }

    speakResults(results) {
        const text = `Analysis complete. Your overall score is ${results.overallScore} percent. ${results.recommendations[0]}`;
        this.speak(text, 'normal');
    }

    enable() {
        this.isEnabled = true;
    }

    disable() {
        this.isEnabled = false;
        this.synthesis.cancel();
    }
}

// Initialize AI components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.aiAssistant = new AIStrengthAssistant();
    window.audioAssistant = new AudioAssistant();
});

// Face Recognition Module
class FaceRecognition {
    constructor() {
        this.isInitialized = false;
        this.faceDetector = null;
        this.video = null;
        this.canvas = null;
        this.ctx = null;
        this.stream = null;
        this.knownFaces = new Map();
        this.init();
    }

    init() {
        this.loadKnownFaces();
        this.setupFaceDetection();
    }

    async setupFaceDetection() {
        // Simulate face detection setup
        // In a real implementation, this would use TensorFlow.js Face Detection API
        console.log('Face Recognition initialized');
        this.isInitialized = true;
    }

    loadKnownFaces() {
        // Load stored face data from localStorage
        try {
            const storedFaces = localStorage.getItem('athleteApp_knownFaces');
            if (storedFaces) {
                const faces = JSON.parse(storedFaces);
                this.knownFaces = new Map(faces);
            }
        } catch (error) {
            console.error('Error loading known faces:', error);
        }
    }

    saveKnownFaces() {
        try {
            const facesArray = Array.from(this.knownFaces.entries());
            localStorage.setItem('athleteApp_knownFaces', JSON.stringify(facesArray));
        } catch (error) {
            console.error('Error saving known faces:', error);
        }
    }

    async startFaceRecognition() {
        try {
            // Request camera access
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 640 },
                    height: { ideal: 480 },
                    facingMode: 'user'
                }
            });

            // Create video element if it doesn't exist
            if (!this.video) {
                this.video = document.createElement('video');
                this.video.style.display = 'none';
                document.body.appendChild(this.video);
            }

            // Create canvas for face detection
            if (!this.canvas) {
                this.canvas = document.createElement('canvas');
                this.canvas.style.display = 'none';
                document.body.appendChild(this.canvas);
                this.ctx = this.canvas.getContext('2d');
            }

            this.video.srcObject = this.stream;
            this.video.play();

            return true;
        } catch (error) {
            console.error('Error accessing camera for face recognition:', error);
            return false;
        }
    }

    stopFaceRecognition() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        if (this.video) {
            this.video.srcObject = null;
        }
    }

    async captureAndAnalyzeFace() {
        if (!this.video || !this.canvas || !this.ctx) {
            throw new Error('Camera not initialized');
        }

        // Set canvas size to match video
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;

        // Draw current video frame to canvas
        this.ctx.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);

        // Simulate face detection
        const faceData = await this.detectFaces();
        
        if (faceData.length === 0) {
            throw new Error('No face detected');
        }

        // Get the largest face (most likely the user)
        const primaryFace = faceData.reduce((largest, current) => 
            current.area > largest.area ? current : largest
        );

        return primaryFace;
    }

    async detectFaces() {
        // Simulate face detection
        // In a real implementation, this would use TensorFlow.js or similar
        await new Promise(resolve => setTimeout(resolve, 500));

        // Simulate finding a face in the center of the frame
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const faceSize = 150;

        return [{
            x: centerX - faceSize / 2,
            y: centerY - faceSize / 2,
            width: faceSize,
            height: faceSize,
            area: faceSize * faceSize,
            confidence: 0.95,
            landmarks: this.generateSimulatedLandmarks(centerX, centerY)
        }];
    }

    generateSimulatedLandmarks(centerX, centerY) {
        // Generate 68 facial landmarks (standard for face recognition)
        const landmarks = [];
        const scale = 50;

        // Face outline (17 points)
        for (let i = 0; i < 17; i++) {
            const angle = (i / 16) * Math.PI;
            landmarks.push({
                x: centerX + Math.cos(angle) * scale,
                y: centerY + Math.sin(angle) * scale * 0.7
            });
        }

        // Eyebrows (10 points each)
        for (let i = 0; i < 10; i++) {
            landmarks.push({
                x: centerX - 20 + (i / 9) * 40,
                y: centerY - 30
            });
        }

        // Eyes (8 points each)
        for (let i = 0; i < 8; i++) {
            const angle = (i / 7) * 2 * Math.PI;
            landmarks.push({
                x: centerX - 15 + Math.cos(angle) * 8,
                y: centerY - 20 + Math.sin(angle) * 5
            });
        }

        // Nose (9 points)
        for (let i = 0; i < 9; i++) {
            landmarks.push({
                x: centerX + (i - 4) * 3,
                y: centerY - 10 + i * 2
            });
        }

        // Mouth (20 points)
        for (let i = 0; i < 20; i++) {
            const angle = (i / 19) * 2 * Math.PI;
            landmarks.push({
                x: centerX + Math.cos(angle) * 15,
                y: centerY + 10 + Math.sin(angle) * 8
            });
        }

        return landmarks;
    }

    extractFaceFeatures(faceData) {
        // Extract facial features for recognition
        const features = {
            faceWidth: faceData.width,
            faceHeight: faceData.height,
            aspectRatio: faceData.width / faceData.height,
            landmarks: faceData.landmarks,
            // Calculate additional features
            eyeDistance: this.calculateDistance(faceData.landmarks[36], faceData.landmarks[45]), // Left and right eye corners
            noseWidth: this.calculateDistance(faceData.landmarks[31], faceData.landmarks[35]),
            mouthWidth: this.calculateDistance(faceData.landmarks[48], faceData.landmarks[54]),
            // Add more feature calculations as needed
        };

        return features;
    }

    calculateDistance(point1, point2) {
        return Math.sqrt(
            Math.pow(point2.x - point1.x, 2) + Math.pow(point2.y - point1.y, 2)
        );
    }

    async recognizeFace(faceFeatures) {
        // Compare face features with known faces
        let bestMatch = null;
        let bestScore = 0;
        const threshold = 0.7; // Minimum similarity threshold

        for (const [userId, knownFeatures] of this.knownFaces) {
            const similarity = this.calculateSimilarity(faceFeatures, knownFeatures);
            
            if (similarity > bestScore && similarity > threshold) {
                bestScore = similarity;
                bestMatch = userId;
            }
        }

        return {
            recognized: bestMatch !== null,
            userId: bestMatch,
            confidence: bestScore
        };
    }

    calculateSimilarity(features1, features2) {
        // Calculate similarity between two face feature sets
        let totalSimilarity = 0;
        let featureCount = 0;

        // Compare basic measurements
        const measurements = ['faceWidth', 'faceHeight', 'aspectRatio', 'eyeDistance', 'noseWidth', 'mouthWidth'];
        
        measurements.forEach(measurement => {
            if (features1[measurement] && features2[measurement]) {
                const diff = Math.abs(features1[measurement] - features2[measurement]);
                const avg = (features1[measurement] + features2[measurement]) / 2;
                const similarity = 1 - (diff / avg);
                totalSimilarity += Math.max(0, similarity);
                featureCount++;
            }
        });

        // Compare landmark positions
        if (features1.landmarks && features2.landmarks) {
            const landmarkSimilarity = this.compareLandmarks(features1.landmarks, features2.landmarks);
            totalSimilarity += landmarkSimilarity;
            featureCount++;
        }

        return featureCount > 0 ? totalSimilarity / featureCount : 0;
    }

    compareLandmarks(landmarks1, landmarks2) {
        if (landmarks1.length !== landmarks2.length) return 0;

        let totalDistance = 0;
        const maxDistance = 100; // Maximum expected distance between corresponding landmarks

        for (let i = 0; i < landmarks1.length; i++) {
            const distance = this.calculateDistance(landmarks1[i], landmarks2[i]);
            totalDistance += Math.min(distance / maxDistance, 1);
        }

        return 1 - (totalDistance / landmarks1.length);
    }

    async registerFace(userId, faceFeatures) {
        // Register a new face for a user
        this.knownFaces.set(userId, faceFeatures);
        this.saveKnownFaces();
        
        console.log(`Face registered for user: ${userId}`);
    }

    async performFaceRecognition() {
        try {
            // Start camera
            const cameraStarted = await this.startFaceRecognition();
            if (!cameraStarted) {
                throw new Error('Failed to start camera');
            }

            // Wait for video to be ready
            await new Promise(resolve => {
                this.video.onloadedmetadata = resolve;
            });

            // Capture and analyze face
            const faceData = await this.captureAndAnalyzeFace();
            const faceFeatures = this.extractFaceFeatures(faceData);
            
            // Try to recognize the face
            const recognitionResult = await this.recognizeFace(faceFeatures);
            
            // Stop camera
            this.stopFaceRecognition();
            
            return recognitionResult;
        } catch (error) {
            this.stopFaceRecognition();
            throw error;
        }
    }

    async enrollNewUser(userId) {
        try {
            // Start camera for enrollment
            const cameraStarted = await this.startFaceRecognition();
            if (!cameraStarted) {
                throw new Error('Failed to start camera');
            }

            // Wait for video to be ready
            await new Promise(resolve => {
                this.video.onloadedmetadata = resolve;
            });

            // Capture multiple face samples for better accuracy
            const samples = [];
            for (let i = 0; i < 3; i++) {
                await new Promise(resolve => setTimeout(resolve, 1000)); // Wait between captures
                const faceData = await this.captureAndAnalyzeFace();
                const faceFeatures = this.extractFaceFeatures(faceData);
                samples.push(faceFeatures);
            }

            // Average the features for better accuracy
            const averagedFeatures = this.averageFaceFeatures(samples);
            
            // Register the face
            await this.registerFace(userId, averagedFeatures);
            
            // Stop camera
            this.stopFaceRecognition();
            
            return true;
        } catch (error) {
            this.stopFaceRecognition();
            throw error;
        }
    }

    averageFaceFeatures(samples) {
        if (samples.length === 0) return null;
        if (samples.length === 1) return samples[0];

        const averaged = {};
        const measurements = ['faceWidth', 'faceHeight', 'aspectRatio', 'eyeDistance', 'noseWidth', 'mouthWidth'];
        
        // Average measurements
        measurements.forEach(measurement => {
            const values = samples.map(sample => sample[measurement]).filter(val => val !== undefined);
            if (values.length > 0) {
                averaged[measurement] = values.reduce((sum, val) => sum + val, 0) / values.length;
            }
        });

        // Average landmarks
        if (samples[0].landmarks) {
            averaged.landmarks = [];
            const landmarkCount = samples[0].landmarks.length;
            
            for (let i = 0; i < landmarkCount; i++) {
                const xValues = samples.map(sample => sample.landmarks[i].x);
                const yValues = samples.map(sample => sample.landmarks[i].y);
                
                averaged.landmarks.push({
                    x: xValues.reduce((sum, val) => sum + val, 0) / xValues.length,
                    y: yValues.reduce((sum, val) => sum + val, 0) / yValues.length
                });
            }
        }

        return averaged;
    }

    // Utility method to clear all registered faces (for testing)
    clearAllFaces() {
        this.knownFaces.clear();
        localStorage.removeItem('athleteApp_knownFaces');
        console.log('All registered faces cleared');
    }

    // Get list of registered users
    getRegisteredUsers() {
        return Array.from(this.knownFaces.keys());
    }
}

// Initialize face recognition when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.faceRecognition = new FaceRecognition();
});

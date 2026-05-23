# Athlete Strength Testing App

An offline-capable web application for athlete strength testing with AI video and audio assistance, featuring comprehensive authentication and performance tracking.

## Features

### 🔐 Authentication System
- **Login ID & Password**: Secure user authentication
- **Face Recognition**: AI-powered facial recognition for quick access
- **User Types**: Support for Athletes, Coaches, and Admins

### 🏋️ Athlete Features
- **Performance Dashboard**: Real-time strength scores and training statistics
- **AI Strength Testing**: Computer vision-based form analysis with real-time feedback
- **Training Logging**: Manual entry and wearable device synchronization
- **Nutrition Planning**: Personalized meal plans and calorie tracking
- **Recovery Statistics**: Sleep quality, heart rate variability, and muscle soreness tracking
- **Coach Communication**: Messaging system with media attachment support

### 🤖 AI Assistant
- **Video Analysis**: Real-time pose detection and form analysis
- **Audio Guidance**: Voice instructions and feedback
- **Strength Assessment**: Comprehensive scoring system with recommendations
- **Offline Processing**: All AI features work without internet connection

### 📱 Progressive Web App (PWA)
- **Offline Capability**: Full functionality without internet connection
- **Installable**: Can be installed on desktop and mobile devices
- **Responsive Design**: Optimized for all screen sizes
- **Background Sync**: Automatic data synchronization when online

## Installation & Setup

### Prerequisites
- Modern web browser with camera access
- Local web server (for development)

### Quick Start

1. **Clone or Download** the project files
2. **Start a Local Server**:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Open in Browser**: Navigate to `http://localhost:8000`

### Production Deployment

#### Option 1: Static Hosting
Deploy to any static hosting service:
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your repository
- **GitHub Pages**: Push to a repository and enable Pages

#### Option 2: Local Network Deployment
1. Place files on a local web server
2. Access from any device on the same network
3. Install as PWA on each device

## Usage Guide

### First Time Setup

1. **Launch the App**: Open in your web browser
2. **Authentication**: 
   - Enter login credentials (demo: `athlete1` / `password123`)
   - Or use Face Recognition for quick access
3. **Select User Type**: Choose Athlete, Coach, or Admin
4. **Start Training**: Access the dashboard and begin logging workouts

### AI Strength Testing

1. **Navigate to Training Log**: Click "Log Training" from dashboard
2. **Select AI Testing**: Choose "AI Strength Test" option
3. **Position Yourself**: Stand in front of camera as instructed
4. **Follow Instructions**: Listen to audio guidance and follow prompts
5. **Review Results**: Get detailed analysis and recommendations

### Offline Usage

- **Automatic Detection**: App automatically detects offline status
- **Full Functionality**: All features work without internet
- **Data Storage**: All data saved locally using browser storage
- **Sync When Online**: Data automatically syncs when connection restored

## Technical Architecture

### Frontend Technologies
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: No external dependencies for maximum compatibility
- **Web APIs**: Camera, Speech Synthesis, Local Storage, Service Workers

### AI Components
- **Computer Vision**: Simulated pose detection and analysis
- **Audio Processing**: Text-to-speech for voice guidance
- **Face Recognition**: Facial feature extraction and matching
- **Real-time Analysis**: Live feedback during exercises

### Data Storage
- **Local Storage**: User preferences and settings
- **IndexedDB**: Large datasets and offline data
- **Service Worker**: Cache management and background sync

## Browser Compatibility

### Supported Browsers
- **Chrome**: 80+ (Recommended)
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+

### Required Features
- Camera access (getUserMedia)
- Service Workers
- Local Storage
- Speech Synthesis
- Web App Manifest

## Security & Privacy

### Data Protection
- **Local Storage Only**: No data sent to external servers
- **Encrypted Storage**: Sensitive data encrypted in browser
- **Face Data**: Stored locally, never transmitted
- **Offline First**: Designed to work without internet

### Camera & Microphone
- **User Consent**: Explicit permission required
- **Local Processing**: All analysis done in browser
- **No Recording**: Video/audio not saved permanently
- **Privacy Focused**: No data collection or tracking

## Customization

### Adding New Exercises
1. Edit `app.js` training form options
2. Update AI analysis parameters in `ai-assistant.js`
3. Add exercise-specific instructions and feedback

### Modifying AI Analysis
1. Adjust pose detection parameters in `ai-assistant.js`
2. Customize scoring algorithms
3. Add new analysis metrics

### Styling Changes
1. Modify `styles.css` for visual updates
2. Update color scheme and branding
3. Adjust responsive breakpoints

## Troubleshooting

### Common Issues

**Camera Not Working**
- Ensure browser has camera permissions
- Check if camera is being used by another application
- Try refreshing the page

**Face Recognition Fails**
- Ensure good lighting conditions
- Position face clearly in camera view
- Try re-enrolling face data

**Offline Features Not Working**
- Check if Service Worker is registered
- Clear browser cache and reload
- Verify HTTPS connection (required for PWA)

**Audio Not Playing**
- Check browser audio permissions
- Ensure system volume is up
- Try different browser

### Performance Optimization

**For Better Performance**
- Close other browser tabs
- Use Chrome for best AI performance
- Ensure good lighting for camera
- Keep browser updated

## Development

### File Structure
```
athlete-strength-app/
├── index.html              # Main application file
├── styles.css              # All styling and responsive design
├── app.js                  # Main application logic
├── ai-assistant.js         # AI strength testing functionality
├── face-recognition.js     # Face recognition system
├── sw.js                   # Service worker for offline functionality
├── manifest.json           # PWA manifest
└── README.md              # This file
```

### Adding New Features
1. **Frontend**: Add HTML/CSS/JS as needed
2. **AI Components**: Extend AI assistant classes
3. **Offline Support**: Update service worker cache
4. **Testing**: Test on multiple devices and browsers

## License

This project is open source and available under the MIT License.

## Support

For technical support or feature requests, please refer to the documentation or create an issue in the project repository.

---

**Built with ❤️ for athletes and coaches worldwide**

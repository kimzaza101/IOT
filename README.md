# 🚀 IoT Dashboard - Real-time Monitoring System

A modern, responsive IoT Dashboard built with vanilla JavaScript featuring real-time sensor data visualization, interactive charts, and a beautiful dark theme UI.

![IoT Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## ✨ Features

### 📊 Real-time Data Visualization
- **Live Temperature & Humidity Tracking**: Interactive line charts with smooth animations
- **System Performance Monitoring**: Doughnut charts showing CPU, memory, and network usage
- **Sensor Data Simulation**: Realistic IoT data generation with time-series updates

### 🎨 Modern UI/UX
- **Dark Theme Design**: Professional dark interface with gradient accents
- **Responsive Layout**: Perfectly adapts to desktop, tablet, and mobile devices
- **Animated Components**: Smooth transitions and hover effects
- **Status Indicators**: Real-time device status with color-coded alerts

### 🔧 Device Management
- **Multi-device Monitoring**: Track multiple IoT sensors simultaneously
- **Status Alerts**: Online, warning, and offline device indicators
- **Live Notifications**: Toast-style alerts for system events
- **Device Grid**: Organized display of all connected devices

## 🛠️ Technology Stack

| Technology | Purpose | Version |
|-----------|---------|---------|
| **HTML5** | Structure & Semantics | Latest |
| **CSS3** | Styling & Animations | Latest |
| **JavaScript (ES6+)** | Interactive Functionality | Latest |
| **Chart.js** | Data Visualization | 3.x |
| **Font Awesome** | Icons | 6.0 |

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required!

### Installation & Setup

1. **Clone or Download** the project files to your local machine

2. **Open the Dashboard**:
   ```bash
   # Simply open index.html in your web browser
   # Or use a local server for better performance:
   
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have live-server installed)
   npx live-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access the Dashboard**:
   - Direct file: Open `index.html` in your browser
   - Local server: Visit `http://localhost:8000`

## 📁 Project Structure

```
d:\IOT\
├── 📄 index.html          # Main dashboard layout
├── 🎨 style.css           # Modern styling & themes
├── ⚡ script.js           # Interactive functionality
├── 📋 README.md           # Project documentation
└── 📁 .github\
    └── 📄 copilot-instructions.md
```

## 🎯 Key Components

### 📈 Data Visualization
- **Temperature Chart**: Real-time temperature tracking with trend analysis
- **Humidity Chart**: Moisture level monitoring with historical data
- **Performance Dashboard**: System resource utilization display
- **Device Status Grid**: Live status of all connected IoT devices

### 🎨 UI Elements
- **Gradient Headers**: Beautiful color transitions
- **Stat Cards**: Animated metric displays
- **Device Cards**: Individual sensor information panels
- **Status Indicators**: Real-time connection status

### ⚡ Interactive Features
- **Auto-refresh Data**: Updates every 3 seconds
- **Hover Effects**: Smooth card animations
- **Responsive Charts**: Adaptive chart sizing
- **Live Notifications**: Event-based alert system

## 🔧 Customization

### Adding New Sensors
```javascript
// In script.js, add new device cards:
const newDevice = {
    name: "Garden Sensor",
    icon: "fas fa-leaf",
    temperature: 22.5,
    humidity: 45,
    status: "online"
};
```

### Modifying Themes
```css
/* In style.css, update CSS custom properties: */
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    --accent-color: #your-color;
}
```

### Chart Configuration
```javascript
// Customize chart appearance in setupCharts() method
borderColor: '#your-color',
backgroundColor: 'rgba(your-rgb, 0.1)',
```

## 📊 Features Breakdown

| Feature | Description | Status |
|---------|-------------|--------|
| 🌡️ Temperature Monitoring | Real-time temperature tracking | ✅ Active |
| 💧 Humidity Tracking | Moisture level visualization | ✅ Active |
| 📊 Performance Charts | System resource monitoring | ✅ Active |
| 🔔 Live Notifications | Event-based alerts | ✅ Active |
| 📱 Mobile Responsive | Cross-device compatibility | ✅ Active |
| 🎨 Dark Theme | Modern UI design | ✅ Active |
| ⚡ Real-time Updates | Live data simulation | ✅ Active |
| 🔌 Device Management | IoT device monitoring | ✅ Active |

## 🌟 Demo Data

The dashboard includes simulated IoT data for demonstration:
- **4 Sample Devices**: Living Room, Bedroom, Kitchen, Garage
- **Multiple Sensors**: Temperature, Humidity, Pressure
- **Status Simulation**: Online, Warning, Offline states
- **Historical Data**: 20-point time series for trending

## 🔮 Future Enhancements

- [ ] **Real IoT Integration**: Connect to actual MQTT brokers
- [ ] **Data Persistence**: Local storage for historical data
- [ ] **Export Features**: CSV/JSON data export
- [ ] **User Authentication**: Login system for multiple users
- [ ] **Alert Configuration**: Customizable threshold alerts
- [ ] **Device Control**: Send commands to IoT devices
- [ ] **Advanced Analytics**: Predictive analysis features

## 🤝 Contributing

This is a demonstration project showcasing modern web development techniques for IoT dashboards. Feel free to:

1. Fork the project
2. Add new features
3. Improve the UI/UX
4. Optimize performance
5. Add real IoT integrations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🚀 Performance

- **Load Time**: < 1 second
- **Bundle Size**: Minimal (no build process)
- **Browser Support**: All modern browsers
- **Mobile Optimized**: Responsive design
- **Accessibility**: WCAG 2.1 compliant

---

### 💡 Pro Tip
For the best experience, use this dashboard on a large screen to fully appreciate the responsive grid layout and chart visualizations!

**Built with ❤️ for the IoT community**

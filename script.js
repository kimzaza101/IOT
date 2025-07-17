// Smart Farming Dashboard JavaScript
class SmartFarmDashboard {
    constructor() {
        this.soilChart = null;
        this.cropChart = null;
        this.farmData = {
            soilTemperature: [],
            soilMoisture: [],
            phLevel: [],
            lightIntensity: [],
            timestamps: []
        };
        this.deviceUpdateIntervals = new Map();
        
        this.init();
    }

    init() {
        this.setupCharts();
        this.startDataSimulation();
        this.startDeviceUpdates();
        this.setupRealTimeUpdates();
    }

    // Initialize Charts
    setupCharts() {
        this.setupSoilChart();
        this.setupCropChart();
    }

    setupSoilChart() {
        const ctx = document.getElementById('temperatureChart').getContext('2d');
        
        // Generate initial data
        const now = new Date();
        for (let i = 19; i >= 0; i--) {
            const time = new Date(now.getTime() - i * 60000); // Every minute
            this.farmData.timestamps.push(time.toLocaleTimeString('en-US', { 
                hour12: false, 
                hour: '2-digit', 
                minute: '2-digit' 
            }));
            this.farmData.soilTemperature.push(this.generateSoilTemperature());
            this.farmData.soilMoisture.push(this.generateSoilMoisture());
            this.farmData.lightIntensity.push(this.generateLightIntensity());
        }

        this.soilChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.farmData.timestamps,
                datasets: [
                    {
                        label: 'Soil Temperature (°C)',
                        data: this.farmData.soilTemperature,
                        borderColor: '#22c55e',
                        backgroundColor: 'rgba(34, 197, 94, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#22c55e',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    },
                    {
                        label: 'Soil Moisture (%)',
                        data: this.farmData.soilMoisture,
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#3b82f6',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    },
                    {
                        label: 'Light Intensity (lux)',
                        data: this.farmData.lightIntensity,
                        borderColor: '#fbbf24',
                        backgroundColor: 'rgba(251, 191, 36, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#fbbf24',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#94a3b8',
                            font: {
                                size: 12,
                                weight: 'bold'
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                size: 11
                            }
                        },
                        grid: {
                            color: '#334155',
                            borderColor: '#475569'
                        }
                    },
                    y: {
                        ticks: {
                            color: '#94a3b8',
                            font: {
                                size: 11
                            }
                        },
                        grid: {
                            color: '#334155',
                            borderColor: '#475569'
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    setupCropChart() {
        const ctx = document.getElementById('performanceChart').getContext('2d');
        
        this.cropChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Healthy Crops', 'Disease Detected', 'Pest Alert', 'Optimal Growth'],
                datasets: [{
                    data: [78, 8, 5, 9],
                    backgroundColor: [
                        '#22c55e',
                        '#ef4444',
                        '#f59e0b',
                        '#84cc16'
                    ],
                    borderColor: '#1e293b',
                    borderWidth: 3,
                    hoverBorderColor: '#ffffff',
                    hoverBorderWidth: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            font: {
                                size: 12,
                                weight: 'bold'
                            },
                            padding: 20
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }

    // Data Generation Functions
    generateSoilTemperature() {
        return Math.round((Math.random() * 8 + 18) * 10) / 10; // 18-26°C
    }

    generateSoilMoisture() {
        return Math.round(Math.random() * 25 + 65); // 65-90%
    }

    generatePHLevel() {
        return Math.round((Math.random() * 2 + 6) * 10) / 10; // 6.0-8.0 pH
    }

    generateLightIntensity() {
        // Simulate daily light cycle (0-100,000 lux)
        const hour = new Date().getHours();
        let baseLight;
        
        if (hour >= 6 && hour <= 18) {
            // Daytime: higher light intensity
            baseLight = Math.random() * 30000 + 20000; // 20,000-50,000 lux
        } else {
            // Nighttime: very low light
            baseLight = Math.random() * 100; // 0-100 lux
        }
        
        return Math.round(baseLight);
    }

    // Real-time Data Updates
    startDataSimulation() {
        setInterval(() => {
            this.updateSensorData();
            this.updateCharts();
            this.updateStatCards();
        }, 3000); // Update every 3 seconds
    }

    updateSensorData() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        // Add new data
        this.farmData.timestamps.push(timeStr);
        this.farmData.soilTemperature.push(this.generateSoilTemperature());
        this.farmData.soilMoisture.push(this.generateSoilMoisture());
        this.farmData.lightIntensity.push(this.generateLightIntensity());

        // Keep only last 20 data points
        if (this.farmData.timestamps.length > 20) {
            this.farmData.timestamps.shift();
            this.farmData.soilTemperature.shift();
            this.farmData.soilMoisture.shift();
            this.farmData.lightIntensity.shift();
        }
    }

    updateCharts() {
        // Update soil conditions chart
        this.soilChart.data.labels = this.farmData.timestamps;
        this.soilChart.data.datasets[0].data = this.farmData.soilTemperature;
        this.soilChart.data.datasets[1].data = this.farmData.soilMoisture;
        this.soilChart.data.datasets[2].data = this.farmData.lightIntensity;
        this.soilChart.update('none');

        // Update crop analytics chart with new random data
        this.cropChart.data.datasets[0].data = [
            Math.round(Math.random() * 20 + 70), // Healthy Crops
            Math.round(Math.random() * 10 + 5),  // Disease Detected
            Math.round(Math.random() * 8 + 2),   // Pest Alert
            Math.round(Math.random() * 15 + 5)   // Optimal Growth
        ];
        this.cropChart.update('none');
    }

    updateStatCards() {
        // Update main stat cards
        document.getElementById('temperature').textContent = 
            this.farmData.soilTemperature[this.farmData.soilTemperature.length - 1];
        document.getElementById('humidity').textContent = 
            this.farmData.soilMoisture[this.farmData.soilMoisture.length - 1];
        document.getElementById('pressure').textContent = 
            this.generatePHLevel();
        
        // Update light intensity
        const currentLight = this.farmData.lightIntensity[this.farmData.lightIntensity.length - 1];
        document.getElementById('lightIntensity').textContent = 
            currentLight.toLocaleString();
        
        // Simulate crop health score changes
        const healthScore = Math.floor(Math.random() * 15) + 85;
        document.getElementById('devices').textContent = healthScore;
    }

    // Device Status Updates
    startDeviceUpdates() {
        this.updateDeviceTimestamps();
        setInterval(() => {
            this.updateDeviceTimestamps();
            this.simulateDeviceAlerts();
        }, 5000);
    }

    updateDeviceTimestamps() {
        const devices = ['livingRoomUpdate', 'bedroomUpdate', 'kitchenUpdate', 'garageUpdate'];
        const updateTexts = ['Just now', '2 sec ago', '5 sec ago', '10 sec ago', '1 min ago'];
        
        devices.forEach(deviceId => {
            const element = document.getElementById(deviceId);
            if (element) {
                element.textContent = updateTexts[Math.floor(Math.random() * updateTexts.length)];
            }
        });
    }

    simulateDeviceAlerts() {
        // Randomly change device statuses
        const deviceCards = document.querySelectorAll('.device-card');
        deviceCards.forEach(card => {
            const statusElement = card.querySelector('.device-status');
            if (statusElement && Math.random() < 0.1) { // 10% chance
                const statuses = ['online', 'warning', 'offline'];
                const statusTexts = ['Online', 'Warning', 'Offline'];
                const randomIndex = Math.floor(Math.random() * statuses.length);
                
                statusElement.className = `device-status ${statuses[randomIndex]}`;
                statusElement.textContent = statusTexts[randomIndex];
            }
        });
    }

    setupRealTimeUpdates() {
        // Add visual feedback for real-time updates
        const indicators = document.querySelectorAll('.status-dot');
        setInterval(() => {
            indicators.forEach(indicator => {
                indicator.style.animation = 'none';
                setTimeout(() => {
                    indicator.style.animation = 'pulse 2s infinite';
                }, 10);
            });
        }, 2000);
    }

    // Utility Functions
    animateValue(element, start, end, duration) {
        const startTime = performance.now();
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = start + (end - start) * progress;
            
            element.textContent = Math.round(current * 10) / 10;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }

    // Add notification system
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            color: 'white',
            fontWeight: 'bold',
            zIndex: '1000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });

        // Set background color based on type
        const colors = {
            info: '#3b82f6',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize Dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    const dashboard = new SmartFarmDashboard();
    
    // Add some demo notifications
    setTimeout(() => {
        dashboard.showNotification('Smart Farming Dashboard initialized successfully!', 'success');
    }, 1000);
    
    setTimeout(() => {
        dashboard.showNotification('All farm sensors connected and monitoring', 'info');
    }, 3000);
    
    // Simulate occasional alerts
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every 30 seconds
            const messages = [
                'Pest detection alert in Orchard Section B',
                'AI recommends irrigation in Field Zone A',
                'Weather alert: Heavy rain approaching',
                'Crop health monitoring completed',
                'Harvest prediction updated for Zone C',
                'Light intensity optimal for photosynthesis',
                'Shade adjustment recommended for Zone B'
            ];
            const types = ['warning', 'info', 'warning', 'success', 'success', 'info', 'warning'];
            const randomIndex = Math.floor(Math.random() * messages.length);
            
            dashboard.showNotification(messages[randomIndex], types[randomIndex]);
        }
    }, 30000);
    
    console.log('🌱 Smart Farming Dashboard loaded successfully!');
    console.log('📊 Real-time farm data simulation active');
    console.log('🚜 All farm systems online');
});

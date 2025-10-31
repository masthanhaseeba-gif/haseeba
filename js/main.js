// AgriSmart Platform JavaScript

// Tab Navigation
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    initializePredictionForm();
    initializeDiseaseDetection();
    initializeSensorData();
    initializeAnalytics();
    initializeTips();
});

// Tab Management
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Prediction Form
function initializePredictionForm() {
    const form = document.getElementById('predictionForm');
    if (form) {
        form.addEventListener('submit', handlePrediction);
    }
}

async function handlePrediction(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    if (!data.cropType) return;
    
    // Show loading state
    const button = document.querySelector('#predictionForm button[type="submit"]');
    const btnText = document.getElementById('predictBtnText');
    btnText.textContent = 'Predicting...';
    button.disabled = true;
    
    // Hide placeholder, show result after delay
    setTimeout(() => {
        const baseYields = {
            'Wheat': 3.2, 'Rice': 4.1, 'Maize': 5.5, 'Cotton': 2.8,
            'Sugarcane': 65.0, 'Soybean': 2.5, 'Barley': 3.0, 'Millet': 2.1
        };
        
        const randomFactor = 0.8 + Math.random() * 0.4;
        const estimatedYield = (baseYields[data.cropType] || 3.0) * randomFactor;
        const confidence = 85 + Math.random() * 10;
        
        // Update UI
        document.getElementById('predictionPlaceholder').style.display = 'none';
        document.getElementById('predictionResult').style.display = 'block';
        document.getElementById('yieldValue').textContent = estimatedYield.toFixed(1);
        document.getElementById('confidence').textContent = confidence.toFixed(0);
        document.getElementById('nitrogenRec').textContent = (120 + Math.random() * 40).toFixed(0) + ' kg/ha';
        document.getElementById('phosphorusRec').textContent = (60 + Math.random() * 20).toFixed(0) + ' kg/ha';
        document.getElementById('potassiumRec').textContent = (80 + Math.random() * 30).toFixed(0) + ' kg/ha';
        
        // Reset button
        btnText.textContent = 'Predict Yield';
        button.disabled = false;
    }, 2000);
}

// Disease Detection
function initializeDiseaseDetection() {
    const imageInput = document.getElementById('imageInput');
    if (imageInput) {
        imageInput.addEventListener('change', handleImageUpload);
    }
}

function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const uploadedImage = document.getElementById('uploadedImage');
            const uploadContent = document.getElementById('uploadContent');
            const analyzeBtn = document.getElementById('analyzeBtn');
            
            uploadedImage.src = e.target.result;
            uploadedImage.style.display = 'block';
            uploadContent.style.display = 'none';
            analyzeBtn.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
}

function analyzeImage() {
    document.getElementById('analysisPlaceholder').style.display = 'none';
    document.getElementById('analysisLoading').style.display = 'block';
    
    setTimeout(() => {
        const diseases = [
            { name: 'Leaf Blight', confidence: 89, treatment: 'Apply Mancozeb 75% WP at 2g per liter of water. Spray every 7-10 days.', prevention: 'Ensure proper drainage and avoid overhead watering.' },
            { name: 'Powdery Mildew', confidence: 76, treatment: 'Use Sulfur-based fungicide or Neem oil spray.', prevention: 'Improve air circulation and reduce humidity around plants.' },
            { name: 'Bacterial Spot', confidence: 82, treatment: 'Apply copper-based bactericide. Remove affected leaves.', prevention: 'Avoid watering on leaves and maintain plant spacing.' }
        ];
        
        const disease = diseases[Math.floor(Math.random() * diseases.length)];
        
        document.getElementById('analysisLoading').style.display = 'none';
        document.getElementById('analysisResult').style.display = 'block';
        document.getElementById('diseaseName').textContent = disease.name;
        document.getElementById('diseaseConfidence').textContent = disease.confidence;
        document.getElementById('confidenceFill').style.width = disease.confidence + '%';
        document.getElementById('treatmentText').textContent = disease.treatment;
        document.getElementById('preventionText').textContent = disease.prevention;
    }, 3000);
}

// Sensor Data
function initializeSensorData() {
    updateSensorData();
    setInterval(updateSensorData, 3000);
}

function updateSensorData() {
    const sensors = [
        { id: 'moisture', name: 'Soil Moisture', icon: 'fas fa-tint', unit: '%', value: 45 + Math.random() * 20, min: 20, max: 80, optimal: [40, 70] },
        { id: 'temperature', name: 'Temperature', icon: 'fas fa-thermometer-half', unit: '°C', value: 25 + Math.random() * 10, min: 15, max: 40, optimal: [20, 35] },
        { id: 'light', name: 'Light Intensity', icon: 'fas fa-sun', unit: 'lx', value: 400 + Math.random() * 200, min: 100, max: 1000, optimal: [300, 800] },
        { id: 'humidity', name: 'Humidity', icon: 'fas fa-wind', unit: '%', value: 55 + Math.random() * 20, min: 30, max: 90, optimal: [50, 80] }
    ];
    
    const grid = document.getElementById('sensorsGrid');
    if (grid) {
        grid.innerHTML = sensors.map(sensor => {
            const percentage = ((sensor.value - sensor.min) / (sensor.max - sensor.min)) * 100;
            const status = sensor.value >= sensor.optimal[0] && sensor.value <= sensor.optimal[1] ? 'optimal' : 'warning';
            
            return `
                <div class="sensor-card">
                    <div class="sensor-header">
                        <div class="sensor-info">
                            <div class="sensor-icon"><i class="${sensor.icon}"></i></div>
                            <div>
                                <div class="sensor-title">${sensor.name}</div>
                                <div class="sensor-description">Current ${sensor.name.toLowerCase()}</div>
                            </div>
                        </div>
                        <div class="sensor-status ${status}">${status === 'optimal' ? 'Optimal' : 'Attention'}</div>
                    </div>
                    <div class="sensor-value">
                        <div class="sensor-reading">${sensor.value.toFixed(0)}<span class="sensor-unit">${sensor.unit}</span></div>
                    </div>
                    <div class="sensor-range">
                        <span>${sensor.min}${sensor.unit}</span>
                        <span>Optimal: ${sensor.optimal[0]}-${sensor.optimal[1]}${sensor.unit}</span>
                        <span>${sensor.max}${sensor.unit}</span>
                    </div>
                    <div class="sensor-progress">
                        <div class="sensor-progress-fill" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    document.getElementById('lastUpdated').textContent = new Date().toLocaleTimeString();
    document.getElementById('batteryFill').style.width = '87%';
}

// Analytics
function initializeAnalytics() {
    const yieldData = [
        { crop: 'Wheat', yield: 3.4, trend: 12, color: 'wheat' },
        { crop: 'Rice', yield: 4.1, trend: 8, color: 'rice' },
        { crop: 'Maize', yield: 5.5, trend: -3, color: 'maize' },
        { crop: 'Cotton', yield: 2.8, trend: 15, color: 'cotton' },
        { crop: 'Soybean', yield: 2.5, trend: 7, color: 'soybean' }
    ];
    
    const yieldContainer = document.getElementById('yieldComparison');
    if (yieldContainer) {
        yieldContainer.innerHTML = yieldData.map(item => `
            <div class="yield-item">
                <div class="yield-label">${item.crop}</div>
                <div class="yield-bar-container">
                    <div class="yield-bar ${item.color}" style="width: ${(item.yield / 6) * 100}%">${item.yield}</div>
                </div>
                <div class="yield-trend">
                    <i class="fas fa-${item.trend > 0 ? 'arrow-up trend-up' : 'arrow-down trend-down'}"></i>
                    <span class="${item.trend > 0 ? 'trend-up' : 'trend-down'}">${Math.abs(item.trend)}%</span>
                </div>
            </div>
        `).join('');
    }
}

// Tips
function initializeTips() {
    const tips = [
        { title: 'Use Drip Irrigation Systems', category: 'Water Management', difficulty: 'beginner', impact: 'high', icon: 'water', description: 'Implement drip irrigation to deliver water directly to plant roots, reducing water waste by up to 50%.' },
        { title: 'Rotate Crops Annually', category: 'Soil Health', difficulty: 'intermediate', impact: 'high', icon: 'soil', description: 'Practice crop rotation to prevent soil depletion, reduce pest buildup, and naturally improve soil fertility.' },
        { title: 'Monitor Soil pH Regularly', category: 'Soil Health', difficulty: 'beginner', impact: 'medium', icon: 'soil', description: 'Test soil pH every season and maintain optimal levels (6.0-7.0 for most crops).' },
        { title: 'Implement Integrated Pest Management', category: 'Pest Control', difficulty: 'advanced', impact: 'high', icon: 'pest', description: 'Use beneficial insects, crop companions, and targeted treatments instead of broad-spectrum pesticides.' },
        { title: 'Use Cover Crops in Off-Season', category: 'Soil Health', difficulty: 'intermediate', impact: 'medium', icon: 'plant', description: 'Plant cover crops like clover or rye grass during fallow periods to prevent soil erosion.' },
        { title: 'Optimize Planting Density', category: 'Planting', difficulty: 'beginner', impact: 'medium', icon: 'plant', description: 'Follow recommended spacing guidelines for each crop to maximize yields while preventing overcrowding.' }
    ];
    
    const tipsGrid = document.getElementById('tipsGrid');
    if (tipsGrid) {
        tipsGrid.innerHTML = tips.map(tip => `
            <div class="tip-card" data-category="${tip.category}">
                <div class="tip-header">
                    <div class="tip-icon ${tip.icon}"><i class="fas fa-seedling"></i></div>
                    <div class="tip-title-section">
                        <h3>${tip.title}</h3>
                        <div class="tip-category">${tip.category}</div>
                    </div>
                </div>
                <p class="tip-description">${tip.description}</p>
                <div class="tip-footer">
                    <div class="tip-badges">
                        <span class="tip-badge ${tip.difficulty}">${tip.difficulty}</span>
                        <span class="tip-badge ${tip.impact}-impact">${tip.impact} Impact</span>
                    </div>
                    <i class="fas fa-lightbulb tip-lightbulb"></i>
                </div>
            </div>
        `).join('');
    }
}

// Utility Functions
function shareResults() {
    alert('Share functionality would integrate with social media platforms');
}

function downloadReport() {
    alert('Download functionality would generate PDF reports');
}

function downloadDiseaseReport() {
    alert('Disease report download would generate detailed analysis PDF');
}

function shareDiseaseResult() {
    alert('Disease result sharing would post to social media or send via email');
}
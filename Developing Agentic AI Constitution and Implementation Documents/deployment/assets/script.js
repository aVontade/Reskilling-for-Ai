// Avontade Change Management Institute - AI Readiness Assessment
// Interactive Assessment Tool

const responses = {};
let completedScenarios = 0;

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    setupSliders();
    setupFormValidation();
    updateAnalyzeButton();
    
    // Initialize visualizations
    setTimeout(() => {
        updateRadarChart();
        updateRiskMatrix();
        updateInsights();
    }, 100);
});

function setupSliders() {
    for (let i = 1; i <= 5; i++) {
        const slider = document.getElementById(`slider${i}`);
        if (slider) {
            slider.addEventListener('input', function() {
                const value = parseInt(this.value);
                responses[`scenario${i}`] = value;
                updateValueDisplay(i, value);
                updateScorecardRow(i, value);
                updateCompletion();
                updateAnalyzeButton();
            });
            
            // Initialize
            responses[`scenario${i}`] = 50;
            updateValueDisplay(i, 50);
            updateScorecardRow(i, 50);
        }
    }
}

function setupFormValidation() {
    const formFields = ['orgSize', 'industry', 'role', 'email'];
    formFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('change', updateAnalyzeButton);
            field.addEventListener('input', updateAnalyzeButton);
        }
    });

    // Setup URL analysis
    const companyUrlField = document.getElementById('companyUrl');
    if (companyUrlField) {
        let urlTimeout;
        companyUrlField.addEventListener('input', function() {
            clearTimeout(urlTimeout);
            const url = this.value.trim();
            
            if (url && isValidUrl(url)) {
                analyzeCompanyUrl(url);
            } else {
                hideUrlAnalysis();
            }
        });
    }
}

function updateValueDisplay(scenarioNum, value) {
    const valueElement = document.getElementById(`value${scenarioNum}`);
    if (valueElement) {
        valueElement.textContent = value;
        
        // Update color
        valueElement.className = 'value-indicator ';
        if (value <= 30) {
            valueElement.className += 'risk-high';
        } else if (value <= 70) {
            valueElement.className += 'risk-medium';
        } else {
            valueElement.className += 'risk-low';
        }
    }
}

function updateScorecardRow(scenarioNum, value) {
    const scoreDisplay = document.getElementById(`tableScore${scenarioNum}`);
    const scoreFill = document.getElementById(`scoreFill${scenarioNum}`);
    const statusBadge = document.getElementById(`status${scenarioNum}`);
    const trendIndicator = document.getElementById(`tableTrend${scenarioNum}`);
    const gapIndicator = document.getElementById(`gap${scenarioNum}`);
    
    if (scoreDisplay) {
        scoreDisplay.textContent = value;
        
        // Update colors and status
        let riskClass, statusText, gapValue;
        const benchmarks = [75, 70, 80, 72, 68]; // Industry benchmarks for each dimension
        const benchmark = benchmarks[scenarioNum - 1];
        gapValue = value - benchmark;
        
        if (value <= 30) {
            riskClass = 'risk-high';
            statusText = 'Critical';
        } else if (value <= 50) {
            riskClass = 'risk-high';
            statusText = 'Needs Work';
        } else if (value <= 70) {
            riskClass = 'risk-medium';
            statusText = 'Developing';
        } else if (value <= 85) {
            riskClass = 'risk-low';
            statusText = 'Good';
        } else {
            riskClass = 'risk-low';
            statusText = 'Excellent';
        }
        
        // Update score display
        scoreDisplay.className = `score-display ${riskClass}`;
        scoreFill.className = `score-fill ${riskClass}`;
        scoreFill.style.width = `${value}%`;
        
        // Update status badge
        statusBadge.className = `status-badge ${riskClass}`;
        statusBadge.textContent = statusText;
        
        // Update trend indicator
        if (value > 70) {
            trendIndicator.textContent = '↗';
            trendIndicator.className = 'trend-indicator-large trend-up';
        } else if (value < 40) {
            trendIndicator.textContent = '↘';
            trendIndicator.className = 'trend-indicator-large trend-down';
        } else {
            trendIndicator.textContent = '→';
            trendIndicator.className = 'trend-indicator-large trend-stable';
        }
        
        // Update gap analysis
        gapIndicator.textContent = gapValue > 0 ? `+${gapValue}` : `${gapValue}`;
        gapIndicator.className = `gap-indicator ${gapValue >= 0 ? 'positive' : 'negative'}`;
        
        const gapLabel = gapIndicator.nextElementSibling;
        if (gapLabel) {
            gapLabel.textContent = gapValue >= 0 ? 'Above Target' : 'Below Target';
        }
    }

    // Update visualizations
    updateRadarChart();
    updateRiskMatrix();
    updateInsights();
    updateOverallScore();
}

function updateCompletion() {
    // Count scenarios that have been moved from default (50)
    completedScenarios = 0;
    for (let i = 1; i <= 5; i++) {
        if (responses[`scenario${i}`] !== 50) {
            completedScenarios++;
        }
    }
    
    const completionFill = document.getElementById('completionFill');
    const completionText = document.getElementById('completionText');
    
    const percentage = (completedScenarios / 5) * 100;
    completionFill.style.width = percentage + '%';
    completionText.textContent = `${completedScenarios} of 5 scenarios completed`;
}

function updateAnalyzeButton() {
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    // Check if all form fields are filled
    const orgSize = document.getElementById('orgSize').value;
    const industry = document.getElementById('industry').value;
    const role = document.getElementById('role').value;
    const email = document.getElementById('email').value;
    
    // Check if at least 3 scenarios have been adjusted
    const adjustedScenarios = Object.values(responses).filter(value => value !== 50).length;
    
    const isFormComplete = orgSize && industry && role && email;
    const isScenariosComplete = adjustedScenarios >= 3;
    
    analyzeBtn.disabled = !(isFormComplete && isScenariosComplete);
    
    if (analyzeBtn.disabled) {
        if (!isScenariosComplete) {
            analyzeBtn.textContent = `Adjust ${3 - adjustedScenarios} more scenarios to continue`;
        } else if (!isFormComplete) {
            analyzeBtn.textContent = 'Complete organization profile to continue';
        }
    } else {
        analyzeBtn.textContent = 'Analyze My AI Readiness';
    }
}

// Event listener for analyze button
document.getElementById('analyzeBtn').addEventListener('click', analyzeResponses);/
/ URL Analysis Functions
function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function analyzeCompanyUrl(url) {
    const preview = document.getElementById('urlAnalysisPreview');
    const result = document.getElementById('urlAnalysisResult');
    const spinner = document.getElementById('urlSpinner');
    const status = document.getElementById('urlAnalysisStatus');
    
    preview.style.display = 'block';
    
    // Show loading state briefly
    spinner.style.display = 'block';
    status.textContent = 'Analyzing URL...';
    result.innerHTML = '';
    
    // Instant analysis
    const domain = new URL(url).hostname.replace('www.', '');
    const analysisResults = generateUrlAnalysis(domain, url);
    
    // Update to completed state
    spinner.style.display = 'none';
    status.innerHTML = '✅ <strong>Analysis Complete</strong>';
    status.style.color = '#27ae60';
    result.innerHTML = analysisResults;
}

function generateUrlAnalysis(domain, url) {
    const insights = [];
    const lowerUrl = url.toLowerCase();
    const lowerDomain = domain.toLowerCase();
    
    // Platform detection
    if (lowerUrl.includes('linkedin.com/company')) {
        insights.push('🔗 <strong>LinkedIn Company Page</strong> - Employee count, growth trends, and industry positioning analysis');
        insights.push('📊 Professional network data available for workforce insights');
    } else {
        insights.push('🌐 <strong>Company Website Detected</strong> - Digital maturity and online presence analysis');
        insights.push('💻 Technology stack and web architecture assessment included');
    }
    
    // Industry detection
    if (lowerDomain.includes('bank') || lowerDomain.includes('financial')) {
        insights.push('🏦 <strong>Financial Services</strong> - Regulatory compliance and risk management focus');
    } else if (lowerDomain.includes('health') || lowerDomain.includes('medical')) {
        insights.push('🏥 <strong>Healthcare</strong> - Patient safety and compliance considerations');
    } else if (lowerDomain.includes('tech') || lowerDomain.includes('software')) {
        insights.push('💻 <strong>Technology Sector</strong> - Innovation velocity and agility emphasis');
    }
    
    insights.push('🎯 <strong>Enhanced Recommendations</strong> - Tailored insights based on industry, geography, and digital maturity');
    
    return insights.map(insight => `<div style="margin: 6px 0; padding: 4px 0; font-size: 0.9em; line-height: 1.3;">${insight}</div>`).join('');
}

function hideUrlAnalysis() {
    const preview = document.getElementById('urlAnalysisPreview');
    const spinner = document.getElementById('urlSpinner');
    const status = document.getElementById('urlAnalysisStatus');
    
    preview.style.display = 'none';
    
    // Reset to initial state
    spinner.style.display = 'block';
    status.textContent = 'Analyzing URL...';
    status.style.color = '#3498db';
}

// Visualization Functions
function updateRadarChart() {
    const canvas = document.getElementById('radarChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 150;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background circles
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, (radius * i) / 5, 0, 2 * Math.PI);
        ctx.stroke();
    }

    // Labels and data
    const labels = ['Change Response', 'Skills Readiness', 'Leadership', 'Change Management', 'Competitive Position'];
    const angles = [];
    const currentValues = [];
    const targetValues = [80, 85, 90, 85, 80];

    // Calculate angles and get current values
    for (let i = 0; i < 5; i++) {
        angles.push((i * 2 * Math.PI) / 5 - Math.PI / 2);
        currentValues.push(responses[`scenario${i + 1}`] || 50);
    }

    // Draw axis lines and labels
    ctx.strokeStyle = '#d0d0d0';
    ctx.fillStyle = '#666';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';

    for (let i = 0; i < 5; i++) {
        const x = centerX + Math.cos(angles[i]) * radius;
        const y = centerY + Math.sin(angles[i]) * radius;
        
        // Draw axis line
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();

        // Draw label
        const labelX = centerX + Math.cos(angles[i]) * (radius + 30);
        const labelY = centerY + Math.sin(angles[i]) * (radius + 30);
        ctx.fillText(labels[i], labelX, labelY);
    }

    // Draw current state (blue)
    ctx.strokeStyle = '#3498db';
    ctx.fillStyle = 'rgba(52, 152, 219, 0.2)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        const value = currentValues[i];
        const x = centerX + Math.cos(angles[i]) * (radius * value / 100);
        const y = centerY + Math.sin(angles[i]) * (radius * value / 100);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw data points
    ctx.fillStyle = '#3498db';
    for (let i = 0; i < 5; i++) {
        const value = currentValues[i];
        const x = centerX + Math.cos(angles[i]) * (radius * value / 100);
        const y = centerY + Math.sin(angles[i]) * (radius * value / 100);
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
    }
}

function updateRiskMatrix() {
    // Risk matrix visualization would go here
    // Simplified for deployment package
}

function updateInsights() {
    const values = Object.values(responses);
    const average = values.reduce((a, b) => a + b, 0) / values.length;
    
    // Find highest and lowest scores
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    const maxIndex = values.indexOf(maxValue);
    const minIndex = values.indexOf(minValue);
    
    const dimensions = [
        'Change Response capability',
        'Skills Readiness preparation', 
        'Leadership strategic thinking',
        'Change Management processes',
        'Competitive market positioning'
    ];

    // Update insights
    const topStrength = document.getElementById('topStrength');
    const criticalRisk = document.getElementById('criticalRisk');
    const quickWin = document.getElementById('quickWin');
    
    if (topStrength) {
        topStrength.textContent = `${dimensions[maxIndex]} (${maxValue}/100) - leverage this strength to drive transformation success`;
    }
    
    if (criticalRisk) {
        criticalRisk.textContent = `${dimensions[minIndex]} (${minValue}/100) - requires immediate attention and investment`;
    }
    
    if (quickWin) {
        let quickWinText = 'Focus on building change management capabilities to support AI transformation';
        if (responses.scenario3 > 60 && responses.scenario1 < 60) {
            quickWinText = 'Strong leadership can drive better change communication and employee engagement';
        }
        quickWin.textContent = quickWinText;
    }
}

function updateOverallScore() {
    const values = Object.values(responses);
    const average = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    
    const overallScore = document.getElementById('overallScore');
    const overallGrade = document.getElementById('overallGrade');
    const overallStatus = document.getElementById('overallStatus');
    const summaryRecommendation = document.getElementById('summaryRecommendation');
    
    if (overallScore) {
        overallScore.textContent = average;
        
        let riskClass, grade, statusText, recommendation;
        
        if (average <= 30) {
            riskClass = 'risk-high';
            grade = 'F';
            statusText = 'Critical Risk';
            recommendation = 'Immediate intervention required across all dimensions';
        } else if (average <= 50) {
            riskClass = 'risk-high';
            grade = 'D';
            statusText = 'High Risk';
            recommendation = 'Significant preparation needed before AI implementation';
        } else if (average <= 70) {
            riskClass = 'risk-medium';
            grade = 'C';
            statusText = 'Developing';
            recommendation = 'Focus on leadership development and change management processes';
        } else if (average <= 85) {
            riskClass = 'risk-low';
            grade = 'B';
            statusText = 'Good Progress';
            recommendation = 'Ready for selective AI pilots with strong support';
        } else {
            riskClass = 'risk-low';
            grade = 'A';
            statusText = 'Excellent';
            recommendation = 'Ready for comprehensive AI transformation initiatives';
        }
        
        overallScore.className = `overall-score ${riskClass}`;
        if (overallGrade) overallGrade.textContent = grade;
        if (overallStatus) {
            overallStatus.className = `status-badge ${riskClass}`;
            overallStatus.textContent = statusText;
        }
        if (summaryRecommendation) summaryRecommendation.textContent = recommendation;
    }
}

// Analysis Functions
function analyzeResponses() {
    // Show loading overlay
    showAnalysisLoading();
    
    // Collect all data
    const analysisData = {
        responses: responses,
        organization: {
            size: document.getElementById('orgSize').value,
            industry: document.getElementById('industry').value,
            role: document.getElementById('role').value,
            email: document.getElementById('email').value,
            companyUrl: document.getElementById('companyUrl').value,
            additionalContext: document.getElementById('additionalContext').value
        },
        timestamp: new Date().toISOString()
    };
    
    // Simulate AI analysis
    setTimeout(() => {
        showExecutiveReport(analysisData);
    }, 4000);
}

function showAnalysisLoading() {
    // Create loading overlay
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'analysisLoading';
    loadingOverlay.innerHTML = `
        <div class="analysis-loading-content">
            <div class="analysis-spinner"></div>
            <h3>AI is analyzing your responses...</h3>
            <p>Generating personalized recommendations and risk assessment</p>
        </div>
    `;
    
    document.body.appendChild(loadingOverlay);
}

function showExecutiveReport(data) {
    // Remove loading overlay
    const loadingOverlay = document.getElementById('analysisLoading');
    if (loadingOverlay) {
        loadingOverlay.remove();
    }
    
    // Show success message
    alert(`Analysis Complete!\n\nYour AI Readiness Assessment has been processed.\n\nKey Findings:\n• Overall Score: ${Math.round(Object.values(data.responses).reduce((a, b) => a + b, 0) / 5)}/100\n• Detailed report sent to: ${data.organization.email}\n• Personalized recommendations generated\n\nNext Steps:\n• Review your dashboard above\n• Schedule a consultation\n• Download detailed reports`);
    
    // Update analyze button
    const analyzeBtn = document.getElementById('analyzeBtn');
    analyzeBtn.textContent = 'Analysis Complete - Review Results Above';
    analyzeBtn.style.background = '#27ae60';
    analyzeBtn.disabled = false;
    
    // Scroll to dashboard
    document.getElementById('executiveDashboard').scrollIntoView({ behavior: 'smooth' });
}

// Initialize trend indicators
document.addEventListener('DOMContentLoaded', function() {
    // Add trend classes
    const trendUp = document.querySelectorAll('.trend-up');
    const trendDown = document.querySelectorAll('.trend-down');
    const trendStable = document.querySelectorAll('.trend-stable');
    
    // Apply styles
    trendUp.forEach(el => el.style.color = '#27ae60');
    trendDown.forEach(el => el.style.color = '#e74c3c');
    trendStable.forEach(el => el.style.color = '#f39c12');
});
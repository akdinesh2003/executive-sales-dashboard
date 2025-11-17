// ============================================
// CONFIGURATION & INITIALIZATION
// ============================================
Chart.defaults.font.family = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
Chart.defaults.color = '#64748b';
Chart.defaults.responsive = true;
Chart.defaults.maintainAspectRatio = false;

let activityPaused = false;
let darkMode = false;

// ============================================
// TIMESTAMP UPDATE
// ============================================
function updateTimestamp() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('lastUpdate').textContent = timeString;
}
updateTimestamp();
setInterval(updateTimestamp, 60000);

// ============================================
// SPARKLINE DATA & CHARTS
// ============================================
const sparklineData = {
    revenue: [180, 195, 210, 225, 215, 240, 255, 270, 285, 295, 310, 320],
    orders: [1420, 1580, 1650, 1720, 1690, 1780, 1820, 1870, 1910, 1950, 2010, 1847],
    aov: [1127, 1234, 1273, 1309, 1272, 1348, 1401, 1444, 1490, 1513, 1542, 1347],
    conversion: [3.2, 3.3, 3.4, 3.5, 3.4, 3.6, 3.7, 3.8, 3.9, 3.8, 3.9, 3.84],
    customers: [8420, 8950, 9340, 9780, 10120, 10580, 10940, 11320, 11680, 12050, 12420, 12458],
    margin: [44.2, 43.8, 43.5, 43.1, 42.9, 42.7, 42.5, 42.4, 42.3, 42.2, 42.1, 42.3]
};

function createSparkline(canvasId, data, color) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array(data.length).fill(''),
            datasets: [{
                data: data,
                borderColor: color,
                backgroundColor: color + '20',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: false,
            plugins: { legend: { display: false }, tooltip: { enabled: false } },
            scales: { x: { display: false }, y: { display: false } },
            events: []
        }
    });
}

createSparkline('sparklineRevenue', sparklineData.revenue, '#3b82f6');
createSparkline('sparklineOrders', sparklineData.orders, '#8b5cf6');
createSparkline('sparklineAOV', sparklineData.aov, '#06b6d4');
createSparkline('sparklineConversion', sparklineData.conversion, '#10b981');
createSparkline('sparklineCustomers', sparklineData.customers, '#f59e0b');
createSparkline('sparklineMargin', sparklineData.margin, '#ec4899');

// ============================================
// MAIN CHARTS
// ============================================

// Revenue Trend Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
const revenueChart = new Chart(revenueCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: '2024',
            data: [1800, 1950, 2100, 2250, 2150, 2400, 2550, 2700, 2850, 2950, 3100, 3200],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointHoverRadius: 8,
            pointBackgroundColor: '#3b82f6',
            pointBorderColor: 'white',
            pointBorderWidth: 2
        }, {
            label: '2023',
            data: [1650, 1700, 1850, 1950, 2000, 2100, 2200, 2250, 2350, 2450, 2500, 2600],
            borderColor: '#cbd5e1',
            backgroundColor: 'rgba(203, 213, 225, 0.05)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 6
        }, {
            label: 'Target',
            data: [1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000],
            borderColor: '#f59e0b',
            backgroundColor: 'transparent',
            borderWidth: 2,
            borderDash: [8, 4],
            fill: false,
            tension: 0.4,
            pointRadius: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'white',
                titleColor: '#1e293b',
                bodyColor: '#64748b',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ': $' + (context.parsed.y / 1000).toFixed(1) + 'M';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: '#f1f5f9', drawBorder: false },
                ticks: { callback: function(value) { return '$' + (value / 1000) + 'M'; } }
            },
            x: { grid: { display: false, drawBorder: false } }
        },
        interaction: { intersect: false, mode: 'index' }
    }
});

// Category Chart
const categoryCtx = document.getElementById('categoryChart').getContext('2d');
new Chart(categoryCtx, {
    type: 'doughnut',
    data: {
        labels: ['Software', 'Hardware', 'Services', 'Consulting', 'Training'],
        datasets: [{
            data: [35, 25, 20, 12, 8],
            backgroundColor: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'],
            borderWidth: 0,
            hoverOffset: 12
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { padding: 16, usePointStyle: true, pointStyle: 'circle', font: { size: 13 } }
            },
            tooltip: {
                backgroundColor: 'white',
                titleColor: '#1e293b',
                bodyColor: '#64748b',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                padding: 12,
                callbacks: { label: function(context) { return context.label + ': ' + context.parsed + '%'; } }
            }
        }
    }
});

// Region Chart
const regionCtx = document.getElementById('regionChart').getContext('2d');
const regionChart = new Chart(regionCtx, {
    type: 'bar',
    data: {
        labels: ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'],
        datasets: [{
            label: 'Revenue',
            data: [850, 720, 680, 340, 280],
            backgroundColor: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'],
            borderRadius: 8,
            barThickness: 40
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'white',
                titleColor: '#1e293b',
                bodyColor: '#64748b',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                padding: 12,
                callbacks: { label: function(context) { return 'Revenue: $' + context.parsed.y + 'K'; } }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: '#f1f5f9', drawBorder: false },
                ticks: { callback: function(value) { return '$' + value + 'K'; } }
            },
            x: { grid: { display: false, drawBorder: false } }
        }
    }
});

// Forecast Chart
const forecastCtx = document.getElementById('forecastChart').getContext('2d');
new Chart(forecastCtx, {
    type: 'line',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
        datasets: [{
            label: 'Projected Revenue',
            data: [620, 680, 710, 750, 780],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#3b82f6',
            pointBorderColor: 'white',
            pointBorderWidth: 2
        }, {
            label: 'Confidence Range',
            data: [580, 640, 670, 710, 740],
            borderColor: '#cbd5e1',
            backgroundColor: 'rgba(203, 213, 225, 0.2)',
            borderWidth: 1,
            borderDash: [5, 5],
            fill: '+1',
            tension: 0.4,
            pointRadius: 0
        }, {
            label: 'Upper Bound',
            data: [660, 720, 750, 790, 820],
            borderColor: '#cbd5e1',
            backgroundColor: 'transparent',
            borderWidth: 1,
            borderDash: [5, 5],
            fill: false,
            tension: 0.4,
            pointRadius: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'white',
                titleColor: '#1e293b',
                bodyColor: '#64748b',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function(context) {
                        if (context.datasetIndex === 0) return 'Projected: $' + context.parsed.y + 'K';
                        return null;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: '#f1f5f9', drawBorder: false },
                ticks: { callback: function(value) { return '$' + value + 'K'; } }
            },
            x: { grid: { display: false, drawBorder: false } }
        }
    }
});

// ============================================
// FUNNEL CHART
// ============================================
const funnelCtx = document.getElementById('funnelChart').getContext('2d');
new Chart(funnelCtx, {
    type: 'bar',
    data: {
        labels: ['Visitors', 'Leads', 'Qualified', 'Proposals', 'Closed'],
        datasets: [{
            label: 'Count',
            data: [48000, 12400, 5800, 2340, 1847],
            backgroundColor: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'],
            borderRadius: 8
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'white',
                titleColor: '#1e293b',
                bodyColor: '#64748b',
                borderColor: '#e2e8f0',
                borderWidth: 1,
                padding: 12
            }
        },
        scales: {
            x: { grid: { color: '#f1f5f9', drawBorder: false } },
            y: { grid: { display: false, drawBorder: false } }
        }
    }
});

// ============================================
// GAUGE CHARTS
// ============================================
function createGauge(canvasId, value, max, color) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    const percentage = (value / max) * 100;
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [value, max - value],
                backgroundColor: [color, '#f1f5f9'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            rotation: -90,
            circumference: 180,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            }
        },
        plugins: [{
            id: 'gaugeText',
            afterDraw: (chart) => {
                const { ctx, chartArea: { width, height } } = chart;
                ctx.save();
                ctx.font = 'bold 18px sans-serif';
                ctx.fillStyle = color;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(percentage.toFixed(0) + '%', width / 2, height / 2 + 10);
                ctx.restore();
            }
        }]
    });
}

createGauge('gaugeRevenue', 2487, 3000, '#3b82f6');
createGauge('gaugeOrders', 1847, 2000, '#8b5cf6');
createGauge('gaugeCustomers', 12458, 15000, '#10b981');

// ============================================
// HEATMAP GENERATION
// ============================================
function generateHeatmap() {
    const heatmapGrid = document.getElementById('heatmapGrid');
    heatmapGrid.innerHTML = '';
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weeks = 4;
    
    for (let week = 0; week < weeks; week++) {
        for (let day = 0; day < 7; day++) {
            const value = Math.floor(Math.random() * 6);
            const cell = document.createElement('div');
            cell.className = `heatmap-cell level-${value}`;
            cell.textContent = Math.floor(Math.random() * 50) + 10;
            cell.title = `${days[day]} - Week ${week + 1}: ${cell.textContent} sales`;
            heatmapGrid.appendChild(cell);
        }
    }
}

generateHeatmap();

// ============================================
// LIVE ACTIVITY FEED
// ============================================
const activities = [
    { type: 'sale', title: 'New Sale', description: 'Enterprise Suite Pro - $12,450', icon: 'fa-dollar-sign' },
    { type: 'order', title: 'Order Placed', description: 'Analytics Platform - 5 licenses', icon: 'fa-shopping-cart' },
    { type: 'customer', title: 'New Customer', description: 'Acme Corp signed up', icon: 'fa-user-plus' },
    { type: 'sale', title: 'Large Deal', description: 'Cloud Storage Plus - $28,900', icon: 'fa-dollar-sign' },
    { type: 'alert', title: 'Low Stock Alert', description: 'Network Infrastructure running low', icon: 'fa-exclamation-triangle' },
    { type: 'order', title: 'Order Shipped', description: 'Security Bundle to TechStart Inc', icon: 'fa-truck' },
    { type: 'customer', title: 'Customer Milestone', description: 'GlobalTech reached 1000 users', icon: 'fa-trophy' },
    { type: 'sale', title: 'Upsell Success', description: 'Collaboration Tools upgrade - $8,200', icon: 'fa-arrow-up' }
];

function addActivity() {
    if (activityPaused) return;
    
    const activityList = document.getElementById('activityList');
    const activity = activities[Math.floor(Math.random() * activities.length)];
    const now = new Date();
    const timeAgo = 'Just now';
    
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    activityItem.innerHTML = `
        <div class="activity-icon ${activity.type}">
            <i class="fas ${activity.icon}"></i>
        </div>
        <div class="activity-details">
            <div class="activity-title">${activity.title}</div>
            <div class="activity-description">${activity.description}</div>
            <div class="activity-time">${timeAgo}</div>
        </div>
    `;
    
    activityList.insertBefore(activityItem, activityList.firstChild);
    
    // Keep only last 10 activities
    while (activityList.children.length > 10) {
        activityList.removeChild(activityList.lastChild);
    }
}

// Add initial activities
for (let i = 0; i < 5; i++) {
    setTimeout(() => addActivity(), i * 500);
}

// Add new activity every 5 seconds
setInterval(addActivity, 5000);

// ============================================
// EVENT LISTENERS
// ============================================

// Refresh Button
document.getElementById('refreshBtn').addEventListener('click', function() {
    this.querySelector('i').style.transform = 'rotate(360deg)';
    this.querySelector('i').style.transition = 'transform 0.6s ease';
    setTimeout(() => {
        this.querySelector('i').style.transform = '';
        updateTimestamp();
        animateKPIValues();
        generateHeatmap();
    }, 600);
});

// Theme Toggle
document.getElementById('themeToggle').addEventListener('click', function() {
    darkMode = !darkMode;
    document.body.classList.toggle('dark-mode');
    const icon = this.querySelector('i');
    icon.className = darkMode ? 'fas fa-sun' : 'fas fa-moon';
});

// Fullscreen Toggle
document.getElementById('fullscreenBtn').addEventListener('click', function() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
        this.querySelector('i').className = 'fas fa-compress';
    } else {
        document.exitFullscreen();
        this.querySelector('i').className = 'fas fa-expand';
    }
});

// Notification Panel
document.getElementById('notificationBtn').addEventListener('click', function() {
    document.getElementById('notificationPanel').classList.add('active');
    this.querySelector('.notification-badge').style.display = 'none';
});

document.querySelector('.notification-close').addEventListener('click', function() {
    document.getElementById('notificationPanel').classList.remove('active');
});

// Export Modal
document.getElementById('exportBtn').addEventListener('click', function() {
    document.getElementById('exportModal').classList.add('active');
});

document.querySelector('.modal-close').addEventListener('click', function() {
    document.getElementById('exportModal').classList.remove('active');
});

document.getElementById('cancelExport').addEventListener('click', function() {
    document.getElementById('exportModal').classList.remove('active');
});

document.getElementById('confirmExport').addEventListener('click', function() {
    const format = document.getElementById('exportFormat').value;
    const options = Array.from(document.querySelectorAll('.export-option input:checked'))
        .map(cb => cb.parentElement.textContent.trim());
    
    console.log('Exporting:', { format, options });
    
    // Show loading state
    this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Exporting...';
    this.disabled = true;
    
    setTimeout(() => {
        // Perform actual export
        performExport(format, options);
        
        this.innerHTML = '<i class="fas fa-check"></i> Exported!';
        setTimeout(() => {
            document.getElementById('exportModal').classList.remove('active');
            this.innerHTML = '<i class="fas fa-download"></i> Export';
            this.disabled = false;
        }, 1000);
    }, 1000);
});

// Close modal on outside click
document.getElementById('exportModal').addEventListener('click', function(e) {
    if (e.target === this) {
        this.classList.remove('active');
    }
});

// Pause Activity Feed
document.getElementById('pauseActivity').addEventListener('click', function() {
    activityPaused = !activityPaused;
    const icon = this.querySelector('i');
    icon.className = activityPaused ? 'fas fa-play' : 'fas fa-pause';
    this.style.background = activityPaused ? '#fef3c7' : '';
});

// Time Range Filter
document.getElementById('timeRange').addEventListener('change', function(e) {
    console.log('Time range changed to:', e.target.value);
    updateDashboardByTimeRange(e.target.value);
    animateKPIValues();
    
    if (e.target.value === 'custom') {
        alert('Custom date range picker would open here');
    }
});

// Region Filter
document.getElementById('region').addEventListener('change', function(e) {
    console.log('Region changed to:', e.target.value);
    updateDashboardByRegion(e.target.value);
    updateRegionChart(e.target.value);
});

// Region Metric Filter
document.getElementById('regionMetric').addEventListener('change', function(e) {
    updateRegionMetric(e.target.value);
});

// Revenue View Filter (Monthly/Weekly/Daily)
document.getElementById('revenueView').addEventListener('change', function(e) {
    console.log('Revenue view changed to:', e.target.value);
    updateRevenueChartView(e.target.value);
});

// Heatmap Period Filter
document.getElementById('heatmapPeriod').addEventListener('change', function(e) {
    console.log('Heatmap period changed to:', e.target.value);
    generateHeatmap();
});

// Product Search
document.getElementById('productSearch').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const rows = document.querySelectorAll('#productsTable tr');
    
    rows.forEach(row => {
        const productName = row.querySelector('.product-name');
        if (productName) {
            const text = productName.textContent.toLowerCase();
            row.style.display = text.includes(searchTerm) ? '' : 'none';
        }
    });
});

// KPI Card Click Animation
document.querySelectorAll('.kpi-card').forEach(card => {
    card.addEventListener('click', function() {
        const kpiType = this.dataset.kpi;
        console.log('KPI clicked:', kpiType);
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Chart Expand Buttons
document.querySelectorAll('.chart-expand').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const chartContainer = this.closest('.chart-container, .funnel-container');
        const chartTitle = chartContainer.querySelector('h2').textContent;
        
        // Determine which chart to expand
        if (chartContainer.querySelector('#funnelChart')) {
            expandChart('funnel', chartTitle);
        } else if (chartContainer.querySelector('#categoryChart')) {
            expandChart('category', chartTitle);
        }
    });
});

// ============================================
// HELPER FUNCTIONS
// ============================================

function animateKPIValues() {
    const kpiCards = document.querySelectorAll('.kpi-card');
    kpiCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transform = 'scale(1.05)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 200);
        }, index * 100);
    });
}

function updateRegionChart(region) {
    const data = {
        all: [850, 720, 680, 340, 280],
        north: [850, 0, 0, 0, 0],
        europe: [0, 720, 0, 0, 0],
        asia: [0, 0, 680, 0, 0],
        latam: [0, 0, 0, 340, 0],
        mena: [0, 0, 0, 0, 280]
    };
    
    regionChart.data.datasets[0].data = data[region] || data.all;
    regionChart.update('active');
}

function updateRegionMetric(metric) {
    const metrics = {
        revenue: [850, 720, 680, 340, 280],
        orders: [2340, 1980, 1870, 940, 770],
        growth: [15, 12, 24, 18, 10]
    };
    
    regionChart.data.datasets[0].data = metrics[metric];
    regionChart.options.scales.y.ticks.callback = function(value) {
        if (metric === 'growth') return value + '%';
        if (metric === 'revenue') return '$' + value + 'K';
        return value;
    };
    regionChart.update('active');
}

// ============================================
// DATA SETS FOR DIFFERENT TIME RANGES
// ============================================
const timeRangeData = {
    today: {
        revenue: '$187,450',
        orders: '142',
        aov: '$1,320',
        conversion: '4.2%',
        customers: '856',
        margin: '43.1%',
        revenueChange: '+8.2%',
        ordersChange: '+12.4%',
        aovChange: '-3.5%',
        conversionChange: '+1.2%',
        customersChange: '+18.7%',
        marginChange: '-0.8%'
    },
    week: {
        revenue: '$1,124,680',
        orders: '847',
        aov: '$1,328',
        conversion: '3.9%',
        customers: '5,234',
        margin: '42.8%',
        revenueChange: '+10.3%',
        ordersChange: '+9.1%',
        aovChange: '+1.2%',
        conversionChange: '+0.6%',
        customersChange: '+14.5%',
        marginChange: '-0.5%'
    },
    month: {
        revenue: '$2,487,350',
        orders: '1,847',
        aov: '$1,347',
        conversion: '3.84%',
        customers: '12,458',
        margin: '42.3%',
        revenueChange: '+12.5%',
        ordersChange: '+8.3%',
        aovChange: '+3.8%',
        conversionChange: '+0.4%',
        customersChange: '+15.2%',
        marginChange: '-1.2%'
    },
    quarter: {
        revenue: '$7,234,920',
        orders: '5,421',
        aov: '$1,334',
        conversion: '3.7%',
        customers: '34,567',
        margin: '43.5%',
        revenueChange: '+15.8%',
        ordersChange: '+11.2%',
        aovChange: '+4.1%',
        conversionChange: '+0.8%',
        customersChange: '+19.3%',
        marginChange: '+0.3%'
    },
    year: {
        revenue: '$28,945,780',
        orders: '21,543',
        aov: '$1,344',
        conversion: '3.6%',
        customers: '128,934',
        margin: '43.8%',
        revenueChange: '+18.4%',
        ordersChange: '+14.7%',
        aovChange: '+3.2%',
        conversionChange: '+0.5%',
        customersChange: '+22.1%',
        marginChange: '+1.5%'
    }
};

const regionData = {
    all: {
        revenue: '$2,487,350',
        orders: '1,847',
        multiplier: 1
    },
    north: {
        revenue: '$850,000',
        orders: '634',
        multiplier: 0.34
    },
    europe: {
        revenue: '$720,000',
        orders: '536',
        multiplier: 0.29
    },
    asia: {
        revenue: '$680,000',
        orders: '506',
        multiplier: 0.27
    },
    latam: {
        revenue: '$340,000',
        orders: '253',
        multiplier: 0.14
    },
    mena: {
        revenue: '$280,000',
        orders: '208',
        multiplier: 0.11
    }
};

// ============================================
// UPDATE DASHBOARD BY TIME RANGE
// ============================================
function updateDashboardByTimeRange(timeRange) {
    const data = timeRangeData[timeRange] || timeRangeData.month;
    
    // Update KPI values
    document.getElementById('totalRevenue').textContent = data.revenue;
    document.getElementById('totalOrders').textContent = data.orders;
    document.getElementById('avgOrder').textContent = data.aov;
    document.getElementById('conversionRate').textContent = data.conversion;
    document.getElementById('activeCustomers').textContent = data.customers;
    document.getElementById('profitMargin').textContent = data.margin;
    
    // Update change indicators
    updateChangeIndicator('totalRevenue', data.revenueChange);
    updateChangeIndicator('totalOrders', data.ordersChange);
    updateChangeIndicator('avgOrder', data.aovChange);
    updateChangeIndicator('conversionRate', data.conversionChange);
    updateChangeIndicator('activeCustomers', data.customersChange);
    updateChangeIndicator('profitMargin', data.marginChange);
    
    // Update charts based on time range
    updateChartsForTimeRange(timeRange);
    
    // Show notification
    showNotification(`Dashboard updated to show ${timeRange} data`);
}

// ============================================
// UPDATE DASHBOARD BY REGION
// ============================================
function updateDashboardByRegion(region) {
    const data = regionData[region] || regionData.all;
    const baseData = timeRangeData.month;
    
    // Calculate region-specific values
    const multiplier = data.multiplier;
    
    document.getElementById('totalRevenue').textContent = data.revenue;
    document.getElementById('totalOrders').textContent = data.orders;
    
    // Recalculate other metrics based on region
    const aov = parseInt(data.revenue.replace(/[$,]/g, '')) / parseInt(data.orders);
    document.getElementById('avgOrder').textContent = '$' + Math.round(aov).toLocaleString();
    
    const customers = Math.round(12458 * multiplier);
    document.getElementById('activeCustomers').textContent = customers.toLocaleString();
    
    // Show notification
    const regionNames = {
        all: 'All Regions',
        north: 'North America',
        europe: 'Europe',
        asia: 'Asia Pacific',
        latam: 'Latin America',
        mena: 'Middle East & Africa'
    };
    showNotification(`Filtered by: ${regionNames[region]}`);
}

// ============================================
// UPDATE CHANGE INDICATORS
// ============================================
function updateChangeIndicator(elementId, changeValue) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const card = element.closest('.kpi-card');
    const changeSpan = card.querySelector('.kpi-change');
    
    if (changeSpan) {
        const isPositive = changeValue.startsWith('+');
        const isNegative = changeValue.startsWith('-');
        
        changeSpan.className = 'kpi-change';
        if (isPositive) changeSpan.classList.add('positive');
        if (isNegative) changeSpan.classList.add('negative');
        
        const icon = changeSpan.querySelector('i');
        if (icon) {
            icon.className = isPositive ? 'fas fa-arrow-up' : 'fas fa-arrow-down';
        }
        
        // Update text after icon
        const textNode = Array.from(changeSpan.childNodes).find(node => node.nodeType === 3);
        if (textNode) {
            textNode.textContent = ' ' + changeValue + ' MoM';
        }
    }
}

// ============================================
// UPDATE CHARTS FOR TIME RANGE
// ============================================
function updateChartsForTimeRange(timeRange) {
    let newLabels, newData2024, newData2023, newTarget;
    
    switch(timeRange) {
        case 'today':
            newLabels = ['12AM', '3AM', '6AM', '9AM', '12PM', '3PM', '6PM', '9PM'];
            newData2024 = [12, 18, 25, 42, 68, 85, 92, 78];
            newData2023 = [10, 15, 22, 38, 62, 78, 85, 72];
            newTarget = [15, 20, 28, 45, 70, 88, 95, 80];
            break;
        case 'week':
            newLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            newData2024 = [145, 168, 182, 195, 210, 178, 156];
            newData2023 = [132, 155, 168, 178, 192, 165, 142];
            newTarget = [150, 170, 185, 200, 215, 180, 160];
            break;
        case 'quarter':
            newLabels = ['Month 1', 'Month 2', 'Month 3'];
            newData2024 = [2200, 2450, 2585];
            newData2023 = [2050, 2280, 2410];
            newTarget = [2300, 2500, 2600];
            break;
        case 'year':
            newLabels = ['Q1', 'Q2', 'Q3', 'Q4'];
            newData2024 = [6850, 7240, 7580, 7276];
            newData2023 = [6420, 6780, 7120, 6850];
            newTarget = [7000, 7400, 7600, 7500];
            break;
        default: // month
            newLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            newData2024 = [1800, 1950, 2100, 2250, 2150, 2400, 2550, 2700, 2850, 2950, 3100, 3200];
            newData2023 = [1650, 1700, 1850, 1950, 2000, 2100, 2200, 2250, 2350, 2450, 2500, 2600];
            newTarget = [1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000];
    }
    
    revenueChart.data.labels = newLabels;
    revenueChart.data.datasets[0].data = newData2024;
    revenueChart.data.datasets[1].data = newData2023;
    revenueChart.data.datasets[2].data = newTarget;
    revenueChart.update('active');
}

// ============================================
// UPDATE REVENUE CHART VIEW (Monthly/Weekly/Daily)
// ============================================
function updateRevenueChartView(view) {
    let newLabels, newData2024, newData2023, newTarget;
    
    switch(view) {
        case 'daily':
            // Last 30 days
            newLabels = [];
            newData2024 = [];
            newData2023 = [];
            newTarget = [];
            
            for (let i = 30; i >= 1; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                newLabels.push(date.getDate());
                
                // Generate realistic daily data with some variation
                const baseValue = 80 + Math.random() * 40;
                newData2024.push(Math.round(baseValue + (30 - i) * 1.5));
                newData2023.push(Math.round(baseValue * 0.85 + (30 - i) * 1.2));
                newTarget.push(Math.round(baseValue + (30 - i) * 1.3));
            }
            break;
            
        case 'weekly':
            // Last 12 weeks
            newLabels = [];
            newData2024 = [];
            newData2023 = [];
            newTarget = [];
            
            for (let i = 12; i >= 1; i--) {
                newLabels.push('W' + (13 - i));
                const baseValue = 600 + Math.random() * 200;
                newData2024.push(Math.round(baseValue + (12 - i) * 50));
                newData2023.push(Math.round(baseValue * 0.88 + (12 - i) * 40));
                newTarget.push(Math.round(baseValue + (12 - i) * 45));
            }
            break;
            
        case 'monthly':
        default:
            // 12 months
            newLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            newData2024 = [1800, 1950, 2100, 2250, 2150, 2400, 2550, 2700, 2850, 2950, 3100, 3200];
            newData2023 = [1650, 1700, 1850, 1950, 2000, 2100, 2200, 2250, 2350, 2450, 2500, 2600];
            newTarget = [1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000];
            break;
    }
    
    revenueChart.data.labels = newLabels;
    revenueChart.data.datasets[0].data = newData2024;
    revenueChart.data.datasets[1].data = newData2023;
    revenueChart.data.datasets[2].data = newTarget;
    
    // Smooth animation
    revenueChart.update('active');
    
    showNotification(`Revenue chart updated to ${view} view`);
}

// ============================================
// SHOW NOTIFICATION TOAST
// ============================================
function showNotification(message) {
    // Create toast notification
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: white;
        padding: 16px 24px;
        border-radius: 10px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInRight 0.3s ease;
        font-size: 14px;
        color: #1e293b;
        font-weight: 500;
    `;
    
    toast.innerHTML = `
        <i class="fas fa-check-circle" style="color: #10b981; font-size: 18px;"></i>
        ${message}
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// ============================================
// EXPORT FUNCTIONALITY
// ============================================
function performExport(format, options) {
    switch(format) {
        case 'pdf':
            exportAsPDF(options);
            break;
        case 'excel':
            exportAsExcel(options);
            break;
        case 'csv':
            exportAsCSV(options);
            break;
        case 'json':
            exportAsJSON(options);
            break;
    }
}

function exportAsJSON(options) {
    const data = {
        exportDate: new Date().toISOString(),
        timeRange: document.getElementById('timeRange').value,
        region: document.getElementById('region').value,
        kpis: {
            totalRevenue: document.getElementById('totalRevenue').textContent,
            totalOrders: document.getElementById('totalOrders').textContent,
            avgOrderValue: document.getElementById('avgOrder').textContent,
            conversionRate: document.getElementById('conversionRate').textContent,
            activeCustomers: document.getElementById('activeCustomers').textContent,
            profitMargin: document.getElementById('profitMargin').textContent
        },
        products: [],
        regionalData: {
            'North America': 850,
            'Europe': 720,
            'Asia Pacific': 680,
            'Latin America': 340,
            'Middle East': 280
        },
        categoryBreakdown: {
            'Software': 35,
            'Hardware': 25,
            'Services': 20,
            'Consulting': 12,
            'Training': 8
        }
    };
    
    // Get product data from table
    const productRows = document.querySelectorAll('#productsTable tr');
    productRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length > 0) {
            data.products.push({
                rank: cells[0].textContent,
                name: row.querySelector('.product-name')?.textContent || '',
                category: row.querySelector('.product-category')?.textContent || '',
                revenue: cells[2].textContent,
                units: cells[3].textContent,
                growth: cells[4].textContent.trim(),
                status: row.querySelector('.status-badge')?.textContent || ''
            });
        }
    });
    
    const jsonString = JSON.stringify(data, null, 2);
    downloadFile(jsonString, 'dashboard-export.json', 'application/json');
    showNotification('Dashboard exported as JSON');
}

function exportAsCSV(options) {
    let csv = 'Sales Dashboard Export\n';
    csv += 'Export Date,' + new Date().toLocaleString() + '\n\n';
    
    // KPI Data
    csv += 'KPI Metrics\n';
    csv += 'Metric,Value\n';
    csv += 'Total Revenue,' + document.getElementById('totalRevenue').textContent + '\n';
    csv += 'Total Orders,' + document.getElementById('totalOrders').textContent + '\n';
    csv += 'Avg Order Value,' + document.getElementById('avgOrder').textContent + '\n';
    csv += 'Conversion Rate,' + document.getElementById('conversionRate').textContent + '\n';
    csv += 'Active Customers,' + document.getElementById('activeCustomers').textContent + '\n';
    csv += 'Profit Margin,' + document.getElementById('profitMargin').textContent + '\n\n';
    
    // Product Data
    csv += 'Top Products\n';
    csv += 'Rank,Product,Category,Revenue,Units,Growth,Status\n';
    
    const productRows = document.querySelectorAll('#productsTable tr');
    productRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length > 0) {
            const rank = cells[0].textContent;
            const name = row.querySelector('.product-name')?.textContent || '';
            const category = row.querySelector('.product-category')?.textContent || '';
            const revenue = cells[2].textContent;
            const units = cells[3].textContent;
            const growth = cells[4].textContent.trim().replace(/,/g, '');
            const status = row.querySelector('.status-badge')?.textContent || '';
            csv += `${rank},"${name}",${category},${revenue},${units},"${growth}",${status}\n`;
        }
    });
    
    // Regional Data
    csv += '\nRegional Performance\n';
    csv += 'Region,Revenue (K)\n';
    csv += 'North America,850\n';
    csv += 'Europe,720\n';
    csv += 'Asia Pacific,680\n';
    csv += 'Latin America,340\n';
    csv += 'Middle East,280\n';
    
    downloadFile(csv, 'dashboard-export.csv', 'text/csv');
    showNotification('Dashboard exported as CSV');
}

function exportAsExcel(options) {
    // Create Excel-compatible HTML table
    let html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">';
    html += '<head><meta charset="UTF-8"><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet>';
    html += '<x:Name>Dashboard</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet>';
    html += '</x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body>';
    
    html += '<h1>Sales Dashboard Export</h1>';
    html += '<p>Export Date: ' + new Date().toLocaleString() + '</p><br>';
    
    // KPI Table
    html += '<h2>KPI Metrics</h2>';
    html += '<table border="1" cellpadding="5" cellspacing="0">';
    html += '<tr><th>Metric</th><th>Value</th></tr>';
    html += '<tr><td>Total Revenue</td><td>' + document.getElementById('totalRevenue').textContent + '</td></tr>';
    html += '<tr><td>Total Orders</td><td>' + document.getElementById('totalOrders').textContent + '</td></tr>';
    html += '<tr><td>Avg Order Value</td><td>' + document.getElementById('avgOrder').textContent + '</td></tr>';
    html += '<tr><td>Conversion Rate</td><td>' + document.getElementById('conversionRate').textContent + '</td></tr>';
    html += '<tr><td>Active Customers</td><td>' + document.getElementById('activeCustomers').textContent + '</td></tr>';
    html += '<tr><td>Profit Margin</td><td>' + document.getElementById('profitMargin').textContent + '</td></tr>';
    html += '</table><br><br>';
    
    // Products Table
    html += '<h2>Top Products</h2>';
    html += '<table border="1" cellpadding="5" cellspacing="0">';
    html += '<tr><th>Rank</th><th>Product</th><th>Category</th><th>Revenue</th><th>Units</th><th>Growth</th><th>Status</th></tr>';
    
    const productRows = document.querySelectorAll('#productsTable tr');
    productRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length > 0) {
            html += '<tr>';
            html += '<td>' + cells[0].textContent + '</td>';
            html += '<td>' + (row.querySelector('.product-name')?.textContent || '') + '</td>';
            html += '<td>' + (row.querySelector('.product-category')?.textContent || '') + '</td>';
            html += '<td>' + cells[2].textContent + '</td>';
            html += '<td>' + cells[3].textContent + '</td>';
            html += '<td>' + cells[4].textContent.trim() + '</td>';
            html += '<td>' + (row.querySelector('.status-badge')?.textContent || '') + '</td>';
            html += '</tr>';
        }
    });
    html += '</table><br><br>';
    
    // Regional Table
    html += '<h2>Regional Performance</h2>';
    html += '<table border="1" cellpadding="5" cellspacing="0">';
    html += '<tr><th>Region</th><th>Revenue (K)</th></tr>';
    html += '<tr><td>North America</td><td>850</td></tr>';
    html += '<tr><td>Europe</td><td>720</td></tr>';
    html += '<tr><td>Asia Pacific</td><td>680</td></tr>';
    html += '<tr><td>Latin America</td><td>340</td></tr>';
    html += '<tr><td>Middle East</td><td>280</td></tr>';
    html += '</table>';
    
    html += '</body></html>';
    
    downloadFile(html, 'dashboard-export.xls', 'application/vnd.ms-excel');
    showNotification('Dashboard exported as Excel');
}

function exportAsPDF(options) {
    // For PDF, we'll create a printable HTML version
    const printWindow = window.open('', '_blank');
    
    let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Sales Dashboard Export</title>
            <style>
                body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
                h1 { color: #1e293b; border-bottom: 3px solid #3b82f6; padding-bottom: 10px; }
                h2 { color: #475569; margin-top: 30px; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { padding: 12px; text-align: left; border: 1px solid #e2e8f0; }
                th { background: #f1f5f9; font-weight: 600; }
                tr:nth-child(even) { background: #f8fafc; }
                .kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0; }
                .kpi-box { padding: 20px; background: #f8fafc; border-radius: 8px; border-left: 4px solid #3b82f6; }
                .kpi-label { font-size: 12px; color: #64748b; text-transform: uppercase; }
                .kpi-value { font-size: 24px; font-weight: bold; color: #1e293b; margin-top: 5px; }
                .export-info { background: #eff6ff; padding: 15px; border-radius: 8px; margin-bottom: 30px; }
                @media print {
                    body { padding: 20px; }
                    button { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="export-info">
                <strong>Sales Dashboard Export</strong><br>
                Generated: ${new Date().toLocaleString()}<br>
                Time Range: ${document.getElementById('timeRange').value}<br>
                Region: ${document.getElementById('region').options[document.getElementById('region').selectedIndex].text}
            </div>
            
            <h1>📊 Sales Performance Dashboard</h1>
            
            <h2>Key Performance Indicators</h2>
            <div class="kpi-grid">
                <div class="kpi-box">
                    <div class="kpi-label">Total Revenue</div>
                    <div class="kpi-value">${document.getElementById('totalRevenue').textContent}</div>
                </div>
                <div class="kpi-box">
                    <div class="kpi-label">Total Orders</div>
                    <div class="kpi-value">${document.getElementById('totalOrders').textContent}</div>
                </div>
                <div class="kpi-box">
                    <div class="kpi-label">Avg Order Value</div>
                    <div class="kpi-value">${document.getElementById('avgOrder').textContent}</div>
                </div>
                <div class="kpi-box">
                    <div class="kpi-label">Conversion Rate</div>
                    <div class="kpi-value">${document.getElementById('conversionRate').textContent}</div>
                </div>
                <div class="kpi-box">
                    <div class="kpi-label">Active Customers</div>
                    <div class="kpi-value">${document.getElementById('activeCustomers').textContent}</div>
                </div>
                <div class="kpi-box">
                    <div class="kpi-label">Profit Margin</div>
                    <div class="kpi-value">${document.getElementById('profitMargin').textContent}</div>
                </div>
            </div>
            
            <h2>Top Performing Products</h2>
            <table>
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Revenue</th>
                        <th>Units</th>
                        <th>Growth</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    const productRows = document.querySelectorAll('#productsTable tr');
    productRows.forEach(row => {
        const cells = row.querySelectorAll('td');
        if (cells.length > 0) {
            html += '<tr>';
            html += '<td>' + cells[0].textContent + '</td>';
            html += '<td>' + (row.querySelector('.product-name')?.textContent || '') + '</td>';
            html += '<td>' + (row.querySelector('.product-category')?.textContent || '') + '</td>';
            html += '<td>' + cells[2].textContent + '</td>';
            html += '<td>' + cells[3].textContent + '</td>';
            html += '<td>' + cells[4].textContent.trim() + '</td>';
            html += '<td>' + (row.querySelector('.status-badge')?.textContent || '') + '</td>';
            html += '</tr>';
        }
    });
    
    html += `
                </tbody>
            </table>
            
            <h2>Regional Performance</h2>
            <table>
                <thead>
                    <tr>
                        <th>Region</th>
                        <th>Revenue</th>
                        <th>Market Share</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>North America</td><td>$850K</td><td>34%</td></tr>
                    <tr><td>Europe</td><td>$720K</td><td>29%</td></tr>
                    <tr><td>Asia Pacific</td><td>$680K</td><td>27%</td></tr>
                    <tr><td>Latin America</td><td>$340K</td><td>14%</td></tr>
                    <tr><td>Middle East</td><td>$280K</td><td>11%</td></tr>
                </tbody>
            </table>
            
            <button onclick="window.print()" style="margin-top: 30px; padding: 12px 24px; background: #3b82f6; color: white; border: none; border-radius: 8px; font-size: 14px; cursor: pointer;">
                🖨️ Print / Save as PDF
            </button>
        </body>
        </html>
    `;
    
    printWindow.document.write(html);
    printWindow.document.close();
    showNotification('PDF preview opened - Use Print to save as PDF');
}

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// EXPAND CHART FUNCTIONALITY
// ============================================
function expandChart(chartType, chartTitle) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.className = 'chart-modal';
    modal.innerHTML = `
        <div class="chart-modal-content">
            <div class="chart-modal-header">
                <h2>${chartTitle}</h2>
                <button class="chart-modal-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="chart-modal-body">
                <canvas id="expanded-${chartType}-chart"></canvas>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Trigger animation
    setTimeout(() => modal.classList.add('active'), 10);
    
    // Create expanded chart
    const ctx = document.getElementById(`expanded-${chartType}-chart`).getContext('2d');
    
    if (chartType === 'funnel') {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Visitors', 'Leads', 'Qualified Leads', 'Proposals Sent', 'Deals Closed'],
                datasets: [{
                    label: 'Count',
                    data: [48000, 12400, 5800, 2340, 1847],
                    backgroundColor: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'],
                    borderRadius: 8
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'white',
                        titleColor: '#1e293b',
                        bodyColor: '#64748b',
                        borderColor: '#e2e8f0',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                const value = context.parsed.x;
                                const percentage = ((value / 48000) * 100).toFixed(1);
                                return `Count: ${value.toLocaleString()} (${percentage}%)`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: '#f1f5f9', drawBorder: false },
                        ticks: {
                            callback: function(value) {
                                return (value / 1000).toFixed(0) + 'K';
                            }
                        }
                    },
                    y: {
                        grid: { display: false, drawBorder: false },
                        ticks: { font: { size: 14 } }
                    }
                }
            }
        });
    } else if (chartType === 'category') {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Software', 'Hardware', 'Services', 'Consulting', 'Training'],
                datasets: [{
                    data: [35, 25, 20, 12, 8],
                    backgroundColor: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'],
                    borderWidth: 0,
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle',
                            font: { size: 16 }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'white',
                        titleColor: '#1e293b',
                        bodyColor: '#64748b',
                        borderColor: '#e2e8f0',
                        borderWidth: 1,
                        padding: 16,
                        titleFont: { size: 16 },
                        bodyFont: { size: 14 },
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const revenue = (value / 100 * 2487350).toFixed(0);
                                return [
                                    `${label}: ${value}%`,
                                    `Revenue: $${(revenue / 1000).toFixed(0)}K`
                                ];
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Close button functionality
    const closeBtn = modal.querySelector('.chart-modal-close');
    closeBtn.addEventListener('click', () => closeChartModal(modal));
    
    // Close on overlay click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeChartModal(modal);
        }
    });
    
    // Close on ESC key
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            closeChartModal(modal);
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
}

function closeChartModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
}

console.log('🚀 Dashboard loaded successfully with all features!');
console.log('📊 Features: KPIs, Charts, Filters, Export, Notifications, Dark Mode, Live Feed, Heatmap, Gauges');
console.log('✅ All filters are now fully functional!');
console.log('🔍 Chart expand buttons are now working!');

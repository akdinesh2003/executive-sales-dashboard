# 📊 Executive Sales Dashboard

A modern, interactive, and feature-rich sales performance dashboard built with vanilla JavaScript, Chart.js, and CSS. Designed for business intelligence and real-time data visualization.

![Dashboard Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## ✨ Features

### 📈 Core Analytics
- **6 KPI Cards** with real-time metrics and sparkline trends
- **Revenue Trend Analysis** with year-over-year comparison
- **Category Breakdown** with interactive doughnut charts
- **Regional Performance** with switchable metrics
- **Sales Funnel** visualization with conversion tracking
- **Revenue Forecasting** with confidence intervals

### 🎯 Interactive Features
- ✅ **Dynamic Filters** - Time range (Today/Week/Month/Quarter/Year) and region filters
- ✅ **Chart View Switcher** - Toggle between Monthly/Weekly/Daily views
- ✅ **Real-time Activity Feed** - Live sales updates every 5 seconds
- ✅ **Sales Heatmap** - 28-day visual calendar
- ✅ **Performance Gauges** - Circular progress indicators
- ✅ **Top Sales Leaderboard** - Ranked team performance

### 🔧 Advanced Functionality
- **Export Options** - PDF, Excel, CSV, and JSON formats
- **Dark/Light Mode** - Theme toggle with smooth transitions
- **Fullscreen Mode** - Expand dashboard to full screen
- **Notification Panel** - Slide-in alerts and insights
- **Chart Expansion** - View charts in full-screen modals
- **Product Search** - Real-time table filtering
- **Responsive Design** - Works on all devices

### 📊 Data Visualization
- Line charts with multiple datasets
- Doughnut/Pie charts with legends
- Horizontal bar charts for funnels
- Gauge charts for goal tracking
- Sparklines for trend indicators
- Heatmaps for time-based data

## 🚀 Quick Start

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/executive-sales-dashboard.git
cd executive-sales-dashboard
```

2. Open `index.html` in your browser:
```bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
```

That's it! No build process or dependencies required.

## 📁 Project Structure

```
executive-sales-dashboard/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## 🎨 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid & Flexbox
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Chart.js** - Data visualization library
- **Font Awesome** - Icon library

## 💡 Key Features Explained

### Time Range Filtering
Switch between different time periods to see how metrics change:
- **Today** - Hourly breakdown
- **Week** - Daily performance
- **Month** - Monthly trends (default)
- **Quarter** - 3-month overview
- **Year** - Quarterly summary

### Export Functionality
Export your dashboard data in multiple formats:
- **PDF** - Print-ready report with all metrics
- **Excel** - Spreadsheet with formatted tables
- **CSV** - Raw data for analysis
- **JSON** - Structured data for developers

### Real-time Updates
- Activity feed updates every 5 seconds
- Pause/play control for activity stream
- Live timestamp updates
- Animated data transitions

## 🎯 Use Cases

- **Sales Teams** - Track performance and quotas
- **Executives** - High-level business overview
- **Marketing** - Campaign performance analysis
- **Product Managers** - Product category insights
- **Regional Managers** - Geographic performance tracking

## 🔧 Customization

### Changing Data
Edit the data objects in `script.js`:

```javascript
const timeRangeData = {
    month: {
        revenue: '$2,487,350',
        orders: '1,847',
        // ... your data
    }
};
```

### Styling
Modify colors and themes in `styles.css`:

```css
:root {
    --primary-color: #3b82f6;
    --secondary-color: #8b5cf6;
    /* ... your colors */
}
```

### Adding Charts
Use Chart.js to add new visualizations:

```javascript
new Chart(ctx, {
    type: 'bar',
    data: { /* your data */ },
    options: { /* your options */ }
});
```

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- 💻 Desktop (1920px+)
- 💻 Laptop (1366px - 1920px)
- 📱 Tablet (768px - 1366px)
- 📱 Mobile (320px - 768px)

## 🌙 Dark Mode

Toggle between light and dark themes with the moon/sun icon in the header. Theme preference is applied instantly with smooth transitions.

## 🎭 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- [Chart.js](https://www.chartjs.org/) - Beautiful charts
- [Font Awesome](https://fontawesome.com/) - Icon library
- Inspired by Tableau and modern BI tools

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/executive-sales-dashboard](https://github.com/yourusername/executive-sales-dashboard)

---

⭐ **Star this repo if you find it helpful!**

Made with ❤️ for the business intelligence community

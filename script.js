// Initialize Charts and Animations
document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Setup Chart.js
    if (typeof Chart !== 'undefined') {
        Chart.defaults.color = '#c5c6c7';
        Chart.defaults.font.family = "'Outfit', sans-serif";

        // Response Time Chart
        const ctxResponse = document.getElementById('responseChart');
        if (ctxResponse) {
            new Chart(ctxResponse, {
                type: 'line',
                data: {
                    labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25'],
                    datasets: [{
                        label: 'Response Time (ms)',
                        data: [320, 310, 450, 340, 330, 340],
                        borderColor: '#66fcf1',
                        backgroundColor: 'rgba(102, 252, 241, 0.1)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#b026ff',
                        pointBorderColor: '#fff',
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                            labels: {
                                color: '#c5c6c7'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(255,255,255,0.05)'
                            },
                            ticks: {
                                color: '#888'
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(255,255,255,0.05)'
                            },
                            ticks: {
                                color: '#888'
                            }
                        }
                    }
                }
            });
            // Fix container height for responsiveness
            ctxResponse.parentElement.style.height = '300px';
        }

        // Intent Chart
        const ctxIntent = document.getElementById('intentChart');
        if (ctxIntent) {
            new Chart(ctxIntent, {
                type: 'doughnut',
                data: {
                    labels: ['Support', 'Sales', 'General', 'Fallbacks'],
                    datasets: [{
                        data: [45, 25, 20, 10],
                        backgroundColor: [
                            '#66fcf1',
                            '#b026ff',
                            '#45a29e',
                            '#ff4c4c'
                        ],
                        borderWidth: 0,
                        hoverOffset: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#c5c6c7',
                                padding: 20
                            }
                        }
                    },
                    cutout: '75%'
                }
            });
            // Fix container height for responsiveness
            ctxIntent.parentElement.style.height = '300px';
        }
    }

    // Randomize dashboard stats to simulate real-time updates
    const usersStat = document.getElementById('stat-users');
    const latencyStat = document.getElementById('stat-latency');
    
    if (usersStat && latencyStat) {
        setInterval(() => {
            // Update users
            let currentUsers = parseInt(usersStat.innerText.replace(/,/g, ''));
            const change = Math.floor(Math.random() * 15) - 7; // Random change -7 to +7
            currentUsers = Math.max(100, currentUsers + change);
            usersStat.innerText = currentUsers.toLocaleString();
            
            // Pop effect
            usersStat.style.transform = 'scale(1.1)';
            usersStat.style.textShadow = '0 0 20px #66fcf1';
            setTimeout(() => {
                usersStat.style.transform = 'scale(1)';
                usersStat.style.textShadow = '0 0 10px rgba(102,252,241,0.5)';
            }, 300);
            
            // Update latency
            let currentLatency = parseInt(latencyStat.innerText);
            const lchange = Math.floor(Math.random() * 21) - 10; // -10 to +10
            currentLatency = Math.max(150, currentLatency + lchange);
            latencyStat.innerText = currentLatency + 'ms';
            
            // Pop effect
            latencyStat.style.transform = 'scale(1.1)';
            latencyStat.style.textShadow = '0 0 20px #b026ff';
            setTimeout(() => {
                latencyStat.style.transform = 'scale(1)';
                latencyStat.style.textShadow = '0 0 10px rgba(176,38,255,0.5)';
            }, 300);
            
            // Random error rate spike check (rare)
            const errorStat = document.getElementById('stat-error');
            if (errorStat) {
                if (Math.random() > 0.9) {
                    const spike = (0.5 + Math.random() * 2).toFixed(1);
                    errorStat.innerText = spike + '%';
                    errorStat.style.transform = 'scale(1.1)';
                    errorStat.style.textShadow = '0 0 20px #ff4c4c';
                    setTimeout(() => {
                        errorStat.style.transform = 'scale(1)';
                        errorStat.style.textShadow = 'none';
                    }, 300);
                } else {
                    // Normalize
                    const normal = (0.2 + Math.random() * 0.8).toFixed(1);
                    errorStat.innerText = normal + '%';
                }
            }
        }, 3500);
    }
});

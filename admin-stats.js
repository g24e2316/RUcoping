
(function(){
    function $(sel){ return document.querySelector(sel); }

    function parseStat(selector){
        const el = $(selector);
        if (!el) return null;
        const n = parseInt(el.textContent.replace(/[^0-9\-]/g,''), 10);
        return Number.isFinite(n) ? n : null;
    }

    function ready(fn){
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    }

    ready(function(){
        if (typeof Chart === 'undefined') {
            console.warn('Chart.js not loaded — charts will not render.');
            return;
        }

        // Example data for reports by month
        const reportsCtx = document.getElementById('reportsByMonth');
        if (reportsCtx){
            const labels = (function(){
                const d = new Date();
                const labels = [];
                for (let i=5;i>=0;i--){
                    const dt = new Date(d.getFullYear(), d.getMonth() - i, 1);
                    labels.push(dt.toLocaleString(undefined, { month: 'short', year: 'numeric' }));
                }
                return labels;
            })();

            const reportsData = [2,1,3,4,2,3]; // placeholder — replace with real data

            new Chart(reportsCtx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Reports',
                        data: reportsData,
                        backgroundColor: 'rgba(183,78,213,0.85)'
                    }]
                },
                options: {
                    responsive: true,
                    plugins: { legend: { display: false } },
                    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
                }
            });
        }

        // Appointments trend (past 8 weeks)
        const apptCtx = document.getElementById('appointmentsTrend');
        if (apptCtx){
            const labels = [];
            const now = new Date();
            for (let i = 7; i >= 0; i--) {
                const w = new Date(now);
                w.setDate(now.getDate() - i * 7);
                labels.push(w.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }));
            }
            const apptData = [10,12,8,9,11,12,13,12]; // placeholder data

            new Chart(apptCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Appointments',
                        data: apptData,
                        borderColor: '#2B6CB0',
                        backgroundColor: 'rgba(43,108,176,0.12)',
                        fill: true,
                        tension: 0.3,
                        pointRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 2
                            }
                        }
                    }
                }
            });
        }

        // Testimonials status — render as a horizontal bar chart (Approved / Pending / Rejected)
        const pieCtx = document.getElementById('testimonialsPie');
        if (pieCtx){
            const pending = parseStat('.card .stat-number') || 5;
            const approved = 18; // sample
            const rejected = 2; // sample

            new Chart(pieCtx, {
                type: 'bar',
                data: {
                    labels: ['Approved','Pending','Rejected'],
                    datasets: [{
                        label: 'Testimonials',
                        data: [approved, pending, rejected],
                        backgroundColor: ['#4CAF50','#FFC107','#B22222']
                    }]
                },
                options: {
                    indexAxis: 'y', // horizontal bars
                    responsive: true,
                    plugins: { legend: { display: false } },
                    scales: { x: { beginAtZero: true, ticks: { stepSize: 1 } } }
                }
            });
        }
    });
})();

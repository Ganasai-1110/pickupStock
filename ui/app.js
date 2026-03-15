// 設置 Chart.js 預設樣式
Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Inter', system-ui, -apple-system, sans-serif";

document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.getElementById('tableBody');
    const searchInput = document.getElementById('searchInput');
    const headers = document.querySelectorAll('th[data-sort]');

    let currentData = [...stockData];
    let sortColumn = '';
    let sortAscending = true;
    let selectedTicker = null;
    let fcfChartInstance = null;

    // 繪製或更新圖表
    const renderChart = (stock) => {
        document.getElementById('chartTitle').textContent = `${stock.name} (${stock.ticker})`;

        const ctx = document.getElementById('fcfChart').getContext('2d');

        if (fcfChartInstance) {
            fcfChartInstance.destroy();
        }

        const historicalFcf = stock.historicalFcf || [];

        if (historicalFcf.length === 0) {
            // 沒有資料時顯示空圖表或提示
            fcfChartInstance = new Chart(ctx, {
                type: 'line',
                data: { labels: ['無歷史資料'], datasets: [] },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                }
            });
            return;
        }

        const labels = historicalFcf.map(item => item.date);
        const dataPoints = historicalFcf.map(item => item.value);

        // 決定線條顏色 (若最新一季小於0則警示紅，否則為藍/靛)
        let latestVal = dataPoints[dataPoints.length - 1];
        let lineColor = latestVal < 0 ? '#ef4444' : '#818cf8';
        let gradientFill = ctx.createLinearGradient(0, 0, 0, 400);

        if (latestVal < 0) {
            gradientFill.addColorStop(0, 'rgba(239, 68, 68, 0.3)');
            gradientFill.addColorStop(1, 'rgba(239, 68, 68, 0.0)');
        } else {
            gradientFill.addColorStop(0, 'rgba(129, 140, 248, 0.3)');
            gradientFill.addColorStop(1, 'rgba(129, 140, 248, 0.0)');
        }

        fcfChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: '自由現金流 (億 TWD)',
                    data: dataPoints,
                    borderColor: lineColor,
                    backgroundColor: gradientFill,
                    borderWidth: 3,
                    pointBackgroundColor: '#1e293b',
                    pointBorderColor: lineColor,
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.3 // 平滑曲線
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        titleColor: '#f8fafc',
                        bodyColor: '#f8fafc',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1,
                        padding: 10,
                        displayColors: false,
                        callbacks: {
                            label: function (context) {
                                return context.raw + ' 億 TWD';
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255,255,255,0.05)', drawBorder: false }
                    },
                    y: {
                        grid: { color: 'rgba(255,255,255,0.05)', drawBorder: false },
                        ticks: {
                            callback: function (value) { return value + ' 億'; }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index',
                },
            }
        });
    };

    // 處理點擊列事件
    const handleRowClick = (stock, tr) => {
        // 移除其他列的高亮
        document.querySelectorAll('.clickable-row').forEach(row => {
            row.classList.remove('selected');
        });

        // 加入高亮
        tr.classList.add('selected');
        selectedTicker = stock.ticker;

        // 渲染圖表
        renderChart(stock);
    };

    // 渲染表格
    const renderTable = (data) => {
        tableBody.innerHTML = '';

        if (data.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: var(--text-muted); padding: 2rem;">找不到符合的股票</td></tr>';
            return;
        }

        data.forEach((stock, index) => {
            const tr = document.createElement('tr');
            tr.className = 'clickable-row';

            // 保持選擇狀態
            if (stock.ticker === selectedTicker) {
                tr.classList.add('selected');
            }

            let fcfClass = '';
            if (stock.fcf > 0) {
                fcfClass = 'positive';
            } else if (stock.fcf < 0) {
                fcfClass = 'negative';
            }

            tr.innerHTML = `
                <td><span class="stock-name">${stock.name}</span></td>
                <td><span class="stock-ticker">${stock.ticker}</span></td>
                <td class="value-cell">${stock.marketCapStr}</td>
                <td class="value-cell ${fcfClass}">${stock.fcfStr}</td>
            `;

            tr.addEventListener('click', () => handleRowClick(stock, tr));

            tableBody.appendChild(tr);

            // 預設選擇第一檔有資料的股票繪製圖表
            if (!selectedTicker && index === 0) {
                // 等待 DOM 插入後稍微延遲選取
                setTimeout(() => handleRowClick(stock, tr), 0);
            }
        });
    };

    // 初始渲染
    renderTable(currentData);

    // 搜尋功能
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        currentData = stockData.filter(stock =>
            stock.name.toLowerCase().includes(searchTerm) ||
            stock.ticker.toLowerCase().includes(searchTerm)
        );

        // 套用當前排序
        if (sortColumn) {
            sortData(sortColumn, sortAscending);
        } else {
            renderTable(currentData);
        }
    });

    // 排序功能
    const sortData = (column, ascending) => {
        currentData.sort((a, b) => {
            let valA = a[column];
            let valB = b[column];

            if (typeof valA === 'string') {
                valA = valA.toLowerCase();
                valB = valB.toLowerCase();
            }

            if (valA < valB) return ascending ? -1 : 1;
            if (valA > valB) return ascending ? 1 : -1;
            return 0;
        });

        renderTable(currentData);
    };

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const column = header.getAttribute('data-sort');

            // 重置所有圖示
            headers.forEach(h => {
                const icon = h.querySelector('.sort-icon');
                if (h !== header) icon.textContent = '↕';
            });

            if (sortColumn === column) {
                sortAscending = !sortAscending;
            } else {
                sortColumn = column;
                sortAscending = true;
            }

            const icon = header.querySelector('.sort-icon');
            icon.textContent = sortAscending ? '↑' : '↓';

            sortData(column, sortAscending);
        });
    });
});

// script.js

document.addEventListener('DOMContentLoaded', () => {
    const stockInfo = document.getElementById('stock-info');
    const stockTableBody = document.querySelector('#stock-table tbody');

    const allStocks = [
        { symbol: 'AAPL', name: 'Apple Inc.' },
        { symbol: 'GOOGL', name: 'Alphabet Inc.' },
        { symbol: 'AMZN', name: 'Amazon.com Inc.' },
        { symbol: 'MSFT', name: 'Microsoft Corporation' },
        { symbol: 'DB', name: 'Deutsche Bank AG' },
        { symbol: 'HSBC', name: 'HSBC Holdings plc' }
    ];

    // Mock API fetch
    function fetchStockData(symbol) {
        const mockData = {
            AAPL: { price: 150.54, change: 0.5 },
            GOOGL: { price: 2800.66, change: -1.2 },
            AMZN: { price: 3401.46, change: 2.1 },
            MSFT: { price: 299.35, change: -0.3 },
            DB: { price: 12.45, change: -0.1 },
            HSBC: { price: 30.67, change: 0.5 }
        };

        return new Promise((resolve) => {
            setTimeout(() => resolve(mockData[symbol]), 300);
        });
    }

    // Show stock details when clicked
    function displayStockInfo(stock) {
        fetchStockData(stock.symbol).then((data) => {
            const changeClass = data.change >= 0 ? 'positive' : 'negative';
            stockInfo.innerHTML = `
                <h3>${stock.name} (${stock.symbol})</h3>
                <p>Price: $${data.price.toFixed(2)}</p>
                <p class="${changeClass}">Change: ${data.change}%</p>
            `;
        });
    }

    // Populate table
    // function displayStockTable(stocks) {
    //     stockTableBody.innerHTML = '';
    //     stocks.forEach((stock) => {
    //         const tr = document.createElement('tr');
    //         tr.innerHTML = `
    //             <td>${stock.name}</td>
    //             <td>${stock.symbol}</td>
    //             <td>Click to view</td>
    //         `;
    //         tr.addEventListener('click', () => displayStockInfo(stock));
    //         stockTableBody.appendChild(tr);
    //     });
    // }

    // Initial load
    displayStockTable(allStocks);
});

#!/usr/bin/env node

/**
 * NVIDIA Stock Information Fetcher
 * Fetches current stock data for NVIDIA (NVDA)
 */

const https = require('https');

// Using a free API to fetch stock data
async function fetchNvidiaStock() {
    console.log('Fetching current NVIDIA (NVDA) stock information...\n');
    
    // Using Yahoo Finance API alternative - finnhub.io free tier
    // Note: For production use, you'd want to use an API key
    
    // Alternative: Using a simple web scraping approach with Yahoo Finance
    const options = {
        hostname: 'query1.finance.yahoo.com',
        path: '/v8/finance/chart/NVDA?interval=1d&range=1d',
        method: 'GET',
        headers: {
            'User-Agent': 'Mozilla/5.0'
        }
    };

    return new Promise((resolve, reject) => {
        const req = https.request(options, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const jsonData = JSON.parse(data);
                    
                    if (jsonData.chart && jsonData.chart.result && jsonData.chart.result[0]) {
                        const result = jsonData.chart.result[0];
                        const meta = result.meta;
                        const quote = result.indicators.quote[0];
                        
                        // Get the latest values
                        const timestamps = result.timestamp;
                        const latestIndex = timestamps.length - 1;
                        
                        const stockInfo = {
                            symbol: meta.symbol,
                            currency: meta.currency,
                            exchangeName: meta.exchangeName,
                            currentPrice: meta.regularMarketPrice || quote.close[latestIndex],
                            previousClose: meta.chartPreviousClose || meta.previousClose,
                            open: quote.open[latestIndex] || meta.regularMarketPrice,
                            dayHigh: meta.regularMarketDayHigh || Math.max(...quote.high.filter(v => v !== null)),
                            dayLow: meta.regularMarketDayLow || Math.min(...quote.low.filter(v => v !== null)),
                            volume: meta.regularMarketVolume || quote.volume[latestIndex],
                            marketCap: meta.marketCap,
                            fiftyTwoWeekHigh: meta.fiftyTwoWeekHigh,
                            fiftyTwoWeekLow: meta.fiftyTwoWeekLow,
                            timestamp: new Date(meta.regularMarketTime * 1000).toLocaleString()
                        };
                        
                        resolve(stockInfo);
                    } else {
                        reject(new Error('Invalid response format'));
                    }
                } catch (error) {
                    reject(error);
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.end();
    });
}

function formatNumber(num) {
    if (num === undefined || num === null) return 'N/A';
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatLargeNumber(num) {
    if (num === undefined || num === null) return 'N/A';
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    return `$${num.toLocaleString()}`;
}

function displayStockInfo(info) {
    const priceChange = info.currentPrice - info.previousClose;
    const percentChange = ((priceChange / info.previousClose) * 100);
    const changeSymbol = priceChange >= 0 ? '+' : '';
    
    console.log('═══════════════════════════════════════════════════════════');
    console.log('                   NVIDIA CORPORATION (NVDA)               ');
    console.log('═══════════════════════════════════════════════════════════');
    console.log(`Exchange: ${info.exchangeName}`);
    console.log(`Last Updated: ${info.timestamp}`);
    console.log('───────────────────────────────────────────────────────────');
    console.log(`Current Price:     ${info.currency} ${formatNumber(info.currentPrice)}`);
    console.log(`Change:            ${changeSymbol}${formatNumber(priceChange)} (${changeSymbol}${percentChange.toFixed(2)}%)`);
    console.log(`Previous Close:    ${info.currency} ${formatNumber(info.previousClose)}`);
    console.log('───────────────────────────────────────────────────────────');
    console.log(`Day's Range:       ${formatNumber(info.dayLow)} - ${formatNumber(info.dayHigh)}`);
    console.log(`Open:              ${info.currency} ${formatNumber(info.open)}`);
    console.log(`Volume:            ${info.volume?.toLocaleString() || 'N/A'}`);
    console.log('───────────────────────────────────────────────────────────');
    console.log(`52 Week Range:     ${formatNumber(info.fiftyTwoWeekLow)} - ${formatNumber(info.fiftyTwoWeekHigh)}`);
    console.log(`Market Cap:        ${formatLargeNumber(info.marketCap)}`);
    console.log('═══════════════════════════════════════════════════════════');
}

// Main execution
(async () => {
    try {
        const stockInfo = await fetchNvidiaStock();
        displayStockInfo(stockInfo);
    } catch (error) {
        console.error('Error fetching NVIDIA stock data:', error.message);
        console.error('\nPlease check your internet connection and try again.');
        process.exit(1);
    }
})();

// Service to generate dummy data
class DummyStockService {
  constructor() {
    // Store base price of stocks
    this.basePrice = {
      'RELIANCE': 2400,
      'TCS': 3500,
      'HDFCBANK': 1600,
      'INFY': 1500,
      'TATAMOTORS': 800
    };
    
    // Store live data of stocks
    this.liveData = {};

    // Set initial data for each stock
    Object.keys(this.basePrice).forEach(symbol => {
      this.liveData[symbol] = this.generateStockData(symbol);
    });
    
    // Update data every 5 seconds
    setInterval(() => {
      Object.keys(this.basePrice).forEach(symbol => {
        this.liveData[symbol] = this.generateStockData(symbol);
      });
    }, 5000);
  }

  // Generate stock data
  generateStockData(symbol) {
    const basePrice = this.basePrice[symbol];
    const changePercent = (Math.random() * 6 - 3); // -3% to +3%
    const lastPrice = basePrice * (1 + changePercent / 100);
    
    return {
      symbol,
      lastPrice: parseFloat(lastPrice.toFixed(2)),
      change: parseFloat(changePercent.toFixed(2)),
      high: parseFloat((lastPrice * (1 + Math.random() * 0.02)).toFixed(2)),
      low: parseFloat((lastPrice * (1 - Math.random() * 0.02)).toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000,
      timestamp: new Date().toISOString()
    };
  }

  // Get stock data
  async getStockData(symbol) {
    // Throw error if stock is not available
    if (!this.basePrice[symbol]) {
      throw new Error(`Stock ${symbol} is not available`);
    }
    
    return this.liveData[symbol] || this.generateStockData(symbol);
  }

  // Get list of all stocks
  async getAllStocks() {
    return Object.keys(this.basePrice).map(symbol => ({
      symbol,
      ...this.liveData[symbol]
    }));
  }
}

// Export single instance
module.exports = new DummyStockService();
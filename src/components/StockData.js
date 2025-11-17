import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StockData({ symbol }) {
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/realtime/${symbol}`);
        setStockData(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchStockData();
    // Refresh every 5 seconds
    const interval = setInterval(fetchStockData, 5000);

    return () => clearInterval(interval);
  }, [symbol]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="stock-data">
      <h3>{symbol}</h3>
      <div className="stock-details">
        <p>Last Price: ₹{stockData.lastPrice}</p>
        <p>Change: {stockData.change}%</p>
        <p>High: ₹{stockData.high}</p>
        <p>Low: ₹{stockData.low}</p>
        <p>Volume: {stockData.volume}</p>
      </div>
    </div>
  );
}

export default StockData;
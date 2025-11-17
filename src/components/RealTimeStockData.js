import React, { useState, useEffect, useRef } from 'react';
import RealTimeStockChart from './RealTimeStockChart';
import './RealTimeStockData.css';
import { dummyStockDetails } from '../data/data'; // Import static data

const RealTimeStockData = ({ symbol }) => {
  const [stockData, setStockData] = useState(null);
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });
  const dataPoints = useRef([]);

  useEffect(() => {
    // 1. Set initial data from static file
    const initialData = dummyStockDetails[symbol];
    if (initialData) {
      setStockData(initialData);
    }

    // 2. Simulate real-time updates for the chart
    const interval = setInterval(() => {
      // This function simulates a new data point
      setStockData(prevData => {
        if (!prevData) return null;

        // Simulate a small price change
        const change = (Math.random() - 0.5) * 0.1;
        const newPrice = prevData.lastPrice * (1 + change / 100);

        const newData = {
          ...prevData,
          lastPrice: newPrice,
          change: prevData.change + change,
        };

        // Update chart data
        const timestamp = new Date().toLocaleTimeString();
        dataPoints.current.push({
          time: timestamp,
          price: newPrice
        });

        // Keep only the last 30 data points
        if (dataPoints.current.length > 30) {
          dataPoints.current.shift();
        }

        setChartData({
          labels: dataPoints.current.map(point => point.time),
          datasets: [
            {
              label: `${symbol} Stock Price`,
              data: dataPoints.current.map(point => point.price),
              borderColor: newData.change >= 0 ? 'rgb(75, 192, 192)' : 'rgb(255, 99, 132)',
              backgroundColor: newData.change >= 0 ? 'rgba(75, 192, 192, 0.5)' : 'rgba(255, 99, 132, 0.5)',
              tension: 0.1,
              fill: true,
            }
          ]
        });

        return newData;
      });
    }, 2000); // Update every 2 seconds

    // 3. Cleanup on unmount
    return () => {
      clearInterval(interval);
    };
  }, [symbol]);

  if (!stockData) {
    // This will show for a split second before data is set
    return <div>{symbol} data loading...</div>;
  }

  return (
    <div className="realtime-stock-container">
      <div className="stock-info">
        <h2>{symbol}</h2>
        <div className="price-details">
          <div className="current-price">
            <span>Current Price:</span>
            <h3>₹{stockData.lastPrice.toFixed(2)}</h3>
          </div>
          <div className="price-change" style={{ 
            color: stockData.change >= 0 ? 'green' : 'red' 
          }}>
            <span>{stockData.change.toFixed(2)}%</span>
            <span>({stockData.change >= 0 ? '↑' : '↓'})</span>
          </div>
        </div>
        <div className="trading-details">
          <div>
            <span>Day's High:</span>
            <span>₹{stockData.high.toFixed(2)}</span>
          </div>
          <div>
            <span>Day's Low:</span>
            <span>₹{stockData.low.toFixed(2)}</span>
          </div>
          <div>
            <span>Volume:</span>
            <span>{stockData.volume.toLocaleString()}</span>
          </div>
        </div>
      </div>
      
      <div className="chart-container">
        <RealTimeStockChart chartData={chartData} symbol={symbol} />
      </div>
    </div>
  );
};

export default RealTimeStockData;
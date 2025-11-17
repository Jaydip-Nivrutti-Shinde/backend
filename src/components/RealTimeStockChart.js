import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const RealTimeStockChart = ({ chartData, symbol }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      }
    },
    scales: {
      x: {
        ticks: {
          display: false,
        },
        grid: {
          display: false,
        }
      },
      y: {
        ticks: {
          display: false,
        },
        grid: {
          display: false,
        },
        beginAtZero: false
      }
    }
  };

  // Default data to prevent error on initial render
  const data = chartData.labels && chartData.labels.length > 0 ? chartData : {
    labels: [],
    datasets: [{
      label: `${symbol} Stock Price`,
      data: [],
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }]
  };

  return (
    <div className="stock-chart-container">
      <Line data={data} options={options} />
    </div>
  );
};

export default RealTimeStockChart;
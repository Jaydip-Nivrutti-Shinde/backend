const express = require('express');
const expressWs = require('express-ws');
const router = express.Router();
const DummyStockService = require('../services/DummyStockService');

// Add WebSocket support to Express router
expressWs(router);

// Get real-time stock data
router.get('/realtime/:symbol', async (req, res) => {
  try {
    const symbol = req.params.symbol;
    const stockData = await DummyStockService.getStockData(symbol);
    res.json(stockData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Stock subscription endpoint (for WebSocket connection)
router.ws('/subscribe', (ws, req) => {
  let interval;

  ws.on('message', (msg) => {
    const data = JSON.parse(msg);
    
    if (data.type === 'subscribe') {
      // Clear any existing interval
      if (interval) {
        clearInterval(interval);
      }
      // Send data every 2 seconds to simulate live feed
      interval = setInterval(async () => {
        try {
          const stockData = await DummyStockService.getStockData(data.symbol);
          if (ws.readyState === ws.OPEN) {
            ws.send(JSON.stringify(stockData));
          }
        } catch (err) {
          if (ws.readyState === ws.OPEN) {
            ws.send(JSON.stringify({ error: err.message }));
          }
        }
      }, 2000); // Send update every 2 seconds
    } else if (data.type === 'unsubscribe') {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    }
  });

  ws.on('close', () => {
    // Remove all subscriptions when client disconnects
    if (interval) {
      clearInterval(interval);
    }
  });
});

module.exports = router;
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const stations = ['buoy-01', 'buoy-02', 'buoy-03', 'station-alpha', 'station-beta'];
const sensorTypes = ['temp', 'turbidity', 'acoustic', 'plankton'];

const random = (min: number, max: number) => Math.random() * (max - min) + min;

const LATENCY = {
  search: { min: 200, max: 800 },
  history: { min: 800, max: 2500 },
  upload: { min: 1500, max: 4000 },
  flag: { min: 400, max: 1200 }
};

const ERROR_RATES = {
  flag: 0.3,
  history: 0.15
};

const genRequestId = () => Math.random().toString(36).substr(2, 9);

// GET /api/sensor/reading - Single sensor reading
app.get('/api/sensor/reading', (req, res) => {
  const { station = stations[0], type = 'temp' } = req.query;
  res.json({
    id: station,
    type,
    value: type === 'temp' ? random(15, 25) : type === 'turbidity' ? random(0, 100) : type === 'acoustic' ? random(30, 90) : random(0, 500),
    ts: Date.now()
  });
});

// GET /api/sensor/stream - SSE stream of sensor readings
app.get('/api/sensor/stream', (req, res) => {
  const { station = stations[0], type = 'temp', interval = '1000' } = req.query;
  
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const timer = setInterval(() => {
    const data = {
      id: station,
      type,
      value: type === 'temp' ? random(15, 25) : type === 'turbidity' ? random(0, 100) : type === 'acoustic' ? random(30, 90) : random(0, 500),
      ts: Date.now()
    };
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }, parseInt(interval as string));

  req.on('close', () => clearInterval(timer));
});

// GET /api/stations/search - Search stations (for debounce exercise)
app.get('/api/stations/search', (req, res) => {
  const { q = '' } = req.query;
  const requestId = genRequestId();
  setTimeout(() => {
    const results = stations.filter(s => s.toLowerCase().includes((q as string).toLowerCase()));
    res.json({ requestId, results });
  }, random(LATENCY.search.min, LATENCY.search.max));
});

// GET /api/stations/:id/history - Station history (for switchMap exercise)
app.get('/api/stations/:id/history', (req, res) => {
  const shouldFail = Math.random() < ERROR_RATES.history;
  const requestId = genRequestId();
  setTimeout(() => {
    if (shouldFail) {
      res.status(503).json({ error: 'Station temporarily unavailable' });
    } else {
      const history = Array.from({ length: 20 }, (_, i) => ({
        type: 'temp',
        value: random(15, 25),
        ts: Date.now() - (20 - i) * 60000
      }));
      res.json({ requestId, station: req.params.id, history });
    }
  }, random(LATENCY.history.min, LATENCY.history.max));
});

// POST /api/upload/image - Upload image for classification (for rate limiting exercise)
app.post('/api/upload/image', (req, res) => {
  const requestId = genRequestId();
  setTimeout(() => {
    res.json({ 
      requestId,
      id: Math.random().toString(36).substr(2, 9),
      classification: ['diatom', 'copepod', 'algae'][Math.floor(random(0, 3))],
      confidence: random(0.7, 0.99)
    });
  }, random(LATENCY.upload.min, LATENCY.upload.max));
});

// POST /api/reports/citizen - Submit citizen report
app.post('/api/reports/citizen', (req, res) => {
  res.json({ 
    id: Math.random().toString(36).substr(2, 9),
    status: 'received',
    ts: Date.now()
  });
});

// POST /api/flags/noise - Flag noisy source (for optimistic UI exercise)
app.post('/api/flags/noise', (req, res) => {
  const shouldFail = Math.random() < ERROR_RATES.flag;
  const requestId = genRequestId();
  setTimeout(() => {
    if (shouldFail) {
      res.status(400).json({ error: 'Invalid flag' });
    } else {
      res.json({ requestId, id: Math.random().toString(36).substr(2, 9), confirmed: true });
    }
  }, random(LATENCY.flag.min, LATENCY.flag.max));
});

// GET /api/alerts - Get alerts feed
app.get('/api/alerts', (req, res) => {
  res.json({
    alerts: Array.from({ length: 5 }, () => ({
      station: stations[Math.floor(random(0, stations.length))],
      type: ['anomaly', 'bloom', 'noise'][Math.floor(random(0, 3))],
      severity: ['low', 'medium', 'high'][Math.floor(random(0, 3))],
      ts: Date.now() - random(0, 3600000)
    }))
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🌊 Citizen science backend running on http://localhost:${PORT}`);
  console.log('\nAvailable endpoints:');
  console.log('  GET  /api/sensor/reading?station=buoy-01&type=temp');
  console.log('  GET  /api/sensor/stream?station=buoy-01&type=temp&interval=1000 (SSE)');
  console.log('  GET  /api/stations/search?q=buoy');
  console.log('  GET  /api/stations/:id/history');
  console.log('  POST /api/upload/image');
  console.log('  POST /api/reports/citizen');
  console.log('  POST /api/flags/noise');
  console.log('  GET  /api/alerts');
});

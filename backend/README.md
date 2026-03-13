# RxJS Workshop Backend

Simple TypeScript backend for the RxJS environmental monitoring workshop exercises.

## Setup

```bash
cd backend
npm install
npm run dev
```

Server runs on `http://localhost:3000`

## Endpoints

### Sensor Data

**GET /api/sensor/reading**
- Single sensor reading
- Query params: `station` (default: buoy-01), `type` (temp|turbidity|acoustic|plankton)
- Example: `http://localhost:3000/api/sensor/reading?station=buoy-01&type=temp`

**GET /api/sensor/stream** (Server-Sent Events)
- Real-time sensor stream
- Query params: `station`, `type`, `interval` (ms, default: 1000)
- Example: `http://localhost:3000/api/sensor/stream?station=buoy-02&type=acoustic&interval=500`

### Stations

**GET /api/stations/search**
- Search stations (debounced search exercise)
- Query params: `q` (search query)
- Example: `http://localhost:3000/api/stations/search?q=buoy`

**GET /api/stations/:id/history**
- Station history (switchMap exercise)
- Simulated latency: 500-2000ms
- Example: `http://localhost:3000/api/stations/buoy-01/history`

### Uploads & Reports

**POST /api/upload/image**
- Upload image for classification (rate limiting exercise)
- Body: `{ image: "base64..." }` (optional)
- Simulated processing: 1-3 seconds

**POST /api/reports/citizen**
- Submit citizen report
- Body: `{ station: "buoy-01", type: "noise", description: "..." }`

**POST /api/flags/noise**
- Flag noisy source (optimistic UI exercise)
- 20% chance of failure for testing rollback
- Body: `{ station: "buoy-01", source: "..." }`

### Alerts

**GET /api/alerts**
- Get recent alerts
- Returns array of alerts with station, type, severity, timestamp

## Available Stations
- buoy-01, buoy-02, buoy-03
- station-alpha, station-beta

## Sensor Types
- `temp`: Temperature (15-25°C)
- `turbidity`: Water clarity (0-100 NTU)
- `acoustic`: Noise level (30-90 dB)
- `plankton`: Plankton count (0-500)

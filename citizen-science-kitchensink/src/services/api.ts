import { Observable } from 'rxjs';

const API_BASE = 'http://localhost:3001/api';

export interface SensorReading {
  id: string;
  type: 'temp' | 'turbidity' | 'acoustic' | 'plankton';
  value: number;
  ts: number;
}

export interface StationHistory {
  requestId: string;
  station: string;
  history: Array<{ type: string; value: number; ts: number }>;
}

export interface ClassificationResult {
  requestId: string;
  id: string;
  classification: string;
  confidence: number;
}

export interface CitizenReport {
  id: string;
  status: string;
  ts: number;
}

export interface FlagResponse {
  requestId: string;
  id: string;
  confirmed: boolean;
}

export interface Alert {
  station: string;
  type: string;
  severity: string;
  ts: number;
}

// GET single sensor reading
export const getSensorReading = (station = 'buoy-01', type: SensorReading['type'] = 'temp'): Promise<SensorReading> =>
  fetch(`${API_BASE}/sensor/reading?station=${station}&type=${type}`).then(r => r.json());

// GET sensor stream (SSE)
export const getSensorStream = (station = 'buoy-01', type: SensorReading['type'] = 'temp', interval = 1000): Observable<SensorReading> =>
  new Observable(subscriber => {
    const eventSource = new EventSource(`${API_BASE}/sensor/stream?station=${station}&type=${type}&interval=${interval}`);
    eventSource.onmessage = (event) => subscriber.next(JSON.parse(event.data));
    eventSource.onerror = () => subscriber.error(new Error('Stream error'));
    return () => eventSource.close();
  });

// GET search stations
export const searchStations = (query: string): Promise<{ requestId: string; results: string[] }> =>
  fetch(`${API_BASE}/stations/search?q=${query}`).then(r => r.json());

// GET station history
export const getStationHistory = (stationId: string): Promise<StationHistory> =>
  fetch(`${API_BASE}/stations/${stationId}/history`).then(r => r.json());

// POST upload image
export const uploadImage = (image?: string): Promise<ClassificationResult> =>
  fetch(`${API_BASE}/upload/image`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image })
  }).then(r => r.json());

// POST citizen report
export const submitCitizenReport = (station: string, type: string, description: string): Promise<CitizenReport> =>
  fetch(`${API_BASE}/reports/citizen`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ station, type, description })
  }).then(r => r.json());

// POST flag noise
export const flagNoise = (station: string, source: string): Promise<FlagResponse> =>
  fetch(`${API_BASE}/flags/noise`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ station, source })
  }).then(r => {
    if (!r.ok) throw new Error('Flag rejected');
    return r.json();
  });

// GET alerts
export const getAlerts = (): Promise<{ alerts: Alert[] }> =>
  fetch(`${API_BASE}/alerts`).then(r => r.json());

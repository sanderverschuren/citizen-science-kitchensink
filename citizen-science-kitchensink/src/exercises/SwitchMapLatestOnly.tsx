import {useState} from "react";
import {SwitchMapLatestOnlyDescription} from "./SwitchMapLatestOnlyDescription.tsx";

const StationSelector = ({onSelect}: {onSelect: (station: string) => void}) => (
  <div style={{marginTop: '10px'}}>
    <button onClick={() => onSelect('buoy-01')} style={{margin: '5px'}}>Buoy 01</button>
    <button onClick={() => onSelect('buoy-02')} style={{margin: '5px'}}>Buoy 02</button>
    <button onClick={() => onSelect('buoy-03')} style={{margin: '5px'}}>Buoy 03</button>
  </div>
);

const ShowHistory = ({station, history, requestId}: {station: string, history: Array<{type: string; value: number; ts: number}>, requestId?: string}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    {requestId && <div style={{background: '#ffeb3b', padding: '8px', marginBottom: '12px', fontWeight: 'bold', border: '2px solid #fbc02d'}}>Request ID: {requestId}</div>}
    <strong>History for {station}:</strong>
    {history?.map((h, i) => <div key={i}>{JSON.stringify(h)}</div>)}
  </div>
);

export default function SwitchMapLatestOnly() {
  const [station, setStation] = useState('buoy-01');
  const [history, setHistory] = useState<Array<{type: string; value: number; ts: number}>>([]);
  const [requestId, setRequestId] = useState<string>();

  // TODO: Use switchMap with getStationHistory from api.ts to cancel previous requests
  const handleSelect = (s: string) => {
    console.log('Selected:', s);
    setStation(s);
    setHistory([{type: 'temp', value: 15.2, ts: Date.now()}]);
    setRequestId('demo-' + Date.now());
  };

  return (<>
    {SwitchMapLatestOnlyDescription}
    <StationSelector onSelect={handleSelect}/>
    <ShowHistory station={station} history={history} requestId={requestId}/>
  </>);
}

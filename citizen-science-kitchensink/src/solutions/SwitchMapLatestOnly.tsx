import {useState} from "react";
import {Subject, from} from 'rxjs';
import {switchMap} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {SwitchMapLatestOnlyDescription} from "../exercises/SwitchMapLatestOnlyDescription.tsx";
import {getStationHistory} from '../services/api';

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
  const [station$] = useState(() => new Subject<string>());
  const [currentStation, setCurrentStation] = useState('');
  
  const data = useObservable(() =>
    station$.pipe(switchMap(s => from(getStationHistory(s)))),
    {requestId: '', station: '', history: []}, [station$]
  );

  const handleSelect = (s: string) => {
    setCurrentStation(s);
    station$.next(s);
  };

  return (<>
    {SwitchMapLatestOnlyDescription}
    <StationSelector onSelect={handleSelect}/>
    <ShowHistory station={currentStation} history={data?.history ?? []} requestId={data?.requestId}/>
  </>);
}

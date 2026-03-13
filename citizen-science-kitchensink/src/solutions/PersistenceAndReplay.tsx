import {useState} from "react";
import {interval} from 'rxjs';
import {map, tap, scan, take} from 'rxjs/operators';
import {useObservable} from 'rxjs-hooks';
import {PersistenceAndReplayDescription} from "../exercises/PersistenceAndReplayDescription.tsx";

interface Snapshot {
  station: string;
  baseline: number;
  recentData: Array<{value: number; ts: number}>;
}

const ShowSnapshot = ({snapshot}: {snapshot: Snapshot | null}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Persisted snapshot:</strong>
    {snapshot ? (
      <div>{JSON.stringify(snapshot)}</div>
    ) : (
      <div>No snapshot available</div>
    )}
  </div>
);

const ControlButtons = ({onSave, onLoad}: {onSave: () => void, onLoad: () => void}) => (
  <div style={{marginTop: '10px'}}>
    <button onClick={onSave} style={{padding: '8px 16px', margin: '5px'}}>
      Save Snapshot
    </button>
    <button onClick={onLoad} style={{padding: '8px 16px', margin: '5px'}}>
      Load Snapshot
    </button>
  </div>
);

export default function PersistenceAndReplay() {
  const [reload, setReload] = useState(0);
  
  const snapshot = useObservable(() => {
    const saved = localStorage.getItem('snapshot');
    return interval(2000).pipe(
      map(() => ({value: 15 + Math.random() * 5, ts: Date.now()})),
      scan((acc, reading) => ({
        station: 'buoy-01',
        baseline: acc.baseline * 0.9 + reading.value * 0.1,
        recentData: [...acc.recentData.slice(-4), reading]
      }), saved ? JSON.parse(saved) : {station: 'buoy-01', baseline: 15, recentData: []}),
      take(10),
      tap(s => localStorage.setItem('snapshot', JSON.stringify(s)))
    );
  }, [reload]);

  const handleSave = () => snapshot && localStorage.setItem('snapshot', JSON.stringify(snapshot));
  const handleLoad = () => setReload(r => r + 1);

  return (<>
    {PersistenceAndReplayDescription}
    <ControlButtons onSave={handleSave} onLoad={handleLoad}/>
    <ShowSnapshot snapshot={snapshot ?? null}/>
  </>);
}

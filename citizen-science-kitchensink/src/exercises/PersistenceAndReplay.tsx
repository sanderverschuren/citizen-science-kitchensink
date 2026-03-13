import {PersistenceAndReplayDescription} from "./PersistenceAndReplayDescription.tsx";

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
  // TODO: Use tap to persist snapshots to localStorage, replay on load
  const snapshot: Snapshot | null = null;

  const handleSave = () => {
    console.log('Saving snapshot to localStorage');
  };

  const handleLoad = () => {
    console.log('Loading snapshot from localStorage');
  };

  return (<>
    {PersistenceAndReplayDescription}
    <ControlButtons onSave={handleSave} onLoad={handleLoad}/>
    <ShowSnapshot snapshot={snapshot}/>
  </>);
}

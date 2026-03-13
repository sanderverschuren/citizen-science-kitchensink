import {useState} from "react";
import {OptimisticUiRollbackDescription} from "./OptimisticUiRollbackDescription.tsx";

interface FlaggedSource {
  id: string;
  source: string;
  status: 'pending' | 'confirmed' | 'rejected';
  requestId?: string;
}

const ShowFlags = ({flags}: {flags: FlaggedSource[]}) => (
  <div style={{marginTop: '20px', fontFamily: 'monospace', fontSize: '12px'}}>
    <strong>Flagged sources:</strong>
    {flags?.map((f) => (
      <div key={f.id} style={{color: f.status === 'rejected' ? 'red' : f.status === 'confirmed' ? 'green' : 'orange'}}>
        {f.source} - {f.status} {f.requestId && `[${f.requestId}]`}
      </div>
    ))}
  </div>
);

const FlagButton = ({onFlag}: {onFlag: () => void}) => (
  <button onClick={onFlag} style={{padding: '8px 16px', margin: '10px 0'}}>
    Flag Noise Source
  </button>
);

export default function OptimisticUiRollback() {
  const [flags, setFlags] = useState<FlaggedSource[]>([]);

  // TODO: Use merge with flagNoise from api.ts for optimistic updates + server confirmations
  const handleFlag = () => {
    const newFlag = {id: Date.now().toString(), source: 'boat-engine', status: 'pending' as const};
    setFlags([...flags, newFlag]);
  };

  return (<>
    {OptimisticUiRollbackDescription}
    <FlagButton onFlag={handleFlag}/>
    <ShowFlags flags={flags}/>
  </>);
}
